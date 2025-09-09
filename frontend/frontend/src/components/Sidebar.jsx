import { Link, useLocation } from "react-router-dom";
import { FaThLarge, FaUserFriends, FaCalendarAlt, FaEnvelope } from "react-icons/fa";

export default function Sidebar() {
  const { pathname } = useLocation();

  return (
    <div className="sidebar">
      <h2 className="logo">RS – TECH </h2>
      
      
      
      <nav>
        <Link to="/" className={pathname === "/" ? "active" : ""}>
          <FaThLarge /> Dashboard
        </Link>
        <Link to="/employee" className={pathname === "/employee" ? "active" : ""}>
          <FaUserFriends /> Employee
        </Link>
        <Link to="/calendar" className={pathname === "/calendar" ? "active" : ""}>
          <FaCalendarAlt /> Calendar
        </Link>
        <Link to="/messages" className={pathname === "/messages" ? "active" : ""}>
          <FaEnvelope /> Messages
        </Link>
      </nav>
    </div>
  );
}
