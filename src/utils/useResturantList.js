import { useEffect, useState } from "react";
import { RESTAURANT_LIST_API } from "../utils/constants";

const useRestaurantList = () => {
  const [listRestaurants, setListRestaurants] = useState([]);
  const [filteredListRes, setFilteredRes] = useState([]);

  const getRestaurantInfo = async () => {
    const data = await fetch(RESTAURANT_LIST_API);
    const jsonData = await data.json();

    const responseData = jsonData?.data?.cards?.find(
      (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants,
    );

    const restaurants =
      responseData?.card?.card?.gridElements?.infoWithStyle?.restaurants;

    setListRestaurants(restaurants);
    setFilteredRes(restaurants);
  };

  useEffect(() => {
    getRestaurantInfo();
  }, []);

  return {
    listRestaurants,
    filteredListRes,
    setFilteredRes,
    getRestaurantInfo,
  };
};

export default useRestaurantList;
