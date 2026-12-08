
import { Pool } from "pg";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { X509Certificate } from "node:crypto";
import { checkServerIdentity } from "node:tls";

// Public CA verified against the production session pooler, 2026-12-08.
// On CA rotation, reverify the new CA and update this server-only constant.
const productionCA = "-----BEGIN CERTIFICATE-----\nMIIDxDCCAqygAwIBAgIUbLxMod62P2ktCiAkxnKJwtE9VPYwDQYJKoZIhvcNAQEL\nBQAwazELMAkGA1UEBhMCVVMxEDAOBgNVBAgMB0RlbHdhcmUxEzARBgNVBAcMCk5l\ndyBDYXN0bGUxFTATBgNVBAoMDFN1cGFiYXNlIEluYzEeMBwGA1UEAwwVU3VwYWJh\nc2UgUm9vdCAyMDIxIENBMB4XDTIxMDQyODEwNTY1M1oXDTMxMDQyNjEwNTY1M1ow\nazELMAkGA1UEBhMCVVMxEDAOBgNVBAgMB0RlbHdhcmUxEzARBgNVBAcMCk5ldyBD\nYXN0bGUxFTATBgNVBAoMDFN1cGFiYXNlIEluYzEeMBwGA1UEAwwVU3VwYWJhc2Ug\nUm9vdCAyMDIxIENBMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAqQXW\nQyHOB+qR2GJobCq/CBmQ40G0oDmCC3mzVnn8sv4XNeWtE5XcEL0uVih7Jo4Dkx1Q\nDmGHBH1zDfgs2qXiLb6xpw/CKQPypZW1JssOTMIfQppNQ87K75Ya0p25Y3ePS2t2\nGtvHxNjUV6kjOZjEn2yWEcBdpOVCUYBVFBNMB4YBHkNRDa/+S4uywAoaTWnCJLUi\ncvTlHmMw6xSQQn1UfRQHk50DMCEJ7Cy1RxrZJrkXXRP3LqQL2ijJ6F4yMfh+Gyb4\nO4XajoVj/+R4GwywKYrrS8PrSNtwxr5StlQO8zIQUSMiq26wM8mgELFlS/32Uclt\nNaQ1xBRizkzpZct9DwIDAQABo2AwXjALBgNVHQ8EBAMCAQYwHQYDVR0OBBYEFKjX\nuXY32CztkhImng4yJNUtaUYsMB8GA1UdIwQYMBaAFKjXuXY32CztkhImng4yJNUt\naUYsMA8GA1UdEwEB/wQFMAMBAf8wDQYJKoZIhvcNAQELBQADggEBAB8spzNn+4VU\ntVxbdMaX+39Z50sc7uATmus16jmmHjhIHz+l/9GlJ5KqAMOx26mPZgfzG7oneL2b\nVW+WgYUkTT3XEPFWnTp2RJwQao8/tYPXWEJDc0WVQHrpmnWOFKU/d3MqBgBm5y+6\njB81TU/RG2rVerPDWP+1MMcNNy0491CTL5XQZ7JfDJJ9CCmXSdtTl4uUQnSuv/Qx\nCea13BX2ZgJc7Au30vihLhub52De4P/4gonKsNHYdbWjg7OWKwNv/zitGDVDB9Y2\nCMTyZKG3XEu5Ghl1LEnI3QmEKsqaCLv12BnVjbkSeZsMnevJPs1Ye6TjjJwdik5P\no/bKiIz+Fq8=\n-----END CERTIFICATE-----\n";
const productionFingerprint = "807025AD50D4ED219D2C9C7D299C004F824EB00CF7F65AFEF607D07B72E6CAFA";
let pool: Pool | undefined;

export function virtualDb() {
  const connectionString = process.env.DMC_VIRTUAL_DATABASE_URL;
  if (!connectionString) throw new Error("virtual_db_unconfigured");
  if (pool) return pool;

  if (process.env.DMC_VIRTUAL_PAYMENT_MODE === "live") {
    // Keep the original readiness gates and additionally bind this connection
    // to the exact restricted account and endpoint verified during the pilot.
    if (process.env.DMC_VIRTUAL_RUNTIME_CONTEXT !== "production" ||
        (process.env.CONTEXT !== undefined && process.env.CONTEXT !== "production")) {
      throw new Error("virtual_db_production_context_mismatch");
    }
    let u: URL;
    try { u = new URL(connectionString); }
    catch { throw new Error("virtual_db_invalid_url"); }
    if (!["postgres:", "postgresql:"].includes(u.protocol) ||
        u.username !== "dmc_virtual_login.rkjhteedzjeracuycgvt" ||
        !u.password || u.hostname !== "aws-1-eu-west-1.pooler.supabase.com" ||
        u.port !== "5432" || u.pathname !== "/postgres" || u.search || u.hash) {
      throw new Error("virtual_db_production_endpoint_mismatch");
    }
    const root = new X509Certificate(productionCA);
    const actualFingerprint = root.fingerprint256.replace(/:/g, "");
    if (!root.ca || actualFingerprint !== productionFingerprint ||
        Date.now() < Date.parse(root.validFrom) || Date.now() >= Date.parse(root.validTo)) {
      throw new Error("virtual_db_verified_ca_invalid");
    }
    // Log only public certificate metadata; never log the URL, password or PEM.
    let configuredCaMatches = false;
    try {
      const raw = process.env.DMC_VIRTUAL_DATABASE_CA;
      if (raw) configuredCaMatches = new X509Certificate(raw.replace(/\\n/g, "\n").trim()).fingerprint256 === root.fingerprint256;
    } catch { /* malformed configured value; verified public CA remains authoritative */ }
    console.info("DMC_VIRTUAL_TLS", JSON.stringify({
      host: u.hostname, port: Number(u.port), caFingerprint: root.fingerprint256,
      configuredCaMatches, verification: "strict", node: process.version
    }));
    let password: string;
    try { password = decodeURIComponent(u.password); }
    catch { throw new Error("virtual_db_invalid_password_encoding"); }
    // Explicit fields prevent pg connection-string options overriding SSL.
    pool = new Pool({
      host: u.hostname, port: Number(u.port), database: "postgres",
      user: u.username, password,
      max: 2, connectionTimeoutMillis: 5000, idleTimeoutMillis: 10000,
      ssl: { ca: [root.toString()], rejectUnauthorized: true,
        servername: u.hostname, checkServerIdentity },
    });
    return pool;
  }

  // Keep the existing local/testing connection behaviour unchanged.
  const ca =
    process.env.DMC_VIRTUAL_DATABASE_CA?.replace(/\\n/g, "\n") ||
    readFileSync(resolve(process.cwd(), "supabase-virtual-ca.crt"), "utf8");
  pool = new Pool({ connectionString, max: 2, connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 10000, ssl: { ca, rejectUnauthorized: true } });
  return pool;
}
