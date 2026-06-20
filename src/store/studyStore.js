import { create } from 'zustand';
import { getAnna } from '../anna/sdk';
import { seedState } from '../anna/seed';

// Persist current state to Anna storage (fire and forget)
async function persistState(state) {
  try {
    const anna = await getAnna();
    // Strip content field — Anna bridge crashes on large strings
    const trimmedRaw = {};
    if (state.rawResources) {
      for (const [key, list] of Object.entries(state.rawResources)) {
        trimmedRaw[key] = list.map(({ content, ...rest }) => rest);
      }
    }
    const payload = {
      version: 1,
      subjects: state.subjects,
      chapterContentMap: state.chapterContentMap,
      rows: state.rows,
      rawResources: trimmedRaw,
      urlResources: state.urlResources,
    };
    await anna.storage.set('studypath_state', payload);
  } catch (e) { console.warn('Anna storage persist failed:', e); }
}

export const useStudyStore = create((set, get) => ({
  // ─── Init ───
  initialized: false,

  // ─── Learning path ───
  activeChapterId: null,
  activeSectionId: null,

  // ─── Chapter content ───
  chapterContentMap: {},

  // ─── Chat ───
  messages: [
    { role: "ai", content: "Hi! I'm your AI study mentor. Select a subject to get started." }
  ],
  aiContext: "",
  chatInputValue: "",

  // ─── Activity bar ───
  activeActivity: "learn",

  // ─── User profile ───
  userProfile: { experienceLevel: "intermediate", isFirstSession: false },

  // ─── Multi-subject / Home ───
  subjects: [],
  rows: [],
  expandedRowId: null,
  currentView: "home",
  searchQuery: "",

  // ─── Resources ───
  rawResources: {},
  urlResources: {},

  // ─── Init from Anna storage ───
  initFromAnna: async () => {
    if (get().initialized) return;
    try {
      const anna = await getAnna();
      let state = await anna.storage.get('studypath_state');

      if (!state || !state.subjects) {
        // First run: seed demo data
        state = seedState();
        await anna.storage.set('studypath_state', state);
      }

      set({
        initialized: true,
        subjects: state.subjects || [],
        chapterContentMap: state.chapterContentMap || {},
        rows: state.rows || [],
        rawResources: state.rawResources || {},
        urlResources: state.urlResources || {},
      });
    } catch (e) {
      console.warn('Anna init failed, using empty state:', e);
      set({ initialized: true });
    }
  },

  // ─── Actions ───
  setExpandedRow: (rowId) => set(state => ({
    expandedRowId: state.expandedRowId === rowId ? null : rowId,
  })),
  setCurrentView: (view) => set({ currentView: view, expandedRowId: null }),
  setSearchQuery: (q) => set({ searchQuery: q, expandedRowId: null }),

  addRawResource: (subjectId, resource) => set(state => {
    const current = state.rawResources[subjectId] || [];
    const updated = { ...state.rawResources, [subjectId]: [...current, resource] };
    persistState({ ...state, rawResources: updated });
    return { rawResources: updated };
  }),

  addSubject: (name) => {
    const id = 'subj-' + Date.now();
    const colors = ['blue','green','orange','purple','yellow','red'];
    const icons = ['📚','💡','🎯','🔬','🧩','📐'];
    const idx = get().subjects.length;
    const newSubject = {
      id, name,
      icon: icons[idx % icons.length],
      color: colors[idx % colors.length],
      activeChapter: null,
      lastStudied: null,
      createdAt: new Date().toISOString(),
    };
    set(state => {
      const newRows = state.rows.map((row, i) => {
        if (i === state.rows.length - 1) {
          return { ...row, subjectIds: [...row.subjectIds, id] };
        }
        return row;
      });
      const newState = { subjects: [...state.subjects, newSubject], rows: newRows };
      persistState({ ...state, ...newState });
      return newState;
    });
  },

  initializeSubject: (subjectId) => {
    const state = get();
    const subject = state.subjects.find(s => s.id === subjectId);
    if (!subject) return;

    const resources = state.rawResources[subjectId] || [];
    const hasResources = resources.length > 0;

    // Build sections from uploaded resources, or use defaults
    const sections = hasResources
      ? resources.map((r, i) => ({
          id: `${subjectId}-res-${i+1}`,
          title: r.name.replace(/\.[^.]+$/, ''),
          subsections: [
            { id: `${subjectId}-res-${i+1}.1`, title: 'Key Points', done: false },
            { id: `${subjectId}-res-${i+1}.2`, title: 'Summary', done: false },
          ],
        }))
      : [
          { id: `${subjectId}-1`, title: 'Introduction & Fundamentals',
            subsections: [
              { id: `${subjectId}-1.1`, title: 'Core Concepts', done: false },
              { id: `${subjectId}-1.2`, title: 'Key Terminology', done: false },
            ]},
          { id: `${subjectId}-2`, title: 'Core Principles',
            subsections: [
              { id: `${subjectId}-2.1`, title: 'Main Theory', done: false },
              { id: `${subjectId}-2.2`, title: 'Practical Applications', done: false },
            ]},
        ];

    sections.push({
      id: `${subjectId}-research`, title: '🔬 Open Research Questions',
      subsections: [
        { id: `${subjectId}-r1`, title: 'Future Directions', done: false },
        { id: `${subjectId}-r2`, title: 'Unsolved Problems', done: false },
      ],
    });

    const tree = { id: subjectId, title: subject.name, sections };

    const resourceList = hasResources
      ? resources.map(r => `- 📄 **${r.name}** (${r.size})`).join('\n')
      : '*No resources added yet. Upload files to generate richer content.*';

    const contentPreview = hasResources
      ? resources.filter(r => r.content).map(r =>
          `### From: ${r.name}\n${r.content.slice(0, 500)}${r.content.length > 500 ? '...' : ''}`
        ).join('\n\n') || ''
      : '';

    const note = `# ${subject.name}\n\n*Generated ${new Date().toISOString().slice(0, 10)}*\n\n## Resources Used\n${resourceList}\n\n${contentPreview ? '## Content Preview\n' + contentPreview + '\n\n' : ''}## 1. Getting Started\n\n> **🔑 Key Concept:** ${subject.name} is built on foundational principles explored through your uploaded resources.\n\nWork through each section with the AI mentor for explanations and examples.\n\n---\n\n*Add more resources anytime to refine your learning map.*`;

    const concepts = sections
      .filter(s => !s.id.includes('research'))
      .map((s, i) => ({
        id: `${subjectId}-c${i+1}`,
        title: s.title,
        anchor: s.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      }));

    set(state => {
      const newState = {
        chapterContentMap: { ...state.chapterContentMap, [subjectId]: { tree, note, concepts } },
        activeActivity: 'learn',
        activeSectionId: tree.sections[0].subsections[0].id,
        aiContext: subject.name,
      };
      persistState({ ...state, ...newState });
      return newState;
    });
  },

  setActiveChapter: (chapterId) => {
    const state = get();
    const content = state.chapterContentMap[chapterId];
    const hasContent = content && content.tree && content.note;
    set({
      activeChapterId: chapterId,
      activeSectionId: content?.tree?.sections?.[0]?.subsections?.[0]?.id || null,
      aiContext: content?.tree?.title || "",
      activeActivity: hasContent ? "learn" : "files",
    });
    // Update lastStudied
    const subject = state.subjects.find(s => s.id === chapterId);
    if (subject) {
      set(state => {
        const newState = {
          subjects: state.subjects.map(s =>
            s.id === chapterId ? { ...s, lastStudied: new Date().toISOString() } : s)
        };
        persistState({ ...state, ...newState });
        return newState;
      });
    }
  },
  setActiveSection: (sectionId) => set({ activeSectionId: sectionId }),
  setAiContext: (context) => set({ aiContext: context }),
  setActiveActivity: (activity) => set({ activeActivity: activity }),

  addMessage: (msg) => set(state => ({ messages: [...state.messages, msg] })),
  addUserMessage: (text, quote) => {
    const msg = { role: "user", content: text };
    if (quote) msg.quote = quote;
    get().addMessage(msg);
    return msg;
  },
  addAiMessage: (content) => {
    get().addMessage({ role: "ai", content });
  },
  setChatInputValue: (val) => set({ chatInputValue: val }),
  selectText: (text) => { set({ chatInputValue: text.slice(0, 200) }); },
}));
