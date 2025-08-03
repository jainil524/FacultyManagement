import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import baseURL from "@/lib/getServerUrl";
import { Button } from "@/components/ui/button";

export default function DeviceList() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchDevices = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${baseURL}/api/devices`);
      const data = await res.json();
      setDevices(data.data || []);
    } catch (error) {
      console.error("Error fetching devices:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const handleDelete = async (deviceId) => {
    const confirmed = window.confirm("Are you sure you want to delete this device?");
    if (!confirmed) return;

    try {
      const res = await fetch(`${baseURL}/api/devices/${deviceId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      alert("Device deleted successfully");
      fetchDevices();
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete device.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-4">
      <div className="max-w-5xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Devices List</h1>
          <Button onClick={() => navigate("/devices/addDevice")}>➕ Add Device</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 bg-white shadow rounded-md">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Device Name</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">MAC Address</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Faculty Name</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={4} className="text-center py-6 text-gray-600">Loading...</td>
                </tr>
              ) : devices.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-6 text-gray-600">No devices found</td>
                </tr>
              ) : (
                devices.map((device) => (
                  <tr key={device._id}>
                    <td className="px-6 py-4 text-sm text-gray-900">{device.name || "N/A"}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{device.mac || "N/A"}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {device?.faculty?.facultyName || "N/A"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 space-x-2">
                      <Button variant="outline" onClick={() => navigate(`/devices/editDevice/${device._id}`)}>
                        ✏️ Edit
                      </Button>
                      <Button variant="destructive" onClick={() => handleDelete(device._id)}>
                        🗑️ Remove
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
