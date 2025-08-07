import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import Header from "./components/Header";
import VideoFeed from "./components/VideoFeed";
import CanvasOverlay from "./components/CanvasOverlay";
import './App.css';

const App = () => {
  const videoRef = useRef();
  const canvasRef = useRef();
  const [modelsLoaded, setModelsLoaded] = useState(false);

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = process.env.PUBLIC_URL + "/models";
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(
          `${MODEL_URL}/tiny_face_detector`
        ),
        faceapi.nets.faceExpressionNet.loadFromUri(
          `${MODEL_URL}/face_expression`
        ),
      ]);
      setModelsLoaded(true);
    };
    loadModels();
  }, []);

  useEffect(() => {
    let interval;

    if (modelsLoaded) {
      interval = setInterval(async () => {
        if (videoRef.current && canvasRef.current) {
          const detections = await faceapi
            .detectAllFaces(
              videoRef.current,
              new faceapi.TinyFaceDetectorOptions()
            )
            .withFaceExpressions();

          const canvas = canvasRef.current;
          const displaySize = {
            width: videoRef.current.videoWidth,
            height: videoRef.current.videoHeight,
          };

          faceapi.matchDimensions(canvas, displaySize);
          const resized = faceapi.resizeResults(detections, displaySize);

          const ctx = canvas.getContext("2d");
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          faceapi.draw.drawDetections(canvas, resized);
          faceapi.draw.drawFaceExpressions(canvas, resized);
        }
      }, 100);
    }

    return () => clearInterval(interval);
  }, [modelsLoaded]);



return (
  <div className="app-container">
    {/* <Header /> */}

    <div className="video-wrapper">
      <h2 className="video-title">
        Real-Time Face & Expression Detection
      </h2>

      <div className="video-box">
        <VideoFeed videoRef={videoRef} />
        <CanvasOverlay canvasRef={canvasRef} />
      </div>
    </div>
  </div>
);

};

export default App;
