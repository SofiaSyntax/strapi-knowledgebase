// src/components/BlockRenderer.tsx
export default function BlockRenderer({ blocks }: { blocks: any[] }) {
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
                <ul key={i}>
                  {attrs.items?.map((item: string, j: number) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              );
            case "rich-text.image":
              return <img key={i} src={attrs.url} alt={attrs.alternativeText || ""} />;
            default:
              return <pre key={i}>{JSON.stringify(block, null, 2)}</pre>;
          }
        })}
      </>
    );
  }
  