  import { Link } from "react-router-dom";
  import { useAuth } from "../hooks/useAuth";
   import { Navigate } from "react-router-dom";
  function DashboardPage () {
    // CONSUMING USEAUTH DATA
   const {user,logout} = useAuth ();
        
//    DECLARING LOGOUT FUNCTION
    function onLogout () {
        logout();
    };

    

    return (
        <div className="h-full bg-blue-200 p-4 max-w-lg m-auto rounded-md md:m-6">
            <nav className="flex gap-2 flex-col md:flex-row">
                <Link className="bg-green-600 text-white w-fit rounded-md p-1" to={'/users'}>Go to users</Link>
                <Link className="bg-gray-600 text-white w-fit rounded-md p-1" to={'/settings'}>Go to setting</Link>
            </nav>
            <main>
                <h2 className="text-lg md:text-center">Welcome: {user?.name} </h2>
            </main>
            {!user && (
             <Navigate to={'/login'} replace />
            )}
            <button className="bg-red-600 text-white w-fit rounded-md p-1" onClick={onLogout}>Logout</button>
        </div>
    )
  }
  export default DashboardPage