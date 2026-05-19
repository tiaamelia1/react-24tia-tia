import { MdDashboard, MdReorder } from "react-icons/md";
import { FaUserLarge, FaChartSimple } from "react-icons/fa6"; // Tambah icon Analytic sesuai gambar
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const menuClass = ({ isActive }) =>
    `flex cursor-pointer items-center rounded-xl p-4 space-x-4 transition-all
        ${
          isActive
            ? "text-hijau bg-green-50 font-bold"
            : "text-gray-400 hover:text-hijau hover:bg-green-50"
        }`;

  return (
    <div
      id="sidebar"
      className="flex min-h-screen w-72 flex-col bg-white p-6 shadow-sm border-r border-gray-100"
    >
      {/* Logo */}
      <div id="sidebar-logo" className="flex flex-col mb-10 px-2">
        <span className="font-poppins text-4xl font-bold text-gray-900">
          Sedap<b className="text-hijau">.</b>
        </span>
        <span className="text-xs font-medium text-gray-400">
          Modern Admin Dashboard
        </span>
      </div>

      {/* List Menu */}
      <nav id="sidebar-menu" className="flex-1">
        <ul className="space-y-2">
          <li>
            <NavLink to="/Dashboard" className={menuClass}>
              <MdDashboard className="text-2xl" />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/Orders" className={menuClass}>
              <MdReorder className="text-2xl" />
              <span>Order</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/Customers" className={menuClass}>
              <FaUserLarge className="text-xl" />
              <span>Customer</span>
            </NavLink>
          </li>

          <li>
            <nav className="flex-1 space-y-2 mt-4">
              <div className="pt-4 border-t border-gray-100">
                <NavLink to="/error-400" className={menuClass}>
                  <span>Error 400</span>
                </NavLink>
                <NavLink to="/error-401" className={menuClass}>
                  <span>Error 401</span>
                </NavLink>
                <NavLink to="/error-403" className={menuClass}>
                  <span>Error 403</span>
                </NavLink>
              </div>
            </nav>
          </li>
        </ul>
      </nav>

      {/* Footer */}
      <div id="sidebar-footer" className="mt-auto">
        <div className="bg-hijau p-4 rounded-2xl shadow-lg shadow-green-100 mb-6 relative overflow-hidden">
          <div className="relative z-10 pr-12">
            <p className="text-white text-xs leading-relaxed">
              Please organize your menus through button below!
            </p>
            <button className="w-full py-2 mt-3 bg-white text-gray-700 text-xs font-bold rounded-lg shadow-sm">
              +Add Menus
            </button>
          </div>
          <img
            src="https://static.vecteezy.com/system/resources/previews/019/896/012/non_2x/female-user-avatar-icon-in-flat-design-style-person-signs-illustration-png.png"
            className="w-16 absolute -right-2 -bottom-2 opacity-80"
          />
        </div>
        <div className="px-2">
          <p className="text-sm font-bold text-gray-700">Sedap Restaurant</p>
          <p className="text-xs text-gray-400">© 2025 All Rights Reserved</p>
        </div>
      </div>
    </div>
  );
}
