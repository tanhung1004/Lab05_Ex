import { useEffect, useRef, useState } from 'react';

export default function ReelCard({ clip }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [endorsements, setEndorsements] = useState(
    Number.isFinite(clip.endorsements) ? clip.endorsements : 0,
  );
  const [isEndorsing, setIsEndorsing] = useState(false);
  const [endorseError, setEndorseError] = useState('');

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;

    if (!card || !video) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.75 },
    );

    observer.observe(card);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  async function handleEndorse() {
    setIsEndorsing(true);
    setEndorseError('');

    try {
      const response = await fetch(`/api/v2/reels/${clip._id}/endorse`, {
        method: 'PATCH',
      });
      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload.error ?? `Request failed (${response.status}).`);
      }

      if (!Number.isFinite(payload.endorsements)) {
        throw new Error('The server returned an invalid endorsement count.');
      }

      setEndorsements(payload.endorsements);
    } catch (error) {
      setEndorseError(error.message || 'Không gửi được lượt ủng hộ.');
    } finally {
      setIsEndorsing(false);
    }
  }

  return (
    <article className="reel-slide" ref={cardRef}>
      <video
        ref={videoRef}
        className="reel-video"
        src={clip.videoUrl}
        muted={muted}
        playsInline
        loop
        preload="metadata"
        aria-label={`Video minh họa của ${clip.player}`}
      />
      <div className="reel-scrim" aria-hidden="true" />
      <div className="reel-content">
        <p className="reel-player">{clip.player}</p>
        <h2>{clip.caption}</h2>
        <div className="reel-marquee" aria-label="UIT · S3T · Lab 05 Reels">
          <div className="reel-marquee__track" aria-hidden="true">
            <span>UIT · S3T · LAB 05 · EVIDENCE REELS · </span>
            <span>UIT · S3T · LAB 05 · EVIDENCE REELS · </span>
          </div>
        </div>
      </div>
      <div className="reel-controls">
        <button
          className="reel-control"
          type="button"
          onClick={handleEndorse}
          disabled={isEndorsing}
          aria-busy={isEndorsing}
          aria-label={`Ủng hộ, hiện có ${endorsements} lượt`}
        >
          {isEndorsing ? 'Đang gửi…' : `Ủng hộ · ${endorsements}`}
        </button>
        <button
          className="reel-control"
          type="button"
          aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          aria-pressed={!muted}
          onClick={() => setMuted((currentMuted) => !currentMuted)}
        >
          {muted ? 'Bật tiếng' : 'Tắt tiếng'}
        </button>
        {endorseError && (
          <p className="reel-error" role="alert">
            {endorseError}
          </p>
        )}
      </div>
    </article>
  );
}
