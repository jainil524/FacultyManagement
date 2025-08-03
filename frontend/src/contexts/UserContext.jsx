import { createContext, useContext, useEffect, useState } from 'react';

const UserContext = createContext({
  role: null,
  setRole: () => {},
});

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [role, setRole] = useState(null);

  // On mount, optionally read role from cookie/localStorage/session
  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    if (storedRole) setRole(storedRole);
  }, []);

  return (
    <UserContext.Provider value={{ role, setRole }}>
      {children}
    </UserContext.Provider>
  );
};
