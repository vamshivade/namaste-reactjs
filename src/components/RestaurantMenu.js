import { useState } from "react";
import MenuItem from "./MenuItem";

const RestaurantMenu = ({ resMenu, showMenu, setShowMenu }) => {
  const handleShow = () => {
    setShowMenu();
  };
  return (
    <div className="mt-5 border-b-2 border-orange-300 px-6 p-2">
      <div
        className="flex justify-between mb-2 cursor-pointer"
        onClick={handleShow}
      >
        <h1 className="text-2xl font-bold">
          {resMenu?.title}{" "}
          {resMenu?.itemCards ? `(${resMenu?.itemCards?.length})` : ""}
        </h1>
        <span>🔽</span>
      </div>
      {showMenu && (
        <>
          {resMenu?.itemCards?.map((item, index) => (
            <MenuItem key={index} menuItem={item} />
          ))}
        </>
      )}
    </div>
  );
};

export default RestaurantMenu;
