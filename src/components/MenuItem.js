import { RESTAURANT_CLOUDINARY_IMG } from "../utils/constants";

const MenuItem = ({ menuItem }) => {
  const menuInfo = menuItem?.card?.info;

  return (
    <div className="flex mb-4 shadow-lg border-yellow-400 p-4">
      <div className="w-9/12 flex flex-col gap-2">
        <h2 className="text-xl font-bold">{menuInfo?.name}</h2>
        <p className="text-xl font-normal">
          ₹ {menuInfo?.defaultPrice / 100 || menuInfo?.price / 100}
        </p>
        {menuInfo?.ratings?.aggregatedRating?.rating && (
          <p className="text-xl font-normal">
            ⭐{menuInfo?.ratings?.aggregatedRating?.rating} (
            {menuInfo?.ratings?.aggregatedRating?.ratingCount})
          </p>
        )}

        <p className="text-xl font-normal">{menuInfo?.description}</p>
      </div>
      <div className="w-3/12 flex items-center justify-end">
        <img
          className="w-32 h-32 object-cover rounded-lg"
          alt="restaurant-img"
          src={RESTAURANT_CLOUDINARY_IMG + menuInfo?.imageId}
        />
      </div>
    </div>
  );
};

export default MenuItem;
