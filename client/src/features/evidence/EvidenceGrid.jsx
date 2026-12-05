import EvidenceCard from './EvidenceCard.jsx';

export default function EvidenceGrid({ clips, page, pageSize = 6, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(clips.length / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const startIdx = (currentPage - 1) * pageSize;
  const visibleItems = clips.slice(startIdx, startIdx + pageSize);

  return (
    <section className="evidence-results" aria-label="Danh sách evidence">
      {visibleItems.length > 0 ? (
        <div className="evidence-grid">
          {visibleItems.map((clip) => (
            <EvidenceCard key={clip._id} clip={clip} />
          ))}
        </div>
      ) : (
        <p className="evidence-empty">Chưa có clip để hiển thị.</p>
      )}

      <nav className="pagination" aria-label="Chọn trang evidence">
        <button
          className="page-button"
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Trang trước"
        >
          Trước
        </button>
        <span className="page-status" aria-live="polite">
          Trang {currentPage} / {totalPages}
        </span>
        <button
          className="page-button"
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Trang tiếp theo"
        >
          Tiếp
        </button>
      </nav>
    </section>
  );
}
