import { useState } from 'react';
import { useStudyStore } from '../store/studyStore';
import './ChapterTree.css';

export default function ChapterTree() {
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const activeSectionId = useStudyStore(s => s.activeSectionId);
  const setActiveSection = useStudyStore(s => s.setActiveSection);
  const [collapsed, setCollapsed] = useState({});

  const currentTree = chapterContentMap[activeChapterId]?.tree;
  if (!currentTree) return null;

  const toggleSection = (id) => {
    setCollapsed(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="tree-panel">
      <div className="tree-panel-header">
        {currentTree.title}
        <span className="tree-chevron-down">▼</span>
      </div>
      <div className="tree-panel-body">
        {currentTree.sections.map(section => (
          <div key={section.id} className="tree-section">
            <div
              className="tree-section-header"
              onClick={() => toggleSection(section.id)}
            >
              <span className={`tree-chevron ${!collapsed[section.id] ? 'open' : ''}`}>▶</span>
              {section.title}
            </div>
            {!collapsed[section.id] && section.subsections.map(sub => (
              <div
                key={sub.id}
                className={`tree-item ${sub.id === activeSectionId ? 'active' : ''}`}
                onClick={() => setActiveSection(sub.id)}
              >
                <span className={`tree-dot ${sub.done ? 'done' : sub.active ? 'current' : 'todo'}`} />
                {sub.title}
                {sub.quizCount && <span className="tree-badge-quiz">{sub.quizCount}Q</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
