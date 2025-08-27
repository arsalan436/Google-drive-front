import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-56 bg-white shadow-lg p-4 space-y-4">
      <nav className="space-y-2">
        <Link to="/" className="block p-2 rounded hover:bg-gray-100">My Drive</Link>
        <Link to="/shared" className="block p-2 rounded hover:bg-gray-100">Shared with me</Link>
        <Link to="/recent" className="block p-2 rounded hover:bg-gray-100">Recent</Link>
        <Link to="/starred" className="block p-2 rounded hover:bg-gray-100">Starred</Link>
        <Link to="/trash" className="block p-2 rounded hover:bg-gray-100">Trash</Link>
      </nav>
    </div>
  );
}

export default Sidebar;
