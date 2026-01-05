import { useState, useEffect } from 'react';

const VideoEmbed = ({ url, thumbnail, title = "Video", aspectRatio = "16/9" }) => {
  const [embedUrl, setEmbedUrl] = useState(null);
  const [showEmbed, setShowEmbed] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Parse the video URL to generate the appropriate embed URL
    if (url) {
      try {
        let parsedEmbedUrl = null;
        
        if (url.includes('youtube.com') || url.includes('youtu.be')) {
          // YouTube URL parsing
          const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
          const match = url.match(regExp);
          const videoId = (match && match[2].length === 11) ? match[2] : null;
          if (videoId) {
            parsedEmbedUrl = `https://www.youtube.com/embed/${videoId}`;
          }
        } else if (url.includes('tiktok.com')) {
          // For TikTok, we'll show a link to the original video since embedding is restricted
          parsedEmbedUrl = null; // TikTok doesn't allow direct embedding
        } else if (url.includes('instagram.com')) {
          // For Instagram, we'll show a link to the original video since embedding is restricted
          parsedEmbedUrl = null; // Instagram doesn't allow direct embedding
        } else if (url.includes('vimeo.com')) {
          // Vimeo URL parsing
          const regExp = /vimeo\.com\/(?:video\/)?(\d+)/i;
          const match = url.match(regExp);
          const videoId = match ? match[1] : null;
          if (videoId) {
            parsedEmbedUrl = `https://player.vimeo.com/video/${videoId}`;
          }
        } else if (url.includes('facebook.com')) {
          // Facebook video embed
          parsedEmbedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=0&width=560`;
        }

        if (parsedEmbedUrl) {
          setEmbedUrl(parsedEmbedUrl);
        } else {
          setError('Unsupported video platform or invalid URL');
        }
      } catch (err) {
        setError('Error processing video URL');
        console.error('Error parsing video URL:', err);
      }
    }
  }, [url]);

  const handlePlay = () => {
    if (embedUrl) {
      setShowEmbed(true);
    }
  };

  if (error && !showEmbed) {
    return (
      <div className="relative" style={{ aspectRatio }}>
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
          <div className="text-center p-4">
            <div className="material-symbols-outlined text-4xl text-gray-400 mb-2">error</div>
            <p className="text-gray-500 dark:text-gray-400">{error}</p>
            {thumbnail && (
              <button 
                className="mt-4 text-primary hover:underline"
                onClick={() => setShowEmbed(true)}
              >
                Show Thumbnail
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!showEmbed) {
    return (
      <div className="relative group cursor-pointer" style={{ aspectRatio }}>
        {thumbnail ? (
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 cursor-pointer"
            style={{ backgroundImage: `url('${thumbnail}')` }}
            onClick={handlePlay}
          ></div>
        ) : (
          <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 flex items-center justify-center" onClick={handlePlay}>
            <div className="text-center">
              <div className="material-symbols-outlined text-4xl text-gray-400 mb-2">smart_display</div>
              <p className="text-gray-500 dark:text-gray-400">Click to load video</p>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-center">
          <button 
            className="flex items-center justify-center rounded-full size-16 bg-primary/90 text-background-dark backdrop-blur-sm hover:scale-105 transition-transform shadow-[0_0_20px_rgba(13,204,242,0.4)]"
            onClick={handlePlay}
          >
            <span className="material-symbols-outlined fill-1" style={{fontSize: '32px', fontVariationSettings: "'FILL' 1"}}>play_arrow</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative" style={{ aspectRatio }}>
      {embedUrl ? (
        <iframe
          src={embedUrl}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full rounded-lg"
        ></iframe>
      ) : (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
          <div className="text-center p-4">
            <div className="material-symbols-outlined text-4xl text-gray-400 mb-2">error</div>
            <p className="text-gray-500 dark:text-gray-400">Unable to embed this video</p>
            {thumbnail && (
              <img 
                src={thumbnail} 
                alt={title} 
                className="mt-4 max-w-full h-auto rounded-lg"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoEmbed;