import { useStudyStore } from '../store/studyStore';
import './ChapterPlaceholder.css';

export default function ChapterPlaceholder() {
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const subjects = useStudyStore(s => s.subjects);
  const subject = subjects.find(s => s.id === activeChapterId);

  return (
    <div className="chapter-placeholder">
      <div className="placeholder-icon">📝</div>
      <h2 className="placeholder-title">
        {subject ? subject.name : 'Unknown Subject'}
      </h2>
      <p className="placeholder-desc">
        This chapter hasn't been generated yet.
      </p>
      <p className="placeholder-hint">
        Add resources in the <strong>📁 Files</strong> tab and the AI will create a structured chapter note with concepts, examples, and quiz questions.
      </p>
      <button className="placeholder-btn" onClick={() => alert('Coming soon: AI note generation via Anna SDK')}>
        ✨ Generate Chapter Note
      </button>
    </div>
  );
}
