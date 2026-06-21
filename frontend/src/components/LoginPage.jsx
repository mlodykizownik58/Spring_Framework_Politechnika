import { useState } from "react";
import axios from "axios";

function LoginPage() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:8080/ProjektKAPJBilety/api/auth/login",
                form
            );

            setMessage(response.data.message);

            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("userEmail", response.data.email);
            localStorage.setItem("role", response.data.role);

            setTimeout(() => {
                if (response.data.role === "ADMIN") {
                    window.location.href = "/";
                } else {
                    window.location.href = "/client";
                }
            }, 1000);

        } catch (error) {
            if (error.response) {

                if (typeof error.response.data === "string") {
                    setMessage(error.response.data);
                } else {
                    setMessage("Nieprawidłowy email lub hasło.");
                }

            } else {
                setMessage("Błąd połączenia z serwerem.");
            }
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <div className="card shadow">
                <div className="card-header bg-primary text-white">
                    <h4 className="mb-0">Logowanie</h4>
                </div>

                <div className="card-body">

                    {message && (
                        <div
                            className={`alert ${
                                message.includes("Zalogowano")
                                    ? "alert-success"
                                    : "alert-danger"
                            }`}
                        >
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Hasło
                            </label>

                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                        >
                            Zaloguj
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;