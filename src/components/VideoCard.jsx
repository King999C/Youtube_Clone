import React from 'react';
import './VideoCard.css'; // Create this file if you want separate CSS

export default function VideoCard({ data }) {
  return (
    <div className="video-card">
      <div className="video-thumbnail-container">
        <img
          className="video-thumbnail"
          src={data.thumbnail}
          alt={data.title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x169';
          }}
        />
        {data.duration && (
          <span className="duration-badge">{data.duration}</span>
        )}
      </div>
      
      <div className="video-info">
        <div className="channel-icon-container">
          <img
            className="channel-icon"
            src={data.channelIcon}
            alt={data.channel}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/36x36';
            }}
          />
          <div className="video-text-content">
            <h3 className="video-title">{data.title}</h3>
            <p className="channel-name">{data.channel}</p>
            <div className="video-metadata">
              <span>{data.views}</span>
              <span>•</span>
              <span>{data.timestamp}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}