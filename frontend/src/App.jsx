import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLayout from "./components/AdminLayout";
import ClientLayout from "./components/ClientLayout";
import RoleRoute from "./components/RoleRoute";
import ClientMatchesPage from "./components/ClientMatchesPage.jsx";
import AdminDashboard from "./components/AdminDashboard";
import ClientDashboard from "./components/ClientDashboard";
import ClientTicketsPage from "./components/ClientTicketsPage";
import StadiumsPage from "./components/StadiumsPage";
import TeamsPage from "./components/TeamsPage";
import MatchesPage from "./components/MatchesPage";
import TicketsPage from "./components/TicketsPage";

import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route
                    path="/"
                    element={
                        <RoleRoute allowedRole="ADMIN">
                            <AdminLayout />
                        </RoleRoute>
                    }
                >
                    <Route index element={<AdminDashboard />} />
                    <Route path="stadiums" element={<StadiumsPage />} />
                    <Route path="teams" element={<TeamsPage />} />
                    <Route path="matches" element={<MatchesPage />} />
                    <Route path="tickets" element={<TicketsPage />} />
                </Route>

                <Route
                    path="/client"
                    element={
                        <RoleRoute allowedRole="KLIENT">
                            <ClientLayout />
                        </RoleRoute>
                    }
                >
                    <Route index element={<ClientDashboard />} />
                    <Route path="matches" element={<ClientMatchesPage />} />
                    <Route path="tickets" element={<ClientTicketsPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;