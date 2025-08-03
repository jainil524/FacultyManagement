import React from "react";
import FacultyList from "./FacultyList";

export default function AdminDashboard() {
  return (
    <div className="p-6 space-y-8 w-full">
      <h2 className="text-2xl font-semibold">Admin: Faculty Management</h2>
      <FacultyList />
    </div>
  );
}
