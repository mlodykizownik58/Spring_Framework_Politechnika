function AdminDashboard() {
    return (
        <div>
            <h2 className="mb-4">Dashboard administratora</h2>

            <div className="row mb-4">
                <div className="col-md-3 mb-3">
                    <div className="card dashboard-card">
                        <div className="card-body">
                            <div className="dashboard-icon">🏟</div>
                            <h5>Stadiony</h5>
                            <h2>CRUD</h2>
                            <p>Zarządzanie stadionami</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card dashboard-card">
                        <div className="card-body">
                            <div className="dashboard-icon">⚽</div>
                            <h5>Drużyny</h5>
                            <h2>CRUD</h2>
                            <p>Zarządzanie klubami</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card dashboard-card">
                        <div className="card-body">
                            <div className="dashboard-icon">📅</div>
                            <h5>Mecze</h5>
                            <h2>CRUD</h2>
                            <p>Terminarz i wyniki</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card dashboard-card">
                        <div className="card-body">
                            <div className="dashboard-icon">🎫</div>
                            <h5>Bilety</h5>
                            <h2>SELL</h2>
                            <p>Rezerwacje i płatności</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    Informacje o systemie
                </div>

                <div className="card-body">
                    <p>
                        Panel administracyjny służy do zarządzania systemem sprzedaży
                        biletów na mecze piłki nożnej.
                    </p>

                    <ul>
                        <li>Stadiony są przypisywane do drużyn jako stadiony domowe.</li>
                        <li>Mecz automatycznie otrzymuje stadion gospodarza.</li>
                        <li>Rezerwacja biletu zmniejsza liczbę dostępnych miejsc.</li>
                        <li>Status biletu może przyjmować wartości: ZAREZERWOWANY, OPLACONY, ANULOWANY.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;