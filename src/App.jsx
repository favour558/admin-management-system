import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";
import ProtectedRoute from "./components/ProtectedRoute";
  import { Routes,Route,Navigate } from "react-router-dom";

function App() {
 
  return (
    <>
       <div>
        <Routes>
           <Route path="/" element = {<Navigate to={'/login'} replace />}  />
            <Route path="/login" element = {<LoginPage />} />
          <Route element = {<ProtectedRoute />}>
            <Route path="/dashboard" element ={<DashboardPage />} />
              <Route path="/users" element = {<UsersPage />} />
                  <Route path="/settings" element = {<SettingsPage />} />

          </Route>   
        </Routes>
       </div>
    </>
  )
}

export default App
