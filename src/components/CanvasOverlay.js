import React from 'react';

const CanvasOverlay = ({ canvasRef }) => {
  return (
    <canvas
      ref={canvasRef}
      width="720"
      height="560"
      style={{ position: 'absolute', top: 0, left: 0 }}
    />
  );
};

export default CanvasOverlay;
