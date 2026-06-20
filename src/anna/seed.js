// Seed demo data for first-time users. Written to anna.storage on first run.

export function seedState() {
  return {
    version: 1,
    subjects: [
      { id: 'networking', name: 'Computer Networking', icon: '🌐', color: 'blue', activeChapter: null, lastStudied: '2026-06-20T14:30:00Z', createdAt: '2026-06-20T00:00:00Z' },
      { id: 'os', name: 'Operating Systems', icon: '💻', color: 'green', activeChapter: null, lastStudied: '2026-06-17T09:00:00Z', createdAt: '2026-06-20T00:00:00Z' },
      { id: 'crypto', name: 'Cryptography', icon: '🔒', color: 'orange', activeChapter: null, lastStudied: null, createdAt: '2026-06-20T00:00:00Z' },
      { id: 'database', name: 'Database Systems', icon: '📊', color: 'purple', activeChapter: null, lastStudied: '2026-06-13T16:00:00Z', createdAt: '2026-06-20T00:00:00Z' },
      { id: 'math', name: 'Discrete Math', icon: '📐', color: 'yellow', activeChapter: null, lastStudied: null, createdAt: '2026-06-20T00:00:00Z' },
      { id: 'physics', name: 'Physics', icon: '⚡', color: 'red', activeChapter: null, lastStudied: '2026-06-15T11:00:00Z', createdAt: '2026-06-20T00:00:00Z' },
      { id: 'biology', name: 'Biology', icon: '🧬', color: 'green', activeChapter: null, lastStudied: null, createdAt: '2026-06-20T00:00:00Z' },
    ],
    rows: [
      { id: 'row1', subjectIds: ['networking', 'os', 'crypto', 'database'], direction: 'ltr' },
      { id: 'row2', subjectIds: ['math', 'physics', 'biology'], direction: 'rtl' },
    ],
    chapterContentMap: {
      networking: {
        tree: {
          id: 'networking', title: 'Computer Networking',
          sections: [
            { id: 'net-2', title: 'Application Layer', subsections: [
              { id: 'net-2.1', title: 'Network App Architectures', done: true },
              { id: 'net-2.2', title: 'HTTP Protocol', done: true },
              { id: 'net-2.3', title: 'DNS', done: true },
            ]},
            { id: 'net-3', title: 'Transport Layer', subsections: [
              { id: 'net-3.1', title: 'Multiplexing', done: true },
              { id: 'net-3.2', title: 'UDP', done: true },
              { id: 'net-3.3', title: 'TCP / Reliable Transfer', done: true },
            ]},
            { id: 'net-4', title: 'Network Layer', subsections: [
              { id: 'net-4.1', title: 'Forwarding & Routing', done: true },
              { id: 'net-4.2', title: 'IP Protocol', active: true },
              { id: 'net-4.3', title: 'CIDR & Subnetting', done: false },
            ]},
            { id: 'net-1', title: 'Overview', subsections: [
              { id: 'net-1.1', title: 'Network Edge & Core', done: false },
            ]},
            { id: 'net-5', title: 'Link Layer', subsections: [
              { id: 'net-5.1', title: 'Error Detection', done: false },
            ]},
            { id: 'net-6', title: 'Network Security', subsections: [
              { id: 'net-6.1', title: 'Cryptography Basics', done: false },
            ]},
          ]
        },
        note: '# Computer Networking\n\n## Application Layer\n\n*Generated 2026-06-14*\n\n### Principles of Network Applications\n\n> **🔑 Key Concept:** Network applications run on end systems. Two architectures: **Client-Server** and **P2P**.\n\n### HTTP\n\nHTTP is the Web\'s protocol on TCP port 80.\n\n### DNS\n\nDNS translates hostnames to IP addresses.\n\n## Transport Layer\n\n*Generated 2026-06-16*\n\n### TCP\n\nReliable, in-order. Three-way handshake: SYN → SYN+ACK → ACK.\n\n## Network Layer\n\n*Generated 2026-06-17*\n\n### IP Protocol\n\n> **🔑 Key Concept:** 32-bit address, dotted-decimal, network ID + host ID.\n\n### CIDR\n\nClassless Inter-Domain Routing. /26 = borrow 2 host bits.\n\n### 📌 Example: Subnetting\n\n4 departments, ~50 hosts each → /26 → 4 subnets of 64.',
        concepts: [
          { id: 'nc-netarch', title: 'Network Architectures', anchor: '1-principles-of-network-applications' },
          { id: 'nc-tcp', title: 'TCP', anchor: '3-tcp' },
          { id: 'nc-ip', title: 'IP Protocol', anchor: '1-ipv4-address-structure' },
          { id: 'nc-cidr', title: 'CIDR & Subnetting', anchor: '3-cidr--subnetting' },
        ],
      },
      os: {
        tree: {
          id: 'os', title: 'Operating Systems',
          sections: [
            { id: 'os-1', title: 'Processes', subsections: [
              { id: 'os-1.1', title: 'Process Concept', active: true, done: false },
              { id: 'os-1.2', title: 'Process Scheduling', done: false },
            ]},
            { id: 'os-2', title: 'Threads & Concurrency', subsections: [
              { id: 'os-2.1', title: 'Multithreading Models', done: false },
            ]},
            { id: 'os-3', title: 'Memory Management', subsections: [
              { id: 'os-3.1', title: 'Paging', done: false },
            ]},
            { id: 'os-4', title: 'File Systems', subsections: [
              { id: 'os-4.1', title: 'File Concepts', done: false },
            ]},
          ]
        },
        note: '# Operating Systems\n\n*Generated 2026-06-17*\n\n## Processes\n\nA process is a program in execution.\n\n> **🔑 Key Concept:** The unit of work in a modern OS.',
        concepts: [
          { id: 'os-proc', title: 'Processes', anchor: '1-processes' },
        ],
      },
    },
    rawResources: {
      networking: [
        { name: 'Computer-Networking-Ch1-6.pdf', type: 'pdf', date: '2026-06-15', size: '12.4 MB' },
        { name: 'routing-algorithms-slides.pptx', type: 'pptx', date: '2026-06-14', size: '3.1 MB' },
        { name: 'lab-wireshark-capture.pcap', type: 'pcap', date: '2026-06-16', size: '8.7 MB' },
      ],
    },
    urlResources: {
      networking: [
        { url: 'https://datatracker.ietf.org/doc/html/rfc791', title: 'RFC 791 — Internet Protocol', type: 'RFC', citedIn: ['networking'] },
        { url: 'https://datatracker.ietf.org/doc/html/rfc4632', title: 'RFC 4632 — CIDR Address Strategy', type: 'RFC', citedIn: ['networking'] },
        { url: 'https://datatracker.ietf.org/doc/html/rfc793', title: 'RFC 793 — TCP', type: 'RFC', citedIn: ['networking'] },
        { url: 'https://gaia.cs.umass.edu/kurose_ross/', title: 'Kurose & Ross — Computer Networking', type: 'Textbook', citedIn: ['networking'] },
        { url: 'https://www.cloudflare.com/learning/security/glossary/what-is-bgp/', title: 'Cloudflare — What is BGP?', type: 'Article', citedIn: ['networking'] },
      ],
    },
  };
}
