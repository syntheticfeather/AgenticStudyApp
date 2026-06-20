import './ChatTopBar.css';

export default function ChatTopBar() {
  return (
    <div className="ctb-bar">
      <span className="ctb-title">AI Assistant</span>
      <div className="ctb-actions">
        <button className="ctb-btn" title="New chat">+ New</button>
        <button className="ctb-btn" title="Chat history">History</button>
      </div>
    </div>
  );
}
