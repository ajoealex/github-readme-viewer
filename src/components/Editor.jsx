import { useRef } from 'react'

export default function Editor({ value, onChange }) {
  const fileInputRef = useRef(null)

  function handleFileUpload(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (evt) => onChange(evt.target.result)
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <>
      <div className="pane__toolbar">
        <span className="pane__label-text">EDITOR</span>
        <button
          className="toolbar__btn"
          title="Upload .md or .txt file"
          onClick={() => fileInputRef.current.click()}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2.5 2.5A2.5 2.5 0 015 0h6l4 4v9.5A2.5 2.5 0 0112.5 16h-7A2.5 2.5 0 013 13.5V2.5zm8.5 0V4h1.5L11 2.5zM5 1A1.5 1.5 0 003.5 2.5v11A1.5 1.5 0 005 15h7a1.5 1.5 0 001.5-1.5V5h-3V1H5z"/>
            <path d="M8 7.5a.5.5 0 01.5.5v2.793l.646-.647a.5.5 0 01.708.708l-1.5 1.5a.5.5 0 01-.708 0l-1.5-1.5a.5.5 0 01.708-.708l.646.647V8a.5.5 0 01.5-.5z"/>
          </svg>
          Upload file
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".md,.txt,.markdown"
          style={{ display: 'none' }}
          onChange={handleFileUpload}
        />
      </div>
      <textarea
        className="editor__textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
      />
    </>
  )
}
