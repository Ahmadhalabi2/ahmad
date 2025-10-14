import React from 'react';
import './style.css';

interface LoaderProps {
  message?: string;
  fullscreen?: boolean;
}

const Loader: React.FC<LoaderProps> = ({ message = "Loading...", fullscreen = false }) => {
  return (
    <div className={`loader-container ${fullscreen ? "fullscreen" : ""}`}>
      <div className="loader-spinner"></div>
      <p className="loader-message">{message}</p>
    </div>
  );
};

export default Loader;
