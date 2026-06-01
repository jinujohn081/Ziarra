import React from "react";
import { useDispatch } from "react-redux";
import {
  FaBoxOpen,
  FaClipboardList,
  FaSignOutAlt,
  FaStore,
  FaUser,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
import { clearCart } from "../../redux/slices/cartSlice";

const AdminSideBar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogOut = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/");
  };
  return (
    <div className="p-6 ">
      <div className="mb-6">
        <Link to="/" className="text-2xl font-medium">
          Ziarra
        </Link>
      </div>
      <h2 className="text-xl font-medium mb-6 text-center">Admin dashboard</h2>
      <nav className="flex flex-col space-y-2">
        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            isActive
              ? "bg-gary-700 text-white py-3 px-4 rounded flex items-center space-x-2"
              : "text-gary-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center  space-x-2"
          }
        >
          <FaUser />
          <span>Users</span>
        </NavLink>
        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            isActive
              ? "bg-gary-700 text-white py-3 px-4 rounded flex items-center space-x-2"
              : "text-gary-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center  space-x-2"
          }
        >
          <FaBoxOpen />
          <span>Products</span>
        </NavLink>
        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            isActive
              ? "bg-gary-700 text-white py-3 px-4 rounded flex items-center space-x-2"
              : "text-gary-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center  space-x-2"
          }
        >
          <FaClipboardList />
          <span>Orders</span>
        </NavLink>
        <NavLink
          to="/admin/shop"
          className={({ isActive }) =>
            isActive
              ? "bg-gary-700 text-white py-3 px-4 rounded flex items-center space-x-2"
              : "text-gary-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center  space-x-2"
          }
        >
          <FaStore />
          <span>Shop</span>
        </NavLink>
      </nav>
      <div className="mt-6 ">
        <button
          onClick={handleLogOut}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded flex items-center justify-center space-x-2"
        >
          <FaSignOutAlt />
          <span>LogOut</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSideBar;
