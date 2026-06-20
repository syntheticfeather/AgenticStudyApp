export default function SelectionPopup({ text, position, onAsk, onDismiss }) {
  if (!position || !text) return null;

  return (
    <div
      className="selection-popup visible"
      style={{ left: position.left, top: position.top }}
      onClick={() => { onAsk(text); onDismiss(); }}
    >
      💬 Ask AI about this
    </div>
  );
}
