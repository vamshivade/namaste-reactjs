const ShimmerUI = () => {
  return (
    <div className="res-container">
      {Array(10)
        .fill("")
        .map((_, index) => (
          <div className="shimmer-card" key={index}>
            <div className="shimmer-img shimmer"></div>

            <div className="shimmer-content">
              <div className="shimmer-title shimmer"></div>
              <div className="shimmer-line shimmer"></div>
              <div className="shimmer-line short shimmer"></div>
              <div className="shimmer-line tiny shimmer"></div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default ShimmerUI;
