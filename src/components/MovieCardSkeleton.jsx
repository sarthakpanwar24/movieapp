import React from "react";

const MovieCardSkeleton = () => {
  return (
    <div className="movie-card-skeleton">
      <div className="skeleton-image shimmer"></div>
      <div className="mt-4">
        <div className="skeleton-title shimmer"></div>
        <div className="content">
          <div className="skeleton-text shimmer"></div>
          <div className="skeleton-text-small shimmer"></div>
        </div>
      </div>
    </div>
  );
};

export default MovieCardSkeleton;
