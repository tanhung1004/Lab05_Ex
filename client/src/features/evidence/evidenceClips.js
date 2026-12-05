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

export function queryEvidenceClips({ player, limit } = {}, clips = demoEvidenceClips) {
  const normalizedPlayer = typeof player === 'string' ? player.trim().toLocaleLowerCase() : '';
  const matches = normalizedPlayer
    ? clips.filter((clip) => clip.player.toLocaleLowerCase().includes(normalizedPlayer))
    : clips;

  const safeLimit = Number.isInteger(limit) ? Math.max(0, Math.min(limit, 10)) : matches.length;

  return matches.slice(0, safeLimit).map(({ _id, title, player: clipPlayer, description }) => ({
    _id,
    title,
    player: clipPlayer,
    description,
  }));
}
