import { useStudyStore } from '../store/studyStore';
import SubjectNode from './SubjectNode';
import './SubjectGrid.css';

export default function SubjectGrid({ onChapterClick, onAddSubject }) {
  const subjects = useStudyStore(s => s.subjects);
  const searchQuery = useStudyStore(s => s.searchQuery);

  const filtered = searchQuery.trim()
    ? subjects.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : subjects;

  return (
    <div className="sg-container">
      <div className="sg-grid">
        {filtered.map(subj => (
          <SubjectNode
            key={subj.id}
            subject={subj}
            onClick={() => onChapterClick(subj.id)}
          />
        ))}
        <div className="sg-add-btn" onClick={onAddSubject} title="Add new subject">+</div>
      </div>
    </div>
  );
}
