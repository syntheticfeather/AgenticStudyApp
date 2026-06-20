import { useState, useCallback, useEffect } from 'react';

export function useSelection(containerRef) {
  const [selectedText, setSelectedText] = useState('');
  const [popupPos, setPopupPos] = useState(null);

  const handleMouseUp = useCallback(() => {
    const sel = window.getSelection();
    const text = sel.toString().trim();

    if (text.length > 0 && containerRef.current) {
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();

      setSelectedText(text);
      setPopupPos({
        left: rect.left - containerRect.left + rect.width / 2 - 60,
        top: rect.top - containerRect.top - 36,
      });
    } else {
      setSelectedText('');
      setPopupPos(null);
    }
  }, [containerRef]);

  const clearSelection = useCallback(() => {
    setSelectedText('');
    setPopupPos(null);
    window.getSelection().removeAllRanges();
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        clearSelection();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [containerRef, clearSelection]);

  return { selectedText, popupPos, handleMouseUp, clearSelection };
}
