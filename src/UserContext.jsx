import {createContext, useEffect, useState, useContext} from "react";
import axios from "axios";
import {data} from "autoprefixer";

export const UserContext = createContext({});

export function UserContextProvider({children}) {
  const [user,setUser] = useState(null);
  const [ready,setReady] = useState(false);

  useEffect(() => {
    if (!user) {
      axios.get('/profile')
        .then(({data}) => {
          setUser(data);
          setReady(true);
        })
        .catch((err) => {
          console.error('Profile fetch failed:', err);
          setUser(null);
          setReady(true);
        });
    }
  }, [user]);

  const isLoggedIn = !!user; 

  return (
    <UserContext.Provider value={{user,setUser,ready, isLoggedIn}}>
      {children}
    </UserContext.Provider>
  );
}