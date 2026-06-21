import { NavLink, Outlet } from "react-router-dom";

function ClientLayout() {
    const userEmail = localStorage.getItem("userEmail");

    const handleLogout = () => {
        localStorage.removeItem("loggedIn");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("role");

        window.location.href = "/login";
    };

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div>
                    <div className="sidebar-logo">
                        <div className="logo-icon">🎫</div>
                        <div>
                            <h4>Football Tickets</h4>
                            <span>Panel klienta</span>
                        </div>
                    </div>

                    <nav className="sidebar-nav">
                        <NavLink to="/client" end>🏠 Start</NavLink>
                        <NavLink to="/client/matches">📅 Mecze</NavLink>
                        <NavLink to="/client/tickets">🎫 Moje bilety</NavLink>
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
                        <h2>Panel klienta</h2>
                        <p>Przeglądaj mecze i zarządzaj swoimi biletami</p>
                    </div>

                    <div className="topbar-badge">KLIENT</div>
                </header>

                <section className="page-content">
                    <Outlet />
                </section>
            </main>
        </div>
    );
}

export default ClientLayout;