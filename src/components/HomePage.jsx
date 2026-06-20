import { useState, useCallback } from 'react';
import { useStudyStore } from '../store/studyStore';
import ContinueLearning from './ContinueLearning';
import SubjectGrid from './SubjectGrid';
import CreateSubjectBar from './CreateSubjectBar';
import HomeSidebar from './HomeSidebar';
import './HomePage.css';

export default function HomePage() {
  const searchQuery = useStudyStore(s => s.searchQuery);
  const setSearchQuery = useStudyStore(s => s.setSearchQuery);
  const setCurrentView = useStudyStore(s => s.setCurrentView);
  const setActiveChapter = useStudyStore(s => s.setActiveChapter);
  const addSubject = useStudyStore(s => s.addSubject);
  const [showCreate, setShowCreate] = useState(false);

  const handleChapterClick = useCallback((subjectId) => {
    setActiveChapter(subjectId);
    setCurrentView('learn');
  }, [setActiveChapter, setCurrentView]);

  const handleCreate = (name) => {
    addSubject(name);
    setShowCreate(false);
  };

  return (
    <div className="home-page">
      <div className="home-main">
        <ContinueLearning onChapterClick={handleChapterClick} />
        <div className="home-section-header">
          <div className="home-section-title">Your Subjects</div>
          <div className="home-search">
            <span className="home-search-icon">🔍</span>
            <input
              className="home-search-input"
              placeholder="Search subjects…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <SubjectGrid
          onChapterClick={handleChapterClick}
          onAddSubject={() => setShowCreate(true)}
        />
        {showCreate && (
          <CreateSubjectBar
            onCreate={handleCreate}
            onCancel={() => setShowCreate(false)}
          />
        )}
      </div>
      <HomeSidebar />
    </div>
  );
}
