import React from "react";
import FacultyList from "./FacultyList";

export default function UserDashboard() {
    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Find Faculty Availability</h2>
            <FacultyList />
        </div>
    );
}
