import { useState, useRef, useCallback } from 'react'
import Editor from './components/Editor'
import Preview from './components/Preview'
import Header from './components/Header'
import { DEFAULT_MARKDOWN } from './defaultContent'
import './App.css'

export default function App() {
  const [markdown, setMarkdown] = useState(DEFAULT_MARKDOWN)
  const [splitPct, setSplitPct] = useState(50)
  const isDragging = useRef(false)
  const workspaceRef = useRef(null)

  const handleDividerMouseDown = useCallback((e) => {
    e.preventDefault()
    isDragging.current = true
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (!isDragging.current || !workspaceRef.current) return
    const rect = workspaceRef.current.getBoundingClientRect()
    const pct = ((e.clientX - rect.left) / rect.width) * 100
    setSplitPct(Math.min(Math.max(pct, 20), 80))
  }, [])

  const stopDragging = useCallback(() => {
    if (!isDragging.current) return
    isDragging.current = false
    document.body.style.cursor = ''
    document.body.style.userSelect = ''
  }, [])

  return (
    <div className="app">
      <Header />
      <main
        className="workspace"
        ref={workspaceRef}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
      >
        <div className="pane pane--editor" style={{ flex: `0 0 ${splitPct}%` }}>
          <Editor value={markdown} onChange={setMarkdown} />
        </div>
        <div className="divider" onMouseDown={handleDividerMouseDown} />
        <div className="pane pane--preview">
          <Preview markdown={markdown} />
        </div>
      </main>
    </div>
  )
}
