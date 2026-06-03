import { useState, useRef, useEffect } from 'react'
import markdownCss from '../styles/markdown.css?inline'
import hlCss from 'highlight.js/styles/github.css?inline'

export default function DownloadDropdown({ contentRef }) {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)

  useEffect(() => {
    function onOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  function buildDocument() {
    const body = contentRef.current?.innerHTML ?? ''
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>README</title>
  <style>${hlCss}</style>
  <style>${markdownCss}</style>
  <style>
    body { padding: 40px 48px; background: #fff; }
    @media print { body { padding: 0; } }
  </style>
</head>
<body>
  <div class="markdown-body">${body}</div>
</body>
</html>`
  }

  function handleHTML() {
    const blob = new Blob([buildDocument()], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'README.html'
    a.click()
    URL.revokeObjectURL(url)
    setOpen(false)
  }

  function handlePDF() {
    const win = window.open('', '_blank')
    win.document.open()
    win.document.write(buildDocument())
    win.document.close()
    setTimeout(() => {
      win.focus()
      win.print()
    }, 300)
    setOpen(false)
  }

  return (
    <div className="dropdown" ref={wrapperRef}>
      <button className="toolbar__btn" onClick={() => setOpen((o) => !o)}>
        Download
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: 'transform 0.15s', transform: open ? 'rotate(180deg)' : 'none' }}
        >
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>

      {open && (
        <ul className="dropdown__menu">
          <li>
            <button className="dropdown__item" onClick={handleHTML}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M2.5 1h11a.5.5 0 01.5.5v13a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5v-13a.5.5 0 01.5-.5zm.5 1v12h10V2H3zm2 2h6v1H5V4zm0 2h6v1H5V6zm0 2h4v1H5V8z"/>
              </svg>
              <span className="dropdown__item-label">HTML</span>
              <span className="dropdown__item-tag">.html</span>
            </button>
          </li>
          <li>
            <button className="dropdown__item" onClick={handlePDF}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 0h5.293A1 1 0 0110 .293L13.707 4a1 1 0 01.293.707V14a2 2 0 01-2 2H4a2 2 0 01-2-2V2a2 2 0 012-2zm5.5 1.5v2a1 1 0 001 1h2L9.5 1.5zM4.5 8a.5.5 0 000 1h7a.5.5 0 000-1h-7zm0 2a.5.5 0 000 1h7a.5.5 0 000-1h-7zm0 2a.5.5 0 000 1h4a.5.5 0 000-1h-4z"/>
              </svg>
              <span className="dropdown__item-label">PDF</span>
              <span className="dropdown__item-tag">print</span>
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}
