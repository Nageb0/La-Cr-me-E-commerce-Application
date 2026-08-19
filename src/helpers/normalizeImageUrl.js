import { ApiUrl } from "../Store/store";

export function normalizeImageUrl(url) {
  if (!url) return null;
  //  https or http
  if (url.startsWith("https//")) url = url.replace(/^https\/\//, "https://");
  if (url.startsWith("http//")) url = url.replace(/^http\/\//, "http://");

  // if start with // (protocol-relative)
  if (url.startsWith("//")) return "https:" + url;
  if (/^https?:\/\//i.test(url)) return url;
  try {
    const base = ApiUrl?.endsWith("/") ? ApiUrl.slice(0, -1) : ApiUrl;
    return url.startsWith("/") ? base + url : base + "/" + url;
  } catch (e) {
    return null;
  }
}