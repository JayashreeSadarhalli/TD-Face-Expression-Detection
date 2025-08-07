import React, { useEffect } from 'react';

const VideoFeed = ({ videoRef }) => {
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error('Error accessing webcam: ', err);
      }
    };

    startCamera();
  }, [videoRef]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      width="720"
      height="560"
      style={{ position: 'absolute', top: 0, left: 0 }}
    />
  );
};

export default VideoFeed;
