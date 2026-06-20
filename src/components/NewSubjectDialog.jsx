import { useState } from 'react';
import './NewSubjectDialog.css';

export default function NewSubjectDialog({ onClose, onCreate }) {
  const [name, setName] = useState('');

  const handleCreate = () => {
    if (name.trim()) {
      onCreate(name.trim());
      setName('');
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCreate();
    if (e.key === 'Escape') onClose();
  };

  return (
    <div className="nsd-overlay" onClick={onClose}>
      <div className="nsd-dialog" onClick={e => e.stopPropagation()}>
        <h3 className="nsd-title">New Subject</h3>
        <p className="nsd-desc">Start learning something new. You can add resources later.</p>
        <input
          className="nsd-input"
          placeholder="Subject name (e.g. Linear Algebra)"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <div className="nsd-actions">
          <button className="nsd-cancel" onClick={onClose}>Cancel</button>
          <button className="nsd-create" onClick={handleCreate} disabled={!name.trim()}>Create</button>
        </div>
      </div>
    </div>
  );
}
