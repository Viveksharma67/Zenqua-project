import React from "react";

const FiltersBar = ({ search, setSearch, total }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      {/* Left Buttons */}
      <div className="flex gap-3">
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700">
          My Deals
        </button>
        <button className="bg-gray-200 text-gray-800 px-5 py-2 rounded-lg font-medium hover:bg-gray-300">
          All Clients
        </button>
      </div>

      {/* Right Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        <div>
          <label className="font-semibold text-gray-600 mr-2">Pipeline:</label>
          <select className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none">
            <option>List 1</option>
            <option>List 2</option>
            <option>List 3</option>
          </select>
        </div>
        <div>
          <label className="font-semibold text-gray-600 mr-2">Total Deals:</label>
          <span className="font-bold text-gray-800">{total}</span>
        </div>

        {/* Search box */}
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
          <input
            type="text"
            placeholder="Search deals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 outline-none w-48"
          />
          <button className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default FiltersBar;
