import { useState } from "react";
import { Menu, Plus, X, Home, LogOut } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const activeClass = "text-blue-500 font-bold";
  const inactiveClass = "text-gray-600 hover:text-blue-600";

  const { user, logout } = useAuth();

  return (
    <nav className="fixed w-full bg-white shadow-md px-4 md:px-8 py-2 flex items-center justify-between z-30">
      {/* Logo / Home */}
      <Link to="/dashboard" className="flex items-center space-x-2">
        <h1 className="text-2xl font-bold text-gray-800">
          Task<span className="text-blue-600 italic">Pro</span>
        </h1>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-6">
        {/* Dashboard Icon */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) => `${isActive ? activeClass : inactiveClass}`}
        >
          <Home className="w-6 h-6" />
        </NavLink>

        {/* Create Task Icon */}
        <NavLink
          to="/create"
          className={({ isActive }) => `${isActive ? activeClass : inactiveClass}`}
        >
          <Plus className="w-6 h-6" />
        </NavLink>

        {/* Logout Icon */}
        <button onClick={logout} className="text-red-500 hover:text-red-600">
          <LogOut className="w-6 h-6" />
        </button>

        {/* User Avatar */}
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center text-blue-700 font-bold text-sm">
            {user.fullName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <span className="text-xs mt-1">{user.fullName}</span>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 flex flex-col p-4 space-y-4 transition-transform duration-300 ease-in-out
          ${isOpen ? "transform translate-x-0" : "transform translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b pb-4">
          <span className="font-semibold text-lg">Welcome back!</span>
          <button onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        {/* User Info */}
        <div className="flex items-center space-x-3 py-2">
          <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center text-green-700 font-bold text-lg">
            {user.fullName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="flex flex-col">
            <span className="font-medium">{user.fullName}</span>
            <span className="text-sm font-medium">{user.email}</span>
          </div>
        </div>

        {/* Menu Links */}
        <div className="flex flex-col space-y-3">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `${isActive ? activeClass : inactiveClass} py-2 flex items-center gap-2`}
          >
            <Home size={18} /> Dashboard
          </NavLink>

          <NavLink
            to="/create"
            className={({ isActive }) => `${isActive ? activeClass : inactiveClass} py-2 flex items-center gap-2`}
          >
            <Plus size={18} /> Create Task
          </NavLink>
        </div>

        {/* Logout */}
        <div className="pt-2">
          <button
            onClick={logout}
            className="w-full bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 flex items-center justify-center gap-2"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
