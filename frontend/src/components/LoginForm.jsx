import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import this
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
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useOffline } from "@/hooks/useOffline";
import baseURL from "@/lib/getServerUrl";
import { useUser } from "@/contexts/UserContext";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const { setRole } = useUser();
  const navigate = useNavigate(); // ✅ initialize
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const isOffline = useOffline();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (isOffline) {
      setError(
        "You are offline. Please check your internet connection and try again."
      );
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${baseURL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        let data = await response.json();
        setRole(data.role);
        localStorage.setItem("role", data.role);

        switch (data.role) {
          case "admin":
            navigate("/admin/dashboard");
            break;
          case "faculty":
            navigate("/faculty/dashboard");
            break;
          case "user":
          default:
            navigate("/user/dashboard");
        }
      } else {
        const data = await response.json();
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Faculty Login
        </h1>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Login</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="facultyId">Email</Label>
                <Input
                  id="facultyId"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || isOffline}
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </CardFooter>
            <CardFooter>
              <div className="text-sm text-gray-600">
                Don't have an account yet?{" "}
                <a href="/register" className="text-blue-600">
                  Create Account
                </a>
              </div>
            </CardFooter>
          </form>
          {error && (
            <Alert variant="destructive" className="mt-4 mx-6 mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </Card>
      </div>
    </main>
  );
}
