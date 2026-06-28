import { NavLink, Outlet } from "react-router-dom";
import { getTranslation, changeLanguage } from "../i18n";

function AdminLayout() {
    const userEmail = localStorage.getItem("userEmail");
    const currentLanguage = localStorage.getItem("language") || "PL";
    const t = getTranslation();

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
                        <div className="logo-icon">⚽</div>
                        <div>
                            <h4>Football Tickets</h4>
                            <span>{t.adminPanel}</span>
                        </div>
                    </div>

                    <nav className="sidebar-nav">
                        <NavLink to="/" end>📊 {t.dashboard}</NavLink>
                        <NavLink to="/stadiums">🏟 {t.stadiums}</NavLink>
                        <NavLink to="/teams">⚽ {t.teams}</NavLink>
                        <NavLink to="/matches">📅 {t.matches}</NavLink>
                        <NavLink to="/tickets">🎫 {t.tickets}</NavLink>
                    </nav>
                </div>

                <div className="sidebar-auth">
                    <div className="mb-3">
                        <small>{t.language}</small>
                        <div className="mt-2">
                            <button
                                className={`btn btn-sm me-2 ${
                                    currentLanguage === "PL"
                                        ? "btn-light"
                                        : "btn-outline-light"
                                }`}
                                onClick={() => changeLanguage("PL")}
                            >
                                PL
                            </button>

                            <button
                                className={`btn btn-sm ${
                                    currentLanguage === "EN"
                                        ? "btn-light"
                                        : "btn-outline-light"
                                }`}
                                onClick={() => changeLanguage("EN")}
                            >
                                EN
                            </button>
                        </div>
                    </div>

                    <div className="logged-user">
                        {t.loggedAs}:
                        <br />
                        <strong>{userEmail}</strong>
                    </div>

                    <button className="logout-button" onClick={handleLogout}>
                        🚪 {t.logout}
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <h2>Football Tickets</h2>
                        <p>{t.adminPanel}</p>
                    </div>

                    <div className="topbar-badge">
                        ADMIN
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