import { useStudyStore } from '../store/studyStore';
import { getCompletedCount, getTotalSections } from '../data/demoContent';
import './HomeSidebar.css';

export default function HomeSidebar() {
  const subjects = useStudyStore(s => s.subjects);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);

  const totalSubjects = subjects.length;
  let totalDone = 0;
  let totalChapters = 0;
  subjects.forEach(s => {
    totalDone += getCompletedCount(chapterContentMap, s.id);
    totalChapters += getTotalSections(chapterContentMap, s.id);
  });
  const overallPct = totalChapters > 0 ? Math.round((totalDone / totalChapters) * 100) : 0;

  const recentSubjects = [...subjects]
    .filter(s => s.lastStudied)
    .sort((a, b) => new Date(b.lastStudied) - new Date(a.lastStudied))
    .slice(0, 3);

  return (
    <div className="hs-sidebar">
      <div className="hs-card">
        <div className="hs-card-title">Overview</div>
        <div className="hs-stat">
          <span className="hs-stat-val">{totalSubjects}</span>
          <span className="hs-stat-label">Subjects</span>
        </div>
        <div className="hs-stat">
          <span className="hs-stat-val">{totalDone}/{totalChapters}</span>
          <span className="hs-stat-label">Chapters done</span>
        </div>
        <div className="hs-progress-bar">
          <div className="hs-progress-fill" style={{ width: `${overallPct}%` }} />
        </div>
        <span className="hs-progress-text">{overallPct}% overall progress</span>
      </div>

      {recentSubjects.length > 0 && (
        <div className="hs-card">
          <div className="hs-card-title">Recent</div>
          {recentSubjects.map(s => (
            <div key={s.id} className="hs-recent-item">
              <span className="hs-recent-icon">{s.icon}</span>
              <span className="hs-recent-name">{s.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
