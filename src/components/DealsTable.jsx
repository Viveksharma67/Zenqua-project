import React from "react";

const DealsTable = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
      <div className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-bold text-gray-800">Active Deals</h2>
        <span className="text-sm text-gray-600">{data.length} Total</span>
      </div>

      <table className="min-w-full text-sm text-gray-700">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="text-left py-3 px-4 font-semibold">Status</th>
            <th className="text-left py-3 px-4 font-semibold">Amount</th>
            <th className="text-left py-3 px-4 font-semibold">Client</th>
            <th className="text-left py-3 px-4 font-semibold">Deal Name</th>
            <th className="text-left py-3 px-4 font-semibold">Deal Budget</th>
            <th className="text-left py-3 px-4 font-semibold">Assignee</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-6 text-gray-500">
                No deals found.
              </td>
            </tr>
          ) : (
            data.map((deal, index) => (
              <tr
                key={index}
                className={`border-b hover:bg-gray-50 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                <td className="py-3 px-4 font-medium text-blue-600">
                  {deal.status}
                </td>
                <td className="py-3 px-4">{deal.amount}</td>
                <td className="py-3 px-4">{deal.client}</td>
                <td className="py-3 px-4">{deal.dealName}</td>
                <td className="py-3 px-4">{deal.budget}</td>
                <td className="py-3 px-4">{deal.assignee}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DealsTable;
