import { useState } from 'react';
import { queryEvidenceClips } from './evidenceClips.js';
import EvidenceGrid from './EvidenceGrid.jsx';
import { useEvidenceMcp } from '../../hooks/useEvidenceMcp.js';

export default function EvidencePage() {
  const [clips] = useState(() => queryEvidenceClips());
  const [page, setPage] = useState(1);
  const toolStatus = useEvidenceMcp();

  return (
    <main className="evidence-page">
      <header className="evidence-heading">
        <p className="eyebrow">EXERCISE 0.2 · PAGINATION</p>
        <h1>Evidence clips</h1>
        <p className="intro">
          Danh sách mẫu để hoàn thiện phân trang; dữ liệu thật sẽ được nối ở bài API.
        </p>
        <p className="agent-tool-status" role="status">
          {toolStatus === 'ready'
            ? 'Công cụ tìm clip đã sẵn sàng cho browser agent.'
            : toolStatus === 'checking'
              ? 'Đang kiểm tra hỗ trợ công cụ browser agent…'
              : 'Browser không hỗ trợ công cụ agent; trang evidence vẫn hoạt động bình thường.'}
        </p>
      </header>
      <EvidenceGrid clips={clips} page={page} onPageChange={setPage} />
    </main>
  );
}
