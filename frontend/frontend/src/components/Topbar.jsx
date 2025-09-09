import { FaBell, FaCog } from "react-icons/fa";

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="right-icons">
        <FaCog className="icon" />
        <FaBell className="icon" />
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="profile"
        />
      </div>
    </div>
  );
}
