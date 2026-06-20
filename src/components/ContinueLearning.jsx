import { useStudyStore } from '../store/studyStore';
import { getLastStudiedSubject, getSubjectChapters, formatLastStudied } from '../data/demoContent';
import './ContinueLearning.css';

export default function ContinueLearning({ onChapterClick }) {
  const subjects = useStudyStore(s => s.subjects);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const setCurrentView = useStudyStore(s => s.setCurrentView);
  const setActiveChapter = useStudyStore(s => s.setActiveChapter);

  const subject = getLastStudiedSubject(subjects);
  if (!subject) return null;

  const tree = getSubjectChapters(chapterContentMap, subject.id);
  const sections = (tree && tree.sections) ? tree.sections : [];

  const handleContinue = () => {
    setActiveChapter(subject.id);
    setCurrentView('learn');
  };

  return (
    <div className="cl-block">
      <div className="cl-header">
        <span className="cl-title">{subject.icon} {subject.name}</span>
        <span className="cl-meta">Last studied {formatLastStudied(subject.lastStudied)}</span>
      </div>
      <div className="cl-path-scroll">
        <div className="cl-path-track">
          {sections.map((sec, i) => {
            const subs = sec.subsections || [];
            const allDone = subs.length > 0 && subs.every(sub => sub.done);
            const hasActive = subs.some(sub => sub.active);
            const cls = hasActive ? 'active' : allDone ? 'done' : 'normal';
            const num = sec.id.includes('-') ? 'Ch' + sec.id.split('-').pop() : sec.id;
            return (
              <div className="cl-node-wrap" key={sec.id}>
                <div className="cl-node" onClick={handleContinue}>
                  <div className={`cl-circle ${cls}`}>{num}</div>
                  <div className={`cl-label ${hasActive ? 'active' : ''}`}>
                    {sec.title}
                  </div>
                </div>
                {i < sections.length - 1 && (
                  <div className="cl-conn">
                    <div className={`cl-line ${allDone ? 'done' : ''}`} />
                    <span className="cl-arr">▸</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <button className="cl-continue-btn" onClick={handleContinue}>
        Continue where you left off →
      </button>
    </div>
  );
}
