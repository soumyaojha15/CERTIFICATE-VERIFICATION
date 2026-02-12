import { createContext, useState } from "react";
import axios from "axios";

export const AppContent = createContext();

export const AppContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);

  const checkAuth = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/user/data", {
        withCredentials: true,
      });  
      if (res.data.success) {
        setIsLoggedin(true);
        setUserData(res.data.userData);
      } else {
        setIsLoggedin(false);
        setUserData(null);
      }
    } catch (error) {
      setIsLoggedin(false);
      setUserData(null);
    }
  };

  return (
    <AppContent.Provider
      value={{
        backendUrl,
        isLoggedin,
        setIsLoggedin,
        userData,
        setUserData,
        checkAuth,
      }}
    >
      {props.children}
    </AppContent.Provider>
  );
};
