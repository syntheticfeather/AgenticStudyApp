import { useState } from 'react';
import './SidePanel.css';

const demoResults = [
  { title: 'IP Protocol', section: 'Ch4 · Data Plane', snippet: 'IPv4 address structure, datagram format, fragmentation...' },
  { title: 'CIDR Subnetting', section: 'Ch4 · Data Plane', snippet: 'Classless Inter-Domain Routing, prefix length, subnet masks...' },
  { title: 'TCP Congestion Control', section: 'Ch3 · Transport Layer', snippet: 'AIMD, slow start, fast retransmit, TCP Reno vs Cubic...' },
  { title: 'HTTP/2 Multiplexing', section: 'Ch2 · Application Layer', snippet: 'Stream multiplexing, header compression, server push...' },
];

export default function SearchPanel() {
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? demoResults.filter(r =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.snippet.toLowerCase().includes(query.toLowerCase()))
    : demoResults;

  return (
    <div className="side-panel">
      <div className="side-panel-header">Search</div>
      <div className="side-search-bar">
        <input
          className="side-search-input"
          placeholder="Search across all notes…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoFocus
        />
      </div>
      <div className="side-panel-body">
        {filtered.map((r, i) => (
          <div key={i} className="side-search-item">
            <div className="side-search-title">{r.title}</div>
            <div className="side-search-section">{r.section}</div>
            <div className="side-search-snippet">{r.snippet}</div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="side-empty">No results found</div>
        )}
      </div>
    </div>
  );
}
