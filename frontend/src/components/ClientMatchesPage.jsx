import { useEffect, useState } from "react";

import axios from "axios";

const MATCHES_API = "http://localhost:8080/ProjektKAPJBilety/api/matches";
const TICKETS_API = "http://localhost:8080/ProjektKAPJBilety/api/tickets";

function ClientMatchesPage() {
    const [matches, setMatches] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [message, setMessage] = useState("");

    const userEmail = localStorage.getItem("userEmail");

    const loadMatches = async () => {
        const response = await axios.get(MATCHES_API);
        setMatches(response.data);
    };

    useEffect(() => {
        loadMatches();
    }, []);

    const formatDate = (dateValue) => {
        if (!dateValue) return "-";

        if (Array.isArray(dateValue)) {
            const [year, month, day, hour = 0, minute = 0] = dateValue;

            return `${String(day).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
        }

        return String(dateValue).replace("T", " ");
    };

    const handleQuantityChange = (matchId, value) => {
        setQuantities({
            ...quantities,
            [matchId]: value
        });
    };

    const handleBuyTicket = async (match) => {
        const quantity = Number(quantities[match.id] || 1);

        if (quantity <= 0) {
            setMessage("Liczba biletów musi być większa od 0.");
            return;
        }

        if (quantity > match.availableTickets) {
            setMessage("Nie ma tylu dostępnych biletów.");
            return;
        }

        const ticketData = {
            match: {
                id: match.id
            },
            customerName: userEmail,
            customerEmail: userEmail,
            quantity: quantity
        };

        try {
            await axios.post(TICKETS_API, ticketData);

            setMessage("Bilet został zarezerwowany.");

            setQuantities({
                ...quantities,
                [match.id]: 1
            });

            loadMatches();

        } catch (error) {
            setMessage("Nie udało się zarezerwować biletu.");
        }
    };

    return (
        <div>
            <h2 className="mb-4">Dostępne mecze</h2>

            {message && (
                <div className="alert alert-info">
                    {message}
                </div>
            )}

            <div className="row">
                {matches.map((match) => (
                    <div className="col-md-6 col-lg-4 mb-4" key={match.id}>
                        <div className="card h-100">
                            <div className="card-header">
                                <strong>
                                    {match.homeTeam?.name} - {match.awayTeam?.name}
                                </strong>
                            </div>

                            <div className="card-body">
                                <p>
                                    <strong>Data:</strong>{" "}
                                    {formatDate(match.matchDate)}
                                </p>

                                <p>
                                    <strong>Stadion:</strong>{" "}
                                    {match.stadium?.name}
                                </p>

                                <p>
                                    <strong>Cena biletu:</strong>{" "}
                                    {match.ticketPrice} zł
                                </p>

                                <p>
                                    <strong>Dostępne bilety:</strong>{" "}
                                    {match.availableTickets}
                                </p>

                                <p>
                                    <strong>Status:</strong>{" "}
                                    {match.status}
                                </p>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Liczba biletów
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        max={match.availableTickets}
                                        className="form-control"
                                        value={quantities[match.id] || 1}
                                        onChange={(e) =>
                                            handleQuantityChange(match.id, e.target.value)
                                        }
                                    />
                                </div>

                                <button
                                    className="btn btn-primary w-100"
                                    onClick={() => handleBuyTicket(match)}
                                    disabled={match.availableTickets <= 0}
                                >
                                    Kup bilet
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {matches.length === 0 && (
                    <div className="col-12">
                        <div className="alert alert-warning">
                            Brak dostępnych meczów.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ClientMatchesPage;