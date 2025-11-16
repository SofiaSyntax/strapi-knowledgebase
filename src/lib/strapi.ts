const STRAPI = import.meta.env.VITE_STRAPI_URL;

async function strapiFetch(path: string) {
  const res = await fetch(`${STRAPI}${path}`);
  if (!res.ok) throw new Error("Strapi error");
  return res.json();
}

export async function getArticles() {
  return strapiFetch(`/api/articles?populate=category&sort=publishedAt:desc`);
}

export async function getArticleBySlug(slug: string) {
  return strapiFetch(`/api/articles?filters[slug][$eq]=${slug}&populate=deep`);
}
