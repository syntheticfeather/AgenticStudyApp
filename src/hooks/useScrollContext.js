import { useEffect, useRef } from 'react';

export function useScrollContext(containerRef, onSectionChange) {
  const observerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const text = entry.target.textContent.replace(/^\d+\.\s*/, '').trim();
            onSectionChange(text);
          }
        });
      },
      { threshold: 0.5, root: containerRef.current, rootMargin: '-60px 0px' }
    );

    const headings = containerRef.current.querySelectorAll('h2');
    headings.forEach(h => observerRef.current.observe(h));

    return () => observerRef.current?.disconnect();
  }, [containerRef, onSectionChange]);
}
