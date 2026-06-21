import { useEffect, useState } from "react";
import axios from "axios";

const TICKETS_API = "http://localhost:8080/ProjektKAPJBilety/api/tickets";
const MATCHES_API = "http://localhost:8080/ProjektKAPJBilety/api/matches";

function TicketsPage() {
    const [tickets, setTickets] = useState([]);
    const [matches, setMatches] = useState([]);

    const [form, setForm] = useState({
        matchId: "",
        customerName: "",
        customerEmail: "",
        quantity: 1
    });

    const loadTickets = async () => {
        const response = await axios.get(TICKETS_API);
        setTickets(response.data);
    };

    const loadMatches = async () => {
        const response = await axios.get(MATCHES_API);
        setMatches(response.data);
    };

    useEffect(() => {
        loadTickets();
        loadMatches();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const ticketData = {
            match: { id: Number(form.matchId) },
            customerName: form.customerName,
            customerEmail: form.customerEmail,
            quantity: Number(form.quantity)
        };

        await axios.post(TICKETS_API, ticketData);

        setForm({
            matchId: "",
            customerName: "",
            customerEmail: "",
            quantity: 1
        });

        loadTickets();
        loadMatches();
    };

    const handlePay = async (id) => {
        await axios.put(`${TICKETS_API}/${id}/pay`);
        loadTickets();
    };

    const handleCancel = async (id) => {
        await axios.delete(`${TICKETS_API}/${id}`);
        loadTickets();
        loadMatches();
    };

    const formatDate = (dateValue) => {
        if (!dateValue) return "-";

        if (Array.isArray(dateValue)) {
            const [year, month, day, hour = 0, minute = 0] = dateValue;
            return `${String(day).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
        }

        return String(dateValue).replace("T", " ");
    };

    return (
        <div>
            <h2 className="mb-4">Zarządzanie biletami</h2>



            <div className="card">
                <div className="card-header">Lista biletów</div>

                <div className="card-body">
                    <table className="table table-striped">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Mecz</th>
                            <th>Klient</th>
                            <th>Ilość</th>
                            <th>Cena</th>
                            <th>Status</th>
                            <th>Rezerwacja</th>
                            <th>Wygasa</th>
                            <th>Opłacono</th>
                            <th>Akcje</th>
                        </tr>
                        </thead>

                        <tbody>
                        {tickets.map((ticket) => (
                            <tr key={ticket.id}>
                                <td>{ticket.id}</td>
                                <td>
                                    {ticket.match?.homeTeam?.name} - {ticket.match?.awayTeam?.name}
                                </td>
                                <td>
                                    {ticket.customerName}
                                    <br />
                                    <small>{ticket.customerEmail}</small>
                                </td>
                                <td>{ticket.quantity}</td>
                                <td>{ticket.totalPrice} zł</td>
                                <td>{ticket.status}</td>
                                <td>{formatDate(ticket.reservedAt)}</td>
                                <td>{formatDate(ticket.expiresAt)}</td>
                                <td>{formatDate(ticket.paidAt)}</td>
                                <td>
                                    {ticket.status === "ZAREZERWOWANY" && (
                                        <>
                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() => handlePay(ticket.id)}
                                            >
                                                Opłać
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleCancel(ticket.id)}
                                            >
                                                Anuluj
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}

                        {tickets.length === 0 && (
                            <tr>
                                <td colSpan="10" className="text-center">
                                    Brak biletów
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default TicketsPage;