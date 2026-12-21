import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metadata } from "./metadata";

// The static HTML and in-app navigation share one source of metadata.
// Neither the query string nor the hash is copied to the document head.
export default function RouteHead() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, tags } = metadata(pathname);
    document.title = title;
    const fragment = document.createDocumentFragment();
    for (const { tag, attrs, text } of tags) {
      const node = document.createElement(tag);
      node.setAttribute("data-dmc-seo", "");
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
      if (text) node.textContent = text;
      fragment.appendChild(node);
    }
    document.head.querySelectorAll("[data-dmc-seo]").forEach(node => node.remove());
    document.head.appendChild(fragment);
  }, [pathname]);
  return null;
}
