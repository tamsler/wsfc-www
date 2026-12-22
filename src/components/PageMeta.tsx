import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { notFoundMeta, pageMeta, SITE_URL } from "../data/pageMeta";

const setContent = (selector: string, content: string) =>
  document.querySelector(selector)?.setAttribute("content", content);

// Keeps the title, description and sharing tags current while visitors move
// between pages. The build writes the first version of each. See staticHead.ts.
export default function PageMeta() {
  const { pathname } = useLocation();
  const path = pathname.replace(/(.)\/$/, "$1");
  const { title, description } = pageMeta[path] ?? notFoundMeta;

  useEffect(() => {
    document.title = title;
    setContent('meta[name="description"]', description);
    setContent('meta[property="og:title"]', title);
    setContent('meta[property="og:description"]', description);
    setContent('meta[property="og:url"]', `${SITE_URL}${path}`);
  }, [title, description, path]);

  return null;
}
