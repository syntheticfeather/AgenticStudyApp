import { useState, useCallback, useEffect } from 'react';
import { useStudyStore } from './store/studyStore';
import Header from './components/Header';
import HomePage from './components/HomePage';
import TopFlowMap from './components/TopFlowMap';
import ActivityBar from './components/ActivityBar';
import ChapterTree from './components/ChapterTree';
import FilesPanel from './components/FilesPanel';
import SearchPanel from './components/SearchPanel';
import ResourcesPanel from './components/ResourcesPanel';
import NotePanel from './components/NotePanel';
import ChatPanel from './components/ChatPanel';
import CourseMeta from './components/CourseMeta';
import ChatTopBar from './components/ChatTopBar';
import ResizeHandle from './components/ResizeHandle';
import './App.css';

function LeftPanel() {
  const activity = useStudyStore(s => s.activeActivity);
  switch (activity) {
    case 'files':     return <FilesPanel />;
    case 'search':    return <SearchPanel />;
    case 'resources': return <ResourcesPanel />;
    default:          return <ChapterTree />;
  }
}

function LearnView() {
  const [treeWidth, setTreeWidth] = useState(220);
  const [chatWidth, setChatWidth] = useState(340);
  const setActiveChapter = useStudyStore(s => s.setActiveChapter);
  const setActiveActivity = useStudyStore(s => s.setActiveActivity);

  const onTreeResize = useCallback((delta) => {
    setTreeWidth(w => Math.min(400, Math.max(160, w + delta)));
  }, []);

  const onChatResize = useCallback((delta) => {
    setChatWidth(w => Math.min(500, Math.max(220, w - delta)));
  }, []);

  const handleChapterClick = useCallback((chapterId) => {
    setActiveChapter(chapterId);
    setActiveActivity('learn');
  }, [setActiveChapter, setActiveActivity]);

  return (
    <>
      {/* ── Top bar: 3 sections, 40/30/30 ── */}
      <div className="top-bar">
        <div className="topbar-section topbar-path">
          <TopFlowMap onChapterClick={handleChapterClick} />
        </div>
        <div className="topbar-section topbar-meta">
          <CourseMeta />
        </div>
        <div className="topbar-section topbar-ai">
          <ChatTopBar />
        </div>
      </div>

      {/* ── Main area ── */}
      <div className="app-main">
        <ActivityBar />
        <div style={{ width: treeWidth, flexShrink: 0, overflow: 'hidden' }}>
          <LeftPanel />
        </div>
        <ResizeHandle onResize={onTreeResize} />
        <NotePanel />
        <ResizeHandle onResize={onChatResize} />
        <div style={{ width: chatWidth, flexShrink: 0, overflow: 'hidden' }}>
          <ChatPanel />
        </div>
      </div>
    </>
  );
}

export default function App() {
  const currentView = useStudyStore(s => s.currentView);
  const initialized = useStudyStore(s => s.initialized);
  const initFromAnna = useStudyStore(s => s.initFromAnna);

  useEffect(() => {
    initFromAnna().then(() => {
      // Support deep-linking: ?view=learn&subject=networking
      const params = new URLSearchParams(window.location.search);
      const view = params.get('view');
      const subject = params.get('subject');
      if (view === 'learn' && subject) {
        useStudyStore.getState().setActiveChapter(subject);
        useStudyStore.getState().setCurrentView('learn');
      }
    });
  }, [initFromAnna]);

  if (!initialized) {
    return (
      <div className="app-container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--text-muted)', fontSize: '14px' }}>
          Loading StudyPath…
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Header />
      {currentView === 'home' ? <HomePage /> : <LearnView />}
    </div>
  );
}
