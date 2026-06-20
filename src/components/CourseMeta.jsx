import { useStudyStore } from '../store/studyStore';
import { getCompletedCount, getTotalSections } from '../data/demoContent';
import './CourseMeta.css';

export default function CourseMeta() {
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const tree = chapterContentMap[activeChapterId]?.tree;
  const done = getCompletedCount(chapterContentMap, activeChapterId);
  const total = getTotalSections(chapterContentMap, activeChapterId);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="course-meta">
      <div className="course-meta-title">{tree?.title || 'Computer Networking'}</div>
      <div className="cm-progress-row">
        <div className="cm-progress-bar">
          <div className="cm-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="cm-progress-text">{done}/{total} · {pct}%</span>
      </div>
    </div>
  );
}
