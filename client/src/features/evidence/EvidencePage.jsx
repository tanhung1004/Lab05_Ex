import { useState } from 'react';
import { demoEvidenceClips } from './evidenceClips.js';
import EvidenceGrid from './EvidenceGrid.jsx';

export default function EvidencePage() {
  const [clips] = useState(demoEvidenceClips);
  const [page, setPage] = useState(1);

  return (
    <main className="evidence-page">
      <header className="evidence-heading">
        <p className="eyebrow">EXERCISE 0.2 · PAGINATION</p>
        <h1>Evidence clips</h1>
        <p className="intro">
          Danh sách mẫu để hoàn thiện phân trang; dữ liệu thật sẽ được nối ở bài API.
        </p>
      </header>
      <EvidenceGrid clips={clips} page={page} onPageChange={setPage} />
    </main>
  );
}
