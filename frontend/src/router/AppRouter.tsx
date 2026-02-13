import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import NotFound from "../pages/NotFound";
import UserDashboard from "../pages/user/UserDashboard";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminActivityPage from "../pages/admin/AdminActivityPage";
import Dashboard from "../pages/guest/components/Dashboard";


export default function AppRouter() {

  return (
    <BrowserRouter>
      <Routes>
		<Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
		<Route path="/user" element={<UserDashboard />} />
<Route path="/admin" element={<AdminDashboard />}>
  		<Route index element={<AdminActivityPage />} /> 
</Route>
		
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
