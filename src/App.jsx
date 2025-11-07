import React, { useState } from "react";
import ClientCover from "./components/ClientCover";
import FiltersBar from "./components/FiltersBar";
import DealsTable from "./components/DealsTable";

const App = () => {
  // Dummy data
  const [deals] = useState([
    {
      status: "Negotiation",
      amount: "$12,000",
      client: "Acme Corp",
      dealName: "Website Redesign",
      budget: "$15,000",
      assignee: "John Doe",
    },
    {
      status: "In Progress",
      amount: "$8,500",
      client: "BlueTech",
      dealName: "App Development",
      budget: "$10,000",
      assignee: "Alice Smith",
    },
    {
      status: "Negotiation",
      amount: "$0",
      client: "GrowBiz",
      dealName: "Marketing Campaign",
      budget: "$5,000",
      assignee: "Robert Green",
    },
  ]);

  const [search, setSearch] = useState("");

  // Filter data based on search
  const filteredDeals = deals.filter(
    (d) =>
      d.client.toLowerCase().includes(search.toLowerCase()) ||
      d.dealName.toLowerCase().includes(search.toLowerCase()) ||
      d.assignee.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Cover Section */}
      <ClientCover />

      {/* Filters + Table Section */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <FiltersBar search={search} setSearch={setSearch} total={filteredDeals.length} />
        <DealsTable data={filteredDeals} />
      </div>
    </div>
  );
};

export default App;
