import { useParams } from "react-router-dom";
import useRestaurantListMenu from "../utils/useRestaurantListMenu";

const RestaurantCardList = () => {
  const { id } = useParams();

  const { restaurantCardInfo, restaurantList } = useRestaurantListMenu(id);

  return (
    <div>
      <h1>Restaurant Card List</h1>
      <div>
        <ul>
          {restaurantList[0]?.itemCards?.map((res) => (
            <li key={res.card.info.id}>
              {res.card.info.name} - {"Rs."}
              {res.card.info.defaultPrice || res.card.info.price}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RestaurantCardList;
