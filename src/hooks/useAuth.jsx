import { useState, useEffect, createContext, useContext } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isInitializing, setIsInitializing] = useState(true); // Add initializing state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const login = async (username, password) => {
    try {
      const formBody = new URLSearchParams();
      formBody.append("username", username);
      formBody.append("password", password);

      const response = await fetch("http://10.10.0.240:8002/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody.toString(),
        redirect: "manual", // Do not automatically follow redirects
        credentials: "include", // Send cookies with the request
      });

      console.log("Login response received:", {
        status: response.status,
        type: response.type,
        url: response.url,
      });

      if (response.status === 302 || response.type === 'opaqueredirect') {
        setIsAuthenticated(true);
        setCurrentUser(username);
        return true;
      } else if (response.status === 200) {
        console.error("Login failed: Invalid username or password received HTML response.");
        return false;
      } else {
        console.error(`Login failed with status: ${response.status}`);
        return false;
      }
    } catch (error) {
      console.error("Login API call failed:", error);
      return false;
    }
  };

  const logout = async () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    try {
      await fetch("http://10.10.0.240:8002/logout", {
        method: "GET",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout API call failed:", error);
    }
  };

  useEffect(() => {
    const checkAuthStatus = async () => {
      setIsInitializing(true); // Start initializing
      try {
        const response = await fetch("http://10.10.0.240:8002/home", {
          method: "GET",
          credentials: "include",
          redirect: "manual",
        });

        if (response.status === 200) {
          setIsAuthenticated(true);
          const cookieMatch = document.cookie.match(/username=([^;]+)/);
          if (cookieMatch && cookieMatch[1]) {
            setCurrentUser(decodeURIComponent(cookieMatch[1]));
          } else {
             setCurrentUser("unknown_user");
             setIsAuthenticated(false);
          }
        } else {
          setIsAuthenticated(false);
          setCurrentUser(null);
        }
      } catch (error) {
        console.error("Failed to check auth status:", error);
        setIsAuthenticated(false);
        setCurrentUser(null);
      }
      setIsInitializing(false); // Finish initializing
    };
    checkAuthStatus();
  }, []);

  return (
    <AuthContext.Provider value={{ isInitializing, isAuthenticated, currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
