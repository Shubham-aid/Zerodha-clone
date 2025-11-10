import React, { useState, useEffect } from "react";

import { Link } from "react-router-dom";

// ---------------------
// Reusable Row Component
// ---------------------
const DataRow = ({ label, value, highlight }) => (
  <div className="flex justify-between items-center py-2 text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700 last:border-none">
    <p className="text-sm">{label}</p>
    <p
      className={`text-sm font-medium ${
        highlight ? "text-green-600 dark:text-green-400 font-semibold" : ""
      }`}
    >
      {value}
    </p>
  </div>
);

// ---------------------
// Equity Section
// ---------------------
const EquitySection = () => {
  const equityData = [
    { label: "Available margin", value: "₹4,043.10", highlight: true },
    { label: "Used margin", value: "₹3,757.30" },
    { label: "Available cash", value: "₹4,043.10" },
    { label: "Opening balance", value: "₹4,043.10" },
    { label: "Closing balance", value: "₹3,736.40" },
    { label: "Payin", value: "₹4,064.00" },
    { label: "SPAN", value: "₹0.00" },
    { label: "Delivery margin", value: "₹0.00" },
    { label: "Exposure", value: "₹0.00" },
    { label: "Options premium", value: "₹0.00" },
    { label: "Collateral (Liquid funds)", value: "₹0.00" },
    { label: "Collateral (Equity)", value: "₹0.00" },
    { label: "Total collateral", value: "₹0.00" },
  ];

  return (
    <section className="w-full md:w-1/2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
      <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Equity
      </h2>
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {equityData.map((item, index) => (
          <DataRow key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

// ---------------------
// Commodity Section
// ---------------------
const CommoditySection = () => (
  <section className="w-full md:w-1/2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 flex flex-col justify-center items-center text-center">
    <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm">
      You don’t have a commodity account
    </p>
    <Link
      to="/open-commodity"
      className="bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm px-4 py-2 rounded-md transition"
    >
      Open Account
    </Link>
  </section>
);

// ---------------------
// Main Funds Component
// ---------------------
const Funds = () => {
  const [darkMode, setDarkMode] = useState(() =>
    localStorage.theme === "dark" ||
    (!("theme" in localStorage) &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [darkMode]);

  return (
    <main className="p-6 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 font-inter">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 flex flex-col md:flex-row md:justify-between items-center mb-6">
        <p className="text-gray-700 dark:text-gray-200 text-center md:text-left mb-3 md:mb-0 text-sm">
          Instant, zero-cost fund transfers with{" "}
          <span className="font-semibold text-green-600 dark:text-green-400">
            UPI
          </span>
        </p>

        <div className="flex items-center space-x-3">
          <Link
            to="/add-funds"
            className="bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-2 rounded-md transition"
          >
            Add funds
          </Link>
          <Link
            to="/withdraw"
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-md transition"
          >
            Withdraw
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row gap-6">
        <EquitySection />
        <CommoditySection />
      </div>

      {/* 🌗 Floating Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed bottom-6 right-6 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-2xl p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
        aria-label="Toggle dark mode"
      >
        {darkMode ? "🌙" : "☀️"}
      </button>
    </main>
  );
};

export default Funds;
