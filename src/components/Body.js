import { useState } from "react";
import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import ShimmerUI from "./ShimmerUI";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

import useRestaurantList from "../utils/useResturantList";

const Body = () => {
  const {
    listRestaurants,
    filteredListRes,
    setFilteredRes,
    getRestaurantInfo,
  } = useRestaurantList();

  const RestaurantWithPromoted = withPromotedLabel(RestaurantCard);

  const onlineStatus = useOnlineStatus();

  const [selectedRating, setSeletedRating] = useState("");
  const [searchFilter, setSearchFilter] = useState("");

  const handleTopRated = () => {
    const filteredTopRated = listRestaurants.filter(
      (res) => res.info.avgRating > selectedRating,
    );
    setFilteredRes(filteredTopRated);
  };

  function handleSearchFilter() {
    const filteredSearch = listRestaurants.filter((res) =>
      res.info.name.toLowerCase().includes(searchFilter.toLowerCase()),
    );
    setFilteredRes(filteredSearch);
  }

  const handleReset = () => {
    setSeletedRating("");
    setSearchFilter("");
    getRestaurantInfo();
  };

  if (!onlineStatus) {
    return <h1>Your Are in Offline, Please Make Your Internet Connection!!</h1>;
  }

  return (
    <div className="body-container">
      <div className="filter-container">
        <div>
          <input
            className="dropdown-select"
            style={{ background: "transparent", color: "brown" }}
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearchFilter();
              }
            }}
          />
          <button style={{ marginLeft: "6px" }} onClick={handleSearchFilter}>
            Search
          </button>
        </div>
        <select
          className="dropdown-select"
          value={selectedRating}
          onChange={(e) => setSeletedRating(e.target.value)}
        >
          <option value={1}>1+ Rating</option>
          <option value={2}>2+ Rating</option>
          <option value={3}>3+ Rating</option>
          <option value={4.1}>4+ Rating</option>
        </select>
        <button onClick={handleTopRated}>Top Rated</button>
        <button style={{ marginLeft: "6px" }} onClick={handleReset}>
          Reset
        </button>
      </div>
      {listRestaurants?.length === 0 ? (
        <ShimmerUI />
      ) : filteredListRes.length === 0 ? (
        <div className="not-found">
          <h2>No restaurants found 🍽️</h2>
          <p>Try a different restaurant name.</p>
        </div>
      ) : (
        <div className="res-container">
          {filteredListRes.map((item) => (
            <Link
              to={`/restaurantCardList/${item.info.id}`}
              key={item.info.id}
              className="restaurant-link"
            >
              {item.info.avgRating > 4.3 ? (
                <RestaurantWithPromoted resData={item.info} />
              ) : (
                <RestaurantCard resData={item.info} />
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Body;
