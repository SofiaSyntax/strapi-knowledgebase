import { createFileRoute } from "@tanstack/react-router"
// import { createFileRoute } from "@tanstack/start";
import { getArticles } from "src/lib/strapi";

export const Route = createFileRoute("/articles")({
  loader: async () => {
    const json = await getArticles();
    return { articles: json.data };
  },

  component: ArticlesPage,
});

function ArticlesPage() {
  const { articles } = Route.useLoaderData();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Alla artiklar</h1>

      <ul className="space-y-4">
        {articles.map((item: any) => {
          const { id, attributes } = item;
          const slug = attributes.slug;
          const title = attributes.title;
          const category = attributes.category?.data?.attributes?.name;

          return (
            <li key={id} className="p-4 border rounded">
              <a
                href={`/articles/${slug}`}
                className="text-xl font-semibold hover:underline"
              >
                {title}
              </a>

              {category && (
                <p className="text-sm text-gray-600">Kategori: {category}</p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}






