import { useRef, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import { useStudyStore } from '../store/studyStore';
import { useSelection } from '../hooks/useSelection';
import { useScrollContext } from '../hooks/useScrollContext';
import SelectionPopup from './SelectionPopup';
import SubjectEmptyState from './SubjectEmptyState';
import './NotePanel.css';

export default function NotePanel() {
  const bodyRef = useRef(null);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const setAiContext = useStudyStore(s => s.setAiContext);
  const setChatInputValue = useStudyStore(s => s.setChatInputValue);
  const aiContext = useStudyStore(s => s.aiContext);

  const currentContent = chapterContentMap[activeChapterId];
  const noteContent = currentContent?.note || '';
  const concepts = currentContent?.concepts || [];

  const { selectedText, popupPos, handleMouseUp, clearSelection } = useSelection(bodyRef);

  useScrollContext(bodyRef, useCallback((section) => {
    setAiContext(section);
  }, [setAiContext]));

  const handleAsk = (text) => {
    setChatInputValue(text.slice(0, 200));
  };

  const handleConceptClick = (anchor) => {
    const el = bodyRef.current?.querySelector(`[id="${anchor}"]`)?.closest('h2');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  // No content for this chapter
  if (!currentContent || !noteContent) {
    return (
      <div className="note-panel">
        <SubjectEmptyState />
      </div>
    );
  }

  return (
    <div className="note-panel">
      <div className="note-context-bar">
        <span className="note-context-dot" />
        AI is watching: <strong>{aiContext}</strong>
      </div>

      <div className="note-body" ref={bodyRef} onMouseUp={handleMouseUp}>
        <SelectionPopup
          text={selectedText}
          position={popupPos}
          onAsk={handleAsk}
          onDismiss={clearSelection}
        />

        {concepts.length > 0 && (
          <div className="note-concepts-toc">
            <span className="toc-label">📋 Concepts in this chapter</span>
            <div className="toc-list">
              {concepts.map(c => (
                <button
                  key={c.id}
                  className="toc-link"
                  onClick={() => handleConceptClick(c.anchor)}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="note-content">
          <ReactMarkdown>{noteContent}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
