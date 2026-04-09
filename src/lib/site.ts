const rawBaseUrl = import.meta.env.BASE_URL || "/";

export const siteBaseUrl = rawBaseUrl.endsWith("/") ? rawBaseUrl : `${rawBaseUrl}/`;

export const withBase = (path: string) => {
  if (!path) return siteBaseUrl;
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("mailto:") || path.startsWith("#")) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${siteBaseUrl}${normalizedPath}`;
};
