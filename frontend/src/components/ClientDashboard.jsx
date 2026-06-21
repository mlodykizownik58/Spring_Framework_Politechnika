function ClientDashboard() {
    const userEmail = localStorage.getItem("userEmail");

    return (
        <div>
            <h2 className="mb-4">Panel klienta</h2>

            <div className="card">
                <div className="card-header">Witaj</div>

                <div className="card-body">
                    <p>
                        Zalogowano jako: <strong>{userEmail}</strong>
                    </p>

                    <p>
                        Tutaj klient może przeglądać mecze, kupować bilety
                        oraz sprawdzać swoje rezerwacje.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default ClientDashboard;