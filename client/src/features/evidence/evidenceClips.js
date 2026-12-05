// Placeholder records for exercising the grid before the clips API is added.
export const demoEvidenceClips = Array.from({ length: 11 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');

  return {
    _id: `demo-clip-${number}`,
    title: `Clip minh họa ${number}`,
    player: index % 2 === 0 ? 'Player A' : 'Player B',
    description: 'Dữ liệu mẫu để xem phân trang và bố cục thẻ.',
  };
});
