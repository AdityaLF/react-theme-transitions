import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

const CODE_CLASS =
  "overflow-x-auto rounded bg-black/[0.03] p-3 font-mono text-[11px] leading-relaxed text-[#1f2328] dark:bg-[#161b22] dark:text-[#e0e0e0]";

export default function ReadmeContent({ content }: { content: string }) {
  return (
    <article className="readme-content animate-in fade-in duration-500 text-[12px] [&>*+*]:mt-4">
      <ReactMarkdown
        rehypePlugins={[rehypeHighlight]}
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="border-b border-border pb-1 text-lg font-bold">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="border-b border-border pb-1 text-sm font-bold">
              {children}
            </h2>
          ),
          h3: ({ children }) => <h3 className="font-semibold">{children}</h3>,
          h4: ({ children }) => (
            <h4 className="font-semibold opacity-70">{children}</h4>
          ),
          p: ({ children }) => (
            <p className="leading-relaxed opacity-80">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc space-y-1 pl-5 opacity-80">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-1 pl-5 opacity-80">
              {children}
            </ol>
          ),
          a: ({ href, children }) => {
            const target =
              href === "LICENSE"
                ? "https://github.com/AdityaLF/react-theme-transitions/blob/main/LICENSE"
                : href;
            const isExternal = target?.startsWith("http");

            return (
              <a
                className="text-blue-500 hover:underline"
                href={target}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
              >
                {children}
              </a>
            );
          },
          pre: ({ children }) => <pre className={CODE_CLASS}>{children}</pre>,
          code: ({ className, children }) => (
            <code
              className={
                className
                  ? `font-mono ${className}`
                  : "rounded bg-black/[0.05] px-1 py-0.5 font-mono dark:bg-white/[0.08]"
              }
            >
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table className="w-fit min-w-[180px] border-collapse text-left text-[11px] md:min-w-[220px]">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-foreground/[0.03]">{children}</thead>
          ),
          tr: ({ children }) => (
            <tr className="odd:bg-foreground/[0.02]">{children}</tr>
          ),
          th: ({ children }) => (
            <th className="border border-border px-2 py-1.5 font-semibold">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-border px-2 py-1.5">{children}</td>
          ),
          hr: () => <hr className="border-border" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
