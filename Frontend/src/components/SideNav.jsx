import { Link } from "react-router-dom";

function SideNav() {
  return (
    <div className="sidebar">

      <h3>📒 Digital Notes</h3>

      <Link to="/dashboard">
        📊 Dashboard
      </Link>

      <Link to="/dashboard/notes">
        📝 My Notes
      </Link>

      <Link to="/change-password">
        🔒 Change Password
      </Link>

    </div>
  );
}

export default SideNav;