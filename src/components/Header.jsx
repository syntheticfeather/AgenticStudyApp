import { useStudyStore } from '../store/studyStore';
import './Header.css';

export default function Header() {
  const currentView = useStudyStore(s => s.currentView);
  const setCurrentView = useStudyStore(s => s.setCurrentView);
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const subjectName = chapterContentMap[activeChapterId]?.tree?.title || '';

  return (
    <div className="app-header">
      <div className="header-left">
        <span className="header-logo" onClick={() => setCurrentView('home')}>
          📖 Study<span className="header-logo-accent">Path</span>
        </span>
        {currentView === 'learn' && (
          <span className="header-breadcrumb">
            <span className="header-breadcrumb-sep">/</span>
            <span className="header-breadcrumb-back" onClick={() => setCurrentView('home')}>Home</span>
            {subjectName && (
              <>
                <span className="header-breadcrumb-sep">/</span>
                <span className="header-breadcrumb-current">{subjectName}</span>
              </>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
