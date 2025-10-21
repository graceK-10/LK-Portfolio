import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { UserContext } from "./UserContext";

export default function ContextProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("kuma_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (u) => {
    const fullUser = {
      ...u,
      username: u.username || u.userName || "",
      email: u.email || "",
      role: u.role || "editor",
    };
    setUser(fullUser);
    localStorage.setItem("kuma_user", JSON.stringify(fullUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("kuma_user");
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      role: user?.role || null,
      email: user?.email || "",
      username: user?.username || "",
      login,
      logout,
    }),
    [user]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

ContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
