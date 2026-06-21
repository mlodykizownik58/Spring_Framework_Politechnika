import { NavLink, Outlet } from "react-router-dom";

function AdminLayout() {
    const userEmail = localStorage.getItem("userEmail");

    const handleLogout = () => {
        localStorage.removeItem("loggedIn");
        localStorage.removeItem("userEmail");
        window.location.href = "/login";
    };

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div>
                    <div className="sidebar-logo">
                        <div className="logo-icon">⚽</div>
                        <div>
                            <h4>Football Tickets</h4>
                            <span>Admin Panel</span>
                        </div>
                    </div>

                    <nav className="sidebar-nav">
                        <NavLink to="/" end>📊 Dashboard</NavLink>
                        <NavLink to="/stadiums">🏟 Stadiony</NavLink>
                        <NavLink to="/teams">⚽ Drużyny</NavLink>
                        <NavLink to="/matches">📅 Mecze</NavLink>
                        <NavLink to="/tickets">🎫 Bilety</NavLink>
                    </nav>
                </div>

                <div className="sidebar-auth">
                    <div className="logged-user">
                        Zalogowano jako:
                        <br />
                        <strong>{userEmail}</strong>
                    </div>

                    <button className="logout-button" onClick={handleLogout}>
                        🚪 Wyloguj
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <h2>System sprzedaży biletów</h2>
                        <p>Zarządzanie meczami piłkarskimi, stadionami i biletami</p>
                    </div>

                    <div className="topbar-badge">
                        Spring MVC + React
                    </div>
                </header>

                <section className="page-content">
                    <Outlet />
                </section>
            </main>
        </div>
    );
}

export default AdminLayout;