import { useMemo } from 'react';
import { useStudyStore } from '../store/studyStore';
import './TopFlowMap.css';

export default function TopFlowMap({ onChapterClick }) {
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);

  const tree = chapterContentMap[activeChapterId]?.tree;

  const chapters = useMemo(() => {
    if (!tree || !tree.sections) return [];
    return tree.sections.map((s, i) => {
      const subs = s.subsections || [];
      const allDone = subs.length > 0 && subs.every(sub => sub.done);
      const num = s.id.includes('-') ? 'Ch' + s.id.split('-').pop() : s.id;
      return {
        id: s.id,
        num,
        title: s.title,
        key: i < 3,
        done: allDone,
        order: i,
      };
    });
  }, [tree]);

  const sorted = [...chapters].sort((a, b) => a.order - b.order);

  if (!tree) {
    return (
      <div className="top-flow top-flow-empty">
        <span className="top-flow-empty-text">No chapters yet — add resources to generate your learning path</span>
      </div>
    );
  }

  return (
    <div className="top-flow">
      <div className="top-flow-header">
        <span className="top-flow-title">Learning Path</span>
      </div>
      <div className="flow-scroll">
        <div className="flow-track">
          {sorted.map((ch, i) => (
            <div className="flow-node-wrap" key={ch.id}>
              <FlowNode
                chapter={ch}
                active={ch.id === activeChapterId}
                onClick={() => onChapterClick?.(ch.id)}
              />
              {i < sorted.length - 1 && (
                <div className="flow-connector">
                  <div className={`flow-line ${ch.done ? 'done' : ''}`} />
                  <span className="flow-arrow">▸</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FlowNode({ chapter, active, onClick }) {
  const cls = [
    'flow-circle',
    chapter.key ? 'key' : 'normal',
    chapter.done ? 'done' : '',
    active ? 'active' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className="flow-node" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className={cls}>
        {chapter.num}
        {chapter.done && <span className="flow-check">✓</span>}
      </div>
      <div className={`flow-label ${active ? 'active' : ''}`}>{chapter.title}</div>
    </div>
  );
}
