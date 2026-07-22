import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import ShimmerUI from "./ShimmerUI";

import { RESTAURANT_LIST_API } from "../utils/constants";

const Body = () => {
  const [listRestaurants, setListRestaurants] = useState([]);
  const [selectedRating, setSeletedRating] = useState("");
  const [searchFilter, setSearchFilter] = useState("");

  const [filteredListRes, setFilteredListRes] = useState([]);

  const getResturantList = async () => {
    const data = await fetch(RESTAURANT_LIST_API);
    const jsonData = await data.json();
    const restaurantData = jsonData?.data?.cards?.find(
      (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants,
    );

    // console.log(
    //   jsonData?.data?.cards?.find(
    //     (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants,
    //   ),
    // );

    const reqData =
      restaurantData?.card?.card?.gridElements?.infoWithStyle?.restaurants;

    setListRestaurants(reqData);
    setFilteredListRes(reqData);
  };

  const handleTopRated = () => {
    const filteredTopRated = listRestaurants.filter(
      (res) => res.info.avgRating > selectedRating,
    );
    setFilteredListRes(filteredTopRated);
  };

  function handleSearchFilter() {
    const filteredSearch = listRestaurants.filter((res) =>
      res.info.name.toLowerCase().includes(searchFilter.toLowerCase()),
    );
    setFilteredListRes(filteredSearch);
  }

  useEffect(() => {
    getResturantList();
  }, []);

  return (
    <div className="body-container">
      <div className="filter-container">
        <div>
          <input
            className="dropdown-select"
            style={{ background: "transparent", color: "brown" }}
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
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
          <option value={4}>4+ Rating</option>
        </select>
        <button onClick={handleTopRated}>Top Rated</button>
        <button
          style={{ marginLeft: "6px" }}
          onClick={() => {
            getResturantList();
          }}
        >
          Reset
        </button>
      </div>
      {listRestaurants?.length === 0 ? (
        <ShimmerUI />
      ) : (
        <div className="res-container">
          {filteredListRes.map((item) => (
            <RestaurantCard key={item.info.id} resData={item.info} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Body;
