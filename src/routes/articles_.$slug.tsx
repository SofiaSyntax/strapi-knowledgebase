import { getArticleBySlug } from "src/lib/strapi";

export const loader = async ({ params }: { params: { slug: string } }) => {
  const json = await getArticleBySlug(params.slug);
  return { article: json.data[0] };
};

export default function ArticlePage({ data }: { data: { article: any } }) {
  const { article } = data;

  if (!article) return <div className="p-6">Artikel saknas</div>;

  const { title, content, category } = article.attributes;

  return (
    <article className="max-w-3xl mx-auto p-6 prose">
      <h1 className="text-4xl font-bold mb-2">{title}</h1>

      {category?.data?.attributes?.name && (
        <p className="text-sm text-gray-600 mb-6">
          Kategori: {category.data.attributes.name}
        </p>
      )}

      <BlockRenderer blocks={content?.blocks || []} />
    </article>
  );
}

function BlockRenderer({ blocks }: { blocks: any[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        const { __component, ...attrs } = block;
        switch (__component) {
          case "rich-text.heading":
            return <h2 key={i}>{attrs.text}</h2>;
          case "rich-text.paragraph":
            return <p key={i}>{attrs.text}</p>;
          case "rich-text.list":
            return (
              <ul key={i} className="list-disc ml-6">
                {attrs.items?.map((item: string, j: number) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          case "rich-text.image":
            return (
              <img
                key={i}
                src={attrs.url}
                alt={attrs.alternativeText || ""}
                className="my-4 rounded"
              />
            );
          default:
            return <pre key={i}>{JSON.stringify(block, null, 2)}</pre>;
        }
      })}
    </>
  );
}

  