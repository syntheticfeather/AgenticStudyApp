import { useState, useRef, useCallback } from 'react';
import { useStudyStore } from '../store/studyStore';
import './SidePanel.css';

const typeIcon = { pdf: '📄', pptx: '📊', pcap: '🔬', md: '📝', txt: '📃', default: '📎' };

function getFileType(name) {
  const ext = name.split('.').pop()?.toLowerCase();
  return typeIcon[ext] || typeIcon.default;
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function FilesPanel() {
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const allRawResources = useStudyStore(s => s.rawResources);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const setActiveChapter = useStudyStore(s => s.setActiveChapter);
  const setActiveActivity = useStudyStore(s => s.setActiveActivity);
  const addRawResource = useStudyStore(s => s.addRawResource);
  const [rawOpen, setRawOpen] = useState(true);
  const [notesOpen, setNotesOpen] = useState(true);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const rawRes = allRawResources[activeChapterId] || [];
  const generated = Object.entries(chapterContentMap).map(([id, content]) => ({
    chapterId: id,
    name: content.tree?.title || id,
    date: '2026-06-20',
    size: '-',
  }));

  const handleNoteClick = (chapterId) => {
    setActiveChapter(chapterId);
    setActiveActivity('learn');
  };

  const addFiles = useCallback((files) => {
    Array.from(files).forEach(file => {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'file';
      const resource = {
        name: file.name,
        type: ext,
        date: new Date().toISOString().slice(0, 10),
        size: formatSize(file.size),
        content: '',
      };
      // Read text-based files for content
      if (['txt', 'md', 'json', 'csv', 'xml'].includes(ext)) {
        const reader = new FileReader();
        reader.onload = (e) => {
          resource.content = e.target.result?.slice(0, 2000) || '';
          addRawResource(activeChapterId, resource);
        };
        reader.readAsText(file);
      } else {
        addRawResource(activeChapterId, resource);
      }
    });
  }, [activeChapterId, addRawResource]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  }, [addFiles]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };
  const handleDragLeave = () => setDragOver(false);

  const handleFileSelect = (e) => {
    if (e.target.files.length > 0) {
      addFiles(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <div className="side-panel">
      <div className="side-panel-header">
        Files
        <span className="side-panel-count">{rawRes.length + generated.length}</span>
      </div>
      <div className="side-panel-body">
        <div className="side-section">
          <div className="side-section-header" onClick={() => setRawOpen(!rawOpen)}>
            <span className={`side-chevron ${rawOpen ? 'open' : ''}`}>▶</span>
            📄 Raw Resources ({rawRes.length})
          </div>
          {rawOpen && (
            <>
              <div
                className={`side-drop-zone ${dragOver ? 'side-drop-active' : ''}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="side-drop-icon">{dragOver ? '📥' : '📤'}</div>
                <div className="side-drop-text">
                  {dragOver ? 'Drop to add' : 'Drop files or click to browse'}
                </div>
                <div className="side-drop-hint">PDF, Markdown, text, images</div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelect}
                style={{ display: 'none' }}
                accept=".pdf,.md,.txt,.pptx,.png,.jpg"
              />
              {rawRes.map((f, i) => (
                <div key={i} className="side-file-item">
                  <span className="side-file-icon">{typeIcon[f.type] || '📎'}</span>
                  <div className="side-file-info">
                    <div className="side-file-name">{f.name}</div>
                    <div className="side-file-meta">{f.date} · {f.size}</div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        <div className="side-section">
          <div className="side-section-header" onClick={() => setNotesOpen(!notesOpen)}>
            <span className={`side-chevron ${notesOpen ? 'open' : ''}`}>▶</span>
            📝 Generated Notes ({generated.length})
          </div>
          {notesOpen && generated.map((note, i) => (
            <div
              key={i}
              className={`side-file-item ${note.chapterId === activeChapterId ? 'side-file-active' : ''}`}
              onClick={() => handleNoteClick(note.chapterId)}
            >
              <span className="side-file-icon">📝</span>
              <div className="side-file-info">
                <div className="side-file-name">{note.name}</div>
                <div className="side-file-meta">{note.date} · {note.size}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="side-panel-footer">
        <button
          className="side-add-btn side-add-btn-prominent"
          onClick={() => fileInputRef.current?.click()}
        >
          + Add Resource
        </button>
      </div>
    </div>
  );
}
