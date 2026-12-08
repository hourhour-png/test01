
import React, { useState } from "react";
import {
  FiGrid,
  FiShoppingCart,
  FiPackage,
  FiTag,
  FiUsers,
  FiMessageSquare,
  FiSettings,
  FiLogOut,
  FiChevronRight,
  FiMenu,
  FiX,
} from "react-icons/fi";

import logo from "../assets/ElectroShop Smart Tech Logo-2.png";
const Sidebar = () => {
  const [activeMenu, setActiveMenu] = useState("Dashboard Overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    {
      name: "Dashboard Overview",
      icon: <FiGrid />,
    },
    {
      name: "Orders Management",
      icon: <FiShoppingCart />,
    },
    {
      name: "Products & Stock",
      icon: <FiPackage />,
    },
    {
      name: "Categories",
      icon: <FiTag />,
    },
    {
      name: "Staff & Roles",
      icon: <FiUsers />,
    },
    {
      name: "Customer Feedback",
      icon: <FiMessageSquare />,
    },
  ];

  const handleMenuClick = (name) => {
    setActiveMenu(name);
    setMobileOpen(false);
  };

  return (
    <div>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-slate-900 p-3 text-white shadow-lg lg:hidden"
      >
        <FiMenu size={22} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-72
          flex-col bg-[#101827] px-5 py-6 text-white
          shadow-2xl transition-transform duration-300
          lg:static lg:z-auto lg:translate-x-0
          ${mobileOpen
            ? "translate-x-0"
            : "-translate-x-full"
          }
        `}
      >
        {/* Logo Section */}
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="ElectroShop Logo"
              className="h-12 w-12 rounded object-contain"
            />

            <div>
              <h1 className="text-xl font-bold tracking-wide">
                ElectroShop
              </h1>

              <p className="text-xs text-slate-400">
                Admin Dashboard
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Menu Heading */}
        <div className="mb-4 px-3">
          <p className="text-xs font-semibold uppercase tracking-[2px] text-slate-500">
            Main Menu
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const isActive = activeMenu === item.name;

            return (
              <button
                key={item.name}
                onClick={() => handleMenuClick(item.name)}
                className={`
                  group flex w-full items-center justify-between
                  rounded-xl px-4 py-3.5 text-sm font-medium
                  transition-all duration-200
                  ${isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }
                `}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">
                    {item.icon}
                  </span>

                  {item.name}
                </span>

                {isActive && (
                  <FiChevronRight size={18} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Menu */}
        <div className="border-t border-slate-700/70 pt-5">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[2px] text-slate-500">
            Account
          </p>

          <button
            onClick={() => handleMenuClick("Settings")}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <FiSettings size={20} />
            Settings
          </button>

          <button
            onClick={() => alert("Logout clicked")}
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
          >
            <FiLogOut size={20} />
            Logout
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 rounded-xl border border-slate-700/70 bg-slate-800/50 p-4">
          <p className="text-sm font-semibold text-white">
            ElectroShop
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Smart Technology Store
          </p>

          <p className="mt-3 text-[11px] text-slate-500">
            © 2026 All rights reserved.
          </p>
        </div>
      </aside>
    </div>

  );
};

export default Sidebar;
