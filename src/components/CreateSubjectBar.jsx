import { useState } from 'react';
import './CreateSubjectBar.css';

export default function CreateSubjectBar({ onCreate, onCancel }) {
  const [name, setName] = useState('');

  const handleCreate = () => {
    if (name.trim()) onCreate(name.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCreate();
    if (e.key === 'Escape') onCancel();
  };

  return (
    <div className="csb-bar">
      <div className="csb-icon">📚</div>
      <input
        className="csb-input"
        placeholder="Subject name (e.g. Linear Algebra)"
        value={name}
        onChange={e => setName(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
      />
      <button className="csb-create" onClick={handleCreate} disabled={!name.trim()}>
        Create
      </button>
      <button className="csb-cancel" onClick={onCancel}>Cancel</button>
    </div>
  );
}
