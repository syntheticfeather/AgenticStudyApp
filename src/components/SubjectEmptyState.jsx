import { useStudyStore } from '../store/studyStore';
import './SubjectEmptyState.css';

export default function SubjectEmptyState() {
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const allRawResources = useStudyStore(s => s.rawResources);
  const initializeSubject = useStudyStore(s => s.initializeSubject);
  const hasContent = chapterContentMap[activeChapterId];

  if (hasContent) return null;

  const resources = allRawResources[activeChapterId] || [];
  const hasResources = resources.length > 0;

  const handleInitialize = () => {
    initializeSubject(activeChapterId);
  };

  return (
    <div className="ses-container">
      <div className="ses-icon">{hasResources ? '📚' : '📦'}</div>
      <h2 className="ses-title">{hasResources ? `${resources.length} Resource${resources.length > 1 ? 's' : ''} Ready` : 'Ready to Start'}</h2>
      {!hasResources && (
        <p className="ses-desc">
          Add your learning materials in the <strong>📁 Files panel</strong> on the left, then click <strong>Initialize</strong> to generate your structured learning map.
        </p>
      )}
      {hasResources && (
        <p className="ses-desc">
          <strong>{resources.length} file{resources.length > 1 ? 's' : ''}</strong> uploaded. Initialize will generate a learning map based on your materials.
        </p>
      )}
      <div className="ses-steps">
        {!hasResources && (
          <div className="ses-step">
            <span className="ses-step-num">1</span>
            <span>Add resources (drop files or paste links)</span>
          </div>
        )}
        <div className="ses-step">
          <span className="ses-step-num">{hasResources ? 1 : 2}</span>
          <span>Click Initialize to generate your learning map</span>
        </div>
        <div className="ses-step">
          <span className="ses-step-num">{hasResources ? 2 : 3}</span>
          <span>Start learning chapter by chapter with AI</span>
        </div>
      </div>
      <button className="ses-init-btn" onClick={handleInitialize}>
        ✨ {hasResources ? `Initialize from ${resources.length} Resource${resources.length > 1 ? 's' : ''}` : 'Initialize Now'}
      </button>
      {!hasResources && (
        <p className="ses-hint">You can also initialize without resources — a basic template will be generated.</p>
      )}
    </div>
  );
}
