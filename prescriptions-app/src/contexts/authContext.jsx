import { useState, createContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { login, signup } from "../api/prescriptions-api";

export const AuthContext = createContext(null); //eslint-disable-line

const AuthContextProvider = (props) => {
  const queryClient = useQueryClient();

  // read local storage first, so refreshing the page does not log the user out
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem("token") !== null);
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "");

  const authenticate = async (username, password) => {
    const result = await login(username, password);
    if (result.token) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("userName", username);
      setUserName(username);
      setIsAuthenticated(true);
    }
    return result;
  };

  const register = (username, password) => signup(username, password);

  const signout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    queryClient.clear(); // so the next user never sees this user's cached data
    setUserName("");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        authenticate,
        register,
        signout,
        userName
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;