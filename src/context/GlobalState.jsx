import { useContext, useEffect, useState } from "react";
import { createContext } from "react";
import { APP_NAME } from "../constant";
import usePersistState from "../hook/usePersistState";

const defaultValues = {
  favorites: [],
  setFavorites: () => {},
  user:null,
  setUser:()=>{}
};

const GlobalContext = createContext(defaultValues);

export const GlobalStateProvider = ({ children }) => {
  const [favorites, setFavorites] = usePersistState([], "favorites");
  const [user,setUser] = useState(null)
  return (
    <GlobalContext.Provider value={{ favorites, setFavorites,user,setUser }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);

export default GlobalContext;
