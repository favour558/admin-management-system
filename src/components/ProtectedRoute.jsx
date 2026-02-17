  import { useAuth } from "../hooks/useAuth"
  import { Navigate } from "react-router-dom";
  import { Outlet } from "react-router-dom";
   function ProtectedRoute () {
     const {user} = useAuth ();

    //  CONDITIONAL ROUTE
    if (!user) {
     return   <Navigate to={'/login'} replace />
    }
     
      return <Outlet />
   }
   export default ProtectedRoute