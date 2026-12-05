import { demoReels } from './reelClips.js';
import ReelCard from './ReelCard.jsx';

export default function ReelsPage() {
  return (
    <main className="reels-viewport" aria-label="Video reels">
      {demoReels.map((clip) => (
        <ReelCard key={clip._id} clip={clip} />
      ))}
    </main>
  );
}
