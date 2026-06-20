import { useStudyStore } from '../store/studyStore';
import './SidePanel.css';

const typeColors = {
  RFC: 'var(--accent-blue)',
  Textbook: 'var(--accent-green)',
  Article: 'var(--accent-orange)',
  Reference: 'var(--accent-purple)',
};

export default function ResourcesPanel() {
  const urlResources = useStudyStore(s => s.urlResources);
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const subjects = useStudyStore(s => s.subjects);

  const resources = urlResources[activeChapterId] || [];

  function getChapterName(chapterId) {
    const subj = subjects.find(s => s.id === chapterId);
    return subj ? subj.name : chapterId;
  }

  return (
    <div className="side-panel">
      <div className="side-panel-header">
        Resources
        <span className="side-panel-count">{resources.length}</span>
      </div>
      <div className="side-panel-body">
        {resources.map((r, i) => (
          <div
            key={i}
            className="side-resource-item"
            onClick={() => window.open(r.url, '_blank', 'noopener,noreferrer')}
            title={`Open: ${r.url}`}
          >
            <div className="side-resource-title">
              <span className="side-resource-icon" style={{ color: typeColors[r.type] || 'var(--text-muted)' }}>
                {r.type === 'RFC' ? '📋' : r.type === 'Textbook' ? '📚' : r.type === 'Article' ? '📄' : '🔗'}
              </span>
              {r.title}
            </div>
            <div className="side-resource-type" style={{ color: typeColors[r.type] || 'var(--text-muted)' }}>
              {r.type}
            </div>
            <div className="side-resource-link">{r.url.length > 55 ? r.url.slice(0, 55) + '…' : r.url}</div>
            <div className="side-resource-cited">
              Cited in: {(r.citedIn || []).map(id => getChapterName(id)).join(', ')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
