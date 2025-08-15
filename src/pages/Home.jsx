import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { updateVideos } from "../redux/videosSlice.js";
import VideoCard from "../components/VideoCard.jsx";
import { youtubeAllvideos } from "../api/mock.js";
import "./home.css";

export default function Home() {
  const dispatch = useDispatch();
  const storedVideos = useSelector((state) => state.youtubeSlice.videosList);

  const {
    data: fetchedVideos,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["fetchYoutubeVideos"],
    queryFn: youtubeAllvideos,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    const refreshInterval = setInterval(() => {
      refetch();
    }, 60000);

    if (fetchedVideos?.data) {
      dispatch(updateVideos(fetchedVideos.data));
    }

    return () => clearInterval(refreshInterval);
  }, [fetchedVideos, dispatch, refetch]);

  if (isLoading) {
    return (
      <div className="center-screen">
        <p className="loading-text">Loading videos...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="center-screen">
        <p className="error-text">
          Something went wrong: {error?.message || "Unexpected error"}
        </p>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="video-grid">
        {storedVideos.map((video) => (
          <div key={video._id} className="video-card">
            <VideoCard data={video} />
          </div>
        ))}
      </div>
    </div>
  );
}
