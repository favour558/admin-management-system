
  import { createContext, useState } from "react"
   export const AuthContext = createContext (null)
    export function AuthProvider ({children}) {
    
        // DECLARING STATE
      const [user,setUser] = useState (null)
       const [token,setToken] = useState ('');
        
        // DECLARING LOGIN FUNCTION
      function login (userData) {
        setUser(userData);
        setToken ('');
      }
        //  DECLARING LOGOUT FUNCTION
        function logout () {
          setUser (null);
          setToken (null)
        }



   return (
     <AuthContext.Provider value={{user,token,login,logout}}>{children} </AuthContext.Provider>
   )
    }