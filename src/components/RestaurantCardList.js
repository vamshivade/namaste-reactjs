import { useState } from "react";
import { useParams } from "react-router-dom";
import useRestaurantListMenu from "../utils/useRestaurantListMenu";
import { RESTAURANT_CLOUDINARY_IMG } from "../utils/constants";
import RestaurantMenu from "./RestaurantMenu";

const RestaurantCardList = () => {
  const { id } = useParams();
  const [expandMenu, setExpandMenu] = useState(false);

  const { restaurantCardInfo, restaurantList } = useRestaurantListMenu(id);

  // console.log(restaurantList);

  return (
    <div className="w-7/12 mx-auto">
      <div className="bg-amber-100 shadow-xl p-4 px-6 rounded-md flex">
        <div className="w-9/12 flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-2">
            {restaurantCardInfo?.name}
          </h1>
          <p className="text-lg font-[500]">
            ⭐{restaurantCardInfo?.avgRating} .{" "}
            {restaurantCardInfo?.costForTwoMessage}
          </p>
          <p className="text-lg font-[500]">{restaurantCardInfo?.locality}</p>
          <p className="text-lg font-[500]">
            Delivery in: {restaurantCardInfo?.sla?.slaString}
          </p>
        </div>
        <div className="w-3/12 flex items-center justify-end">
          <img
            className="w-32 h-32 object-cover rounded-lg"
            alt="restaurant-img"
            src={
              RESTAURANT_CLOUDINARY_IMG + restaurantCardInfo?.cloudinaryImageId
            }
          />
        </div>
      </div>

      {restaurantList.map((item) => (
        <RestaurantMenu
          key={item?.categoryId}
          resMenu={item}
          showMenu={expandMenu === item?.categoryId}
          setShowMenu={() => setExpandMenu(item?.categoryId)}
        />
      ))}
    </div>
  );
};

export default RestaurantCardList;
