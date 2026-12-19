import UserDashboard from "./pages/user/UserDashboard";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import RaiseRequest from "./pages/user/RaiseRequest";
import ReopenRequest from "./pages/user/ReopenRequest";
import AdminDashboard from "./pages/admin/AdminDashboard";
import RequestDetails from "./pages/RequestDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import UpdateRequest from "./pages/user/UpdateRequest";
import SearchRequests from "./pages/admin/SearchRequests";

function App() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/login" element={<Login />} />

                <Route path="/user" element={<ProtectedRoute role="User"> <UserDashboard /> </ProtectedRoute> } />

                <Route path="/raise-request" element={<ProtectedRoute role="User"> <RaiseRequest /> </ProtectedRoute>} />
                \
                <Route path="/reopen/:id" element={<ProtectedRoute role="User"> <ReopenRequest /> </ProtectedRoute>} />

                <Route path="/admin" element={<ProtectedRoute role="Admin"> <AdminDashboard /> </ProtectedRoute>} />

                <Route path="/request/:id" element={<ProtectedRoute role={["User", "Admin"] }> <RequestDetails /> </ProtectedRoute>} />

                <Route path="/admin/search" element={<ProtectedRoute role="Admin"> <SearchRequests /> </ProtectedRoute>} />

                <Route path="/update/:id" element={<ProtectedRoute role="User"> <UpdateRequest /> </ProtectedRoute>} />

                <Route path="/" element={<Navigate to="/login" />}
                />
            </Routes>

        </BrowserRouter>
    );
}

export default App;