import { useState } from "react";
import { LOGO_IMG } from "../utils/constants";
import { Link, NavLink } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {
  const onlineStatus = useOnlineStatus();
  const [btnText, setBtnText] = useState("Login");

  const [showMenu, setShowMenu] = useState(false);
  const handleMenuClick = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div className="header-container">
      <div className="logo-container">
        <NavLink to={"/"}>
          <img className="logo" src={LOGO_IMG} alt="Logo" />
        </NavLink>
      </div>
      <div className="hamburger" onClick={handleMenuClick}>
        ☰
      </div>

      <nav className={showMenu ? "nav-item active" : "nav-item"}>
        <ul>
          <li>
            <NavLink to={"/pagination"}>Pagination</NavLink>
          </li>
          <li>Online Status: {onlineStatus ? "✅" : "🔴"}</li>
          <li onClick={() => setShowMenu(false)}>
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li onClick={() => setShowMenu(false)}>
            <NavLink to={"/about"}>About</NavLink>
          </li>
          <li onClick={() => setShowMenu(false)}>
            {" "}
            <NavLink to={"/contact"}>Contact</NavLink>
          </li>
          <li onClick={() => setShowMenu(false)}>
            <NavLink to={"/cart"}>Cart 🛒</NavLink>
          </li>
          <li
            onClick={() => {
              console.log("Logout");
              setBtnText((prev) => (prev === "Login" ? "Logout" : "Login"));
            }}
          >
            {btnText}
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
