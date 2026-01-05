// Video utility functions for handling different platform embeds
export const getVideoEmbedUrl = (url, platform) => {
  if (!url) return null;
  
  try {
    let videoId = null;
    
    switch (platform) {
      case 'youtube':
        // Extract video ID from various YouTube URL formats
        const youtubeMatch = url.match(/(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
        videoId = youtubeMatch ? youtubeMatch[1] : null;
        return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
        
      case 'tiktok':
        // For TikTok, we need to use their embed API
        // Extract video ID from TikTok URL
        const tiktokMatch = url.match(/tiktok\.com\/[^\/]+\/video\/(\d+)/);
        videoId = tiktokMatch ? tiktokMatch[1] : null;
        return videoId ? `https://www.tiktok.com/embed/${videoId}` : null;
        
      case 'instagram':
        // For Instagram, we need to use their embed API
        // Replace /p/ with /embed/ in the URL
        return url.replace(/\/p\/([^\/]+)\//, '/p/$1/embed/');
        
      case 'facebook':
        // For Facebook, use their video embed URL
        return url.replace('facebook.com', 'facebook.com/plugins/video.php?href=') + '&show_text=0';
        
      case 'vimeo':
        // Extract video ID from Vimeo URL
        const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
        videoId = vimeoMatch ? vimeoMatch[1] : null;
        return videoId ? `https://player.vimeo.com/video/${videoId}` : null;
        
      default:
        return url;
    }
  } catch (error) {
    console.error('Error parsing video URL:', error);
    return null;
  }
};

// Function to detect platform from URL
export const detectPlatformFromUrl = (url) => {
  if (!url) return null;
  
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    return 'youtube';
  } else if (url.includes('tiktok.com')) {
    return 'tiktok';
  } else if (url.includes('instagram.com')) {
    return 'instagram';
  } else if (url.includes('facebook.com')) {
    return 'facebook';
  } else if (url.includes('vimeo.com')) {
    return 'vimeo';
  }
  
  return 'other';
};

// Function to get platform icon
export const getPlatformIcon = (platform) => {
  switch (platform) {
    case 'youtube':
      return '▶️';
    case 'tiktok':
      return '🎵';
    case 'instagram':
      return '📷';
    case 'facebook':
      return 'f';
    case 'vimeo':
      return 'V';
    default:
      return '🔗';
  }
};

// Function to validate video URL
export const validateVideoUrl = (url, platform) => {
  if (!url) return false;
  
  switch (platform) {
    case 'youtube':
      return /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/.test(url);
    case 'tiktok':
      return /tiktok\.com\/[^\/]+\/video\/\d+/.test(url);
    case 'instagram':
      return /instagram\.com\/p\/[^\/]+/.test(url);
    case 'facebook':
      return /facebook\.com\/[^\/]+\/videos\/\d+/.test(url) || /facebook\.com\/watch\/\?v=\d+/.test(url);
    case 'vimeo':
      return /vimeo\.com\/(?:video\/)?\d+/.test(url);
    default:
      return true; // For other platforms, just check if it's a valid URL
  }
};