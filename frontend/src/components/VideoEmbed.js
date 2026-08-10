import React from 'react';

/**
 * Reusable YouTube embed
 * @param {string} videoId - YouTube video ID
 * @param {string} title - Accessible title
 * @param {string} caption - Optional caption under the video
 */
function VideoEmbed({ videoId, title = 'YouTube video', caption }) {
  return (
    <div className="w-full">
      <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video bg-gray-200">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      {caption && (
        <p className="text-center text-sm text-gray-400 mt-3">{caption}</p>
      )}
    </div>
  );
}

export default VideoEmbed;