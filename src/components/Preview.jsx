import { useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import DownloadDropdown from './DownloadDropdown'
import 'highlight.js/styles/github.css'
import '../styles/markdown.css'

export default function Preview({ markdown }) {
  const contentRef = useRef(null)

  return (
    <>
      <div className="pane__toolbar">
        <span className="pane__label-text">PREVIEW</span>
        <DownloadDropdown contentRef={contentRef} />
      </div>
      <div className="preview__scroll">
        <div className="markdown-body" ref={contentRef}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight, rehypeRaw]}
          >
            {markdown}
          </ReactMarkdown>
        </div>
      </div>
    </>
  )
}
