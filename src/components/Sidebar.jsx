// Sidebar.js
import { Link } from 'react-router-dom';
import { FaUserPlus, FaUsers, FaUserCog } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-gray-800 text-white p-4 fixed">
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>
      <ul className="space-y-4">
        <li>
          <Link to="/add-staff" className="flex items-center hover:text-yellow-300">
            <FaUserPlus className="mr-2" />
            Add New Staff
          </Link>
        </li>
        <li>
          <Link to="/add-client" className="flex items-center hover:text-yellow-300">
            <FaUsers className="mr-2" />
            Add New Client
          </Link>
        </li>
        <li>
          <Link to="/admin-profile" className="flex items-center hover:text-yellow-300">
            <FaUserCog className="mr-2" />
            Admin Profile
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
