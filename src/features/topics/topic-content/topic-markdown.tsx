import Markdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'

type TopicMarkdownProps = {
  /** GFM lesson body from `content.markdown`. */
  markdown: string
}

/**
 * Renders a topic lesson as GitHub-flavored Markdown.
 * Raw HTML is not enabled, so tags in the source stay text. Unsafe URL
 * schemes are stripped by the default transform.
 * @param props - The Markdown source to show.
 * @returns The rendered lesson.
 */
export function TopicMarkdown({ markdown }: TopicMarkdownProps) {
  return (
    <div className="topic-markdown flex flex-col gap-1.5 text-base leading-7 text-slate-800 [&_a]:text-blue-700 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-slate-200 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_h1]:m-0 [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:m-0 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:m-0 [&_h3]:text-lg [&_h3]:font-semibold [&_img]:max-w-full [&_li]:ml-5 [&_ol]:list-decimal [&_p]:m-0 [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-slate-900 [&_pre]:p-3 [&_pre]:text-slate-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-slate-200 [&_td]:px-2 [&_td]:py-1 [&_th]:border [&_th]:border-slate-200 [&_th]:px-2 [&_th]:py-1 [&_ul]:list-disc">
      <Markdown
        remarkPlugins={[remarkGfm]}
        urlTransform={defaultUrlTransform}
        components={{
          a: ({ href, children }) => (
            <a href={href} rel="noreferrer" target="_blank">
              {children}
            </a>
          ),
        }}
      >
        {markdown}
      </Markdown>
    </div>
  )
}
