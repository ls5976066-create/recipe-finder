function getYoutubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/)([\w-]{11})/);
  return match ? match[1] : null;
}

export default function VideoPlayer({ url, title }) {
  const videoId = getYoutubeId(url);
  if (!videoId) return null;

  return (
    <div className="rounded-3xl overflow-hidden shadow-plate">
      <div className="relative aspect-video w-full bg-char-950">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={`Cooking video: ${title}`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
