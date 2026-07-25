import { RESTAURANT_CLOUDINARY_IMG } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
  const {
    name,
    costForTwo,
    cloudinaryImageId,
    avgRating,
    cuisines,
    locality,
    sla,
  } = resData;

  return (
    <div className="resCard-container">
      <img
        src={RESTAURANT_CLOUDINARY_IMG + cloudinaryImageId}
        alt="Restaurant"
        className="res-image"
      />

      <div className="res-info">
        <h3>{name}</h3>
        <h4>{costForTwo}</h4>
        <p>{cuisines.join(", ")}</p>
        <p>
          ⭐ {avgRating} • {sla.deliveryTime} mins
        </p>
        <p>{locality}</p>
      </div>
    </div>
  );
};

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="promoted-card">
        <p className="promoted-label">Promoted</p>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
