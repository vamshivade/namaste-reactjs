import { useState, useEffect } from "react";
import restaurantCardList from "./mockData";

const useRestaurantListMenu = () => {
  const [restaurantCardInfo, setRestaurantCardInfo] = useState([]);
  const [restaurantList, setRestaurantList] = useState([]);

  const getRestaurantInfo = async () => {
    const data = restaurantCardList;

    const resData = data?.groupedCard?.cardGroupMap?.REGULAR?.cards;

    const itemCategory = resData
      .map((item) => item.card.card)
      .filter(
        (item) =>
          item["@type"] ===
            "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory" ||
          "type.googleapis.com/swiggy.presentation.food.v2.NestedItemCategory",
      );

    setRestaurantCardInfo(data?.card?.card?.info);
    setRestaurantList(itemCategory);
  };

  useEffect(() => {
    getRestaurantInfo();
  }, []);

  return { restaurantCardInfo, restaurantList };
};

export default useRestaurantListMenu;
