import { Link } from "react-router-dom";
import { type MedicalService } from "../data/medicalServices";

interface Props {
  services: readonly MedicalService[];
  startIndex?: number;
  selectedId?: string;
}

const MedicalServiceCards = ({ services, startIndex = 0, selectedId }: Props) => (
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {services.map((service, index) => {
      const destination = service.url ?? `/services/coming-soon/${service.id}`;
      const selected = selectedId === service.id;
      return (
        <article
          key={service.id}
          id={service.id}
          className={`scroll-mt-28 flex flex-col overflow-hidden border bg-white transition-all duration-500 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_25px_60px_rgba(15,60,75,0.12)] ${selected ? "border-cyan-600 ring-2 ring-cyan-200" : "border-slate-200"}`}
        >
          <Link to={destination} className="group flex flex-1 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-700" aria-label={`Learn more about ${service.title}${!service.url ? " — page coming soon" : ""}`}>
            <div className="relative h-56 overflow-hidden bg-slate-200">
              <img
                src={service.image}
                alt={service.credit ? `Illustrative image for ${service.title}` : service.title}
                loading="lazy"
                decoding="async"
                referrerPolicy={service.credit ? "no-referrer" : undefined}
                onError={(event) => {
                  const image = event.currentTarget;
                  if (service.fallbackImage && !image.dataset.fallbackUsed) {
                    image.dataset.fallbackUsed = "true";
                    image.src = service.fallbackImage;
                  } else {
                    image.style.visibility = "hidden";
                  }
                }}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
              <span className="absolute left-5 top-5 text-xs font-bold tracking-widest text-white">{String(startIndex + index + 1).padStart(2, "0")}</span>
              {service.credit && <span className="absolute bottom-5 left-5 rounded bg-slate-950/65 px-2 py-1 text-[10px] font-medium text-white">Illustrative photo</span>}
              <span aria-hidden="true" className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-black/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-cyan-600 group-hover:bg-cyan-600">↗</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold text-slate-800 transition-colors group-hover:text-cyan-700">{service.title}</h3>
              <p className="mt-3 min-h-[48px] flex-1 text-sm leading-6 text-slate-500">{service.description}</p>
              <div className="mt-5 flex items-center gap-2 text-xs font-bold text-cyan-700">
                Learn More
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span>
              </div>
            </div>
          </Link>
          {service.source && (
            <p className="border-t border-slate-100 px-6 py-3 text-[11px] leading-5 text-slate-500">
              Illustrative photo: <a href={service.source} target="_blank" rel="noopener noreferrer" className="underline">{service.credit}</a>{service.license && <> (<a href={service.license} target="_blank" rel="noopener noreferrer" className="underline">license</a>)</>}.
            </p>
          )}
        </article>
      );
    })}
  </div>
);

export default MedicalServiceCards;
