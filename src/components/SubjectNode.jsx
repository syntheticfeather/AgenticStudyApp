import { useStudyStore } from '../store/studyStore';
import { getCompletedCount, getTotalSections } from '../data/demoContent';
import './SubjectNode.css';

const iconBg = {
  blue: 'rgba(75,110,204,0.08)',
  green: 'rgba(74,124,89,0.08)',
  orange: 'rgba(184,92,56,0.08)',
  purple: 'rgba(123,94,167,0.08)',
  yellow: 'rgba(184,148,46,0.08)',
  red: 'rgba(184,92,56,0.08)',
};

export default function SubjectNode({ subject, active, onClick }) {
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const { icon, name } = subject;
  const completed = getCompletedCount(chapterContentMap, subject.id);
  const total = getTotalSections(chapterContentMap, subject.id);
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Color coding: >50% green, 1-50% orange, 0% neutral
  let statusColor = 'var(--text-dim)';
  let statusBg = 'var(--surface)';
  if (pct > 50) { statusColor = 'var(--accent-green)'; statusBg = 'rgba(74,124,89,0.08)'; }
  else if (pct > 0) { statusColor = 'var(--accent-orange)'; statusBg = 'rgba(184,92,56,0.08)'; }

  return (
    <div
      className={`subject-node ${active ? 'active' : ''}`}
      onClick={onClick}
      title={`${name} — ${completed}/${total} chapters`}
    >
      <div className="sn-icon" style={{ background: iconBg[subject.color] || 'rgba(0,0,0,0.04)' }}>
        {icon}
      </div>
      <div className="sn-info">
        <div className="sn-name">{name}</div>
        <div className="sn-meta" style={{ color: statusColor }}>
          {total > 0 ? `${pct}% done` : 'Not started'}
        </div>
      </div>
      {total > 0 && (
        <div className="sn-progress-ring">
          <svg width="28" height="28" viewBox="0 0 28 28">
            <circle cx="14" cy="14" r="11" fill="none" stroke="var(--border)" strokeWidth="3" />
            <circle cx="14" cy="14" r="11" fill="none"
              stroke={statusColor}
              strokeWidth="3"
              strokeDasharray={`${pct * 0.69} 69`}
              strokeLinecap="round"
              transform="rotate(-90 14 14)" />
          </svg>
          <span className="sn-progress-text" style={{ color: statusColor }}>{completed}</span>
        </div>
      )}
    </div>
  );
}
