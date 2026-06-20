import { useStudyStore } from '../store/studyStore';
import './ActivityBar.css';

const icons = [
  { id: 'files', icon: '📁', label: 'Files' },
  { id: 'learn', icon: '📖', label: 'Learn' },
  { id: 'search', icon: '🔍', label: 'Search' },
  { id: 'resources', icon: '📦', label: 'Resources' },
];

export default function ActivityBar() {
  const active = useStudyStore(s => s.activeActivity);
  const setActive = useStudyStore(s => s.setActiveActivity);

  return (
    <div className="activity-bar">
      {icons.map(item => (
        <div
          key={item.id}
          className={`activity-icon ${item.id === active ? 'active' : ''}`}
          title={item.label}
          onClick={() => setActive(item.id)}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
}
