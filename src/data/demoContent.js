// Helper functions only — all data is now in IndexedDB via db.js + store

// Format last studied time
export function formatLastStudied(dateStr) {
  if (!dateStr) return "Not started";
  const now = new Date();
  const date = new Date(dateStr);
  const diffHours = Math.floor((now - date) / (1000 * 60 * 60));
  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return `${Math.floor(diffDays / 7)}w ago`;
}

// Get last studied subject from subjects array
export function getLastStudiedSubject(subjects) {
  if (!subjects || subjects.length === 0) return null;
  const studied = subjects.filter(s => s.lastStudied).sort((a, b) =>
    new Date(b.lastStudied) - new Date(a.lastStudied));
  return studied[0] || null;
}

// Get subject by ID
export function getSubjectById(subjects, id) {
  return subjects ? subjects.find(s => s.id === id) || null : null;
}

// Get chapter tree for a subject
export function getSubjectChapters(chapterContentMap, subjectId) {
  const content = chapterContentMap?.[subjectId];
  if (content?.tree) return content.tree;
  return null;
}

// Count completed chapters
export function getCompletedCount(chapterContentMap, subjectId) {
  const tree = getSubjectChapters(chapterContentMap, subjectId);
  if (!tree || !tree.sections) return 0;
  let count = 0;
  tree.sections.forEach(s => {
    if (s.subsections && s.subsections.length > 0 && s.subsections.every(sub => sub.done)) count++;
  });
  return count;
}

// Count total chapters
export function getTotalSections(chapterContentMap, subjectId) {
  const tree = getSubjectChapters(chapterContentMap, subjectId);
  if (!tree || !tree.sections) return 0;
  return tree.sections.length;
}
