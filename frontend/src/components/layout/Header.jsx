import { Link } from 'react-router-dom';
import { useUser } from '@/contexts/UserContext';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const { role } = useUser();
  const {setRole} = useUser()
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("role");
    setRole(null);
    navigate("/");

  };

  return (
    <header className="p-4 bg-white shadow-md flex justify-between items-center w-full">
      <h1 className="text-xl font-bold">Faculty Tracker</h1>
      <nav className="space-x-4">
        <Link to="/">Home</Link>

        {role === 'admin' && (
          <>
            <Link to="/admin/dashboard">dashboard</Link>
            <Link to="/admin/add-faculty">Add Faculty</Link>
            <Link to="/devices">devices</Link>
            <Link to="/devices/addDevices">Add devices</Link> 
          </>
        )}

        {role === 'faculty' && (
          <>
            <Link to="/faculty/dashboard">dashboard</Link>
            <Link to="/faculty/faculty-details">details</Link>
          </>
        )}

        {role === 'user' && (
          <>
            <Link to="/user/faculty-list">Find Faculty</Link>
            <Link to="/user/check-availability">Check Availability</Link>
          </>
        )}

        {!role && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>

          </>
        )}
        <button onClick={handleLogout}>Logout</button>
      </nav>
    </header>
  );
};
