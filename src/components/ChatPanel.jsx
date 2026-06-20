import { useRef, useEffect, useCallback } from 'react';
import { useStudyStore } from '../store/studyStore';
import { getAnna } from '../anna/sdk';
import './ChatPanel.css';

export default function ChatPanel() {
  const messages = useStudyStore(s => s.messages);
  const chatInputValue = useStudyStore(s => s.chatInputValue);
  const aiContext = useStudyStore(s => s.aiContext);
  const addAiMessage = useStudyStore(s => s.addAiMessage);
  const addUserMessage = useStudyStore(s => s.addUserMessage);
  const setChatInputValue = useStudyStore(s => s.setChatInputValue);
  const chapterContentMap = useStudyStore(s => s.chapterContentMap);
  const activeChapterId = useStudyStore(s => s.activeChapterId);
  const hasSubjectContent = chapterContentMap[activeChapterId];
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(async () => {
    const text = chatInputValue.trim();
    if (!text) return;

    addUserMessage(text);
    setChatInputValue('');

    addAiMessage('...');
    const anna = await getAnna();
    const response = await anna.llm.chat({ messages: [{ role: 'user', content: text }] });

    useStudyStore.setState(state => ({
      messages: state.messages.slice(0, -1).concat([{ role: 'ai', content: response.content }])
    }));
  }, [chatInputValue, addUserMessage, addAiMessage, setChatInputValue]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-panel">
      <div className="chat-inner">
        <div className="chat-header">
        💬 AI Study Mentor
        <span className="chat-context-tag" title={aiContext}>
          📍 {aiContext.length > 30 ? aiContext.slice(0, 30) + '…' : aiContext}
        </span>
      </div>

      <div className="chat-messages">
        {!hasSubjectContent && (
          <div className="chat-msg ai">
            Hi! I'm your AI study mentor. 👋<br /><br />
            To get started, add your learning materials in the <strong>📁 Files panel</strong> on the left. Once you have resources, click <strong>Initialize</strong> to generate your structured learning map.<br /><br />
            I'll then help you learn chapter by chapter — with explanations, examples, and quiz questions.
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`chat-msg ${msg.role}`}>
            {msg.quote && (
              <div className="chat-quote-block">
                "{msg.quote.length > 120 ? msg.quote.slice(0, 120) + '…' : msg.quote}"
              </div>
            )}
            {msg.content === '...' ? (
              <span className="chat-typing">Thinking<span className="typing-dots" /></span>
            ) : (
              <div className="chat-msg-content" dangerouslySetInnerHTML={renderMarkdown(msg.content)} />
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <div className="chat-input-row">
          <textarea
            className="chat-input"
            placeholder="Ask a question, or select text in the note…"
            rows={2}
            value={chatInputValue}
            onChange={(e) => setChatInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="chat-send-btn" onClick={handleSend}>Send</button>
        </div>
        <div className="chat-hints">
          <span><kbd>Select text</kbd> to bring into context</span>
          <span><kbd>Ctrl+L</kbd> ask about current section</span>
        </div>
      </div>
      </div>
    </div>
  );
}

function renderMarkdown(text) {
  const escaped = text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return {
    __html: escaped
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>')
      .replace(/📍/g, '<span style="color:var(--accent-blue)">📍</span>')
  };
}
