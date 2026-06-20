import { useCallback } from 'react';
import './ResizeHandle.css';

export default function ResizeHandle({ onResize }) {
  const onMouseDown = useCallback((e) => {
    e.preventDefault();
    const startX = e.clientX;

    const onMouseMove = (ev) => {
      const delta = ev.clientX - startX;
      onResize(delta);
    };

    const onMouseUp = () => {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  }, [onResize]);

  return <div className="resize-handle" onMouseDown={onMouseDown} />;
}
