import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import baseURL from "@/lib/getServerUrl";

export default function DeviceForm({deviceid}) {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [mac, setMac] = useState("");
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const isEditMode = deviceid ? 1 : 0;

    useEffect(() => {
        if (isEditMode) {
            const fetchDevice = async () => {
                try {
                    const res = await fetch(`${baseURL}/api/devices/${deviceid}`);
                    const data = await res.json();
                    if (!res.ok) throw new Error(data.error || "Device not found");
                    setName(data.data.name);
                    setMac(data.data.mac || "");
                } catch (err) {
                    setError(err.message);
                }
            };
            fetchDevice();
        }


        console.log(deviceid)

    }, [deviceid, isEditMode]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setIsLoading(true);

        try {
            const endpoint = isEditMode
                ? `${baseURL}/api/devices/${deviceid}`
                : `${baseURL}/api/devices/addDevice`;

            const method = isEditMode ? "PUT" : "POST";

            const payload = isEditMode ? { deviceName: name, mac } : { name };

            const res = await fetch(endpoint, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.error || "Failed to save device");

            setSuccess(result.message || "Device saved successfully");
            setTimeout(() => navigate("/devices"), 1000);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{isEditMode ? "Edit Device" : "Add New Device"}</CardTitle>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Device Name</Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={isEditMode}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="mac">MAC Address</Label>
                        <Input
                            id="mac"
                            value={mac}
                            onChange={(e) => setMac(e.target.value)}
                            placeholder="XX:XX:XX:XX:XX:XX"
                        />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading
                            ? isEditMode
                                ? "Updating..."
                                : "Creating..."
                            : isEditMode
                                ? "Update Device"
                                : "Add Device"}
                    </Button>
                </CardFooter>
            </form>

            {error && (
                <Alert variant="destructive" className="mt-4 mx-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {success && (
                <Alert className="mt-4 mx-4">
                    <CheckCircle2 className="h-4 w-4" />
                    <AlertTitle>Success</AlertTitle>
                    <AlertDescription>{success}</AlertDescription>
                </Alert>
            )}
        </Card>
    );
}