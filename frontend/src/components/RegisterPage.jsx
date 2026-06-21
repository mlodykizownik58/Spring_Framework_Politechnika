import { useState } from "react";
import axios from "axios";

function RegisterPage() {

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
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
                "http://localhost:8080/ProjektKAPJBilety/api/auth/register",
                form
            );

            setMessage(response.data);

            setForm({
                firstName: "",
                lastName: "",
                email: "",
                password: ""
            });

        } catch (error) {

            if (error.response) {
                setMessage(error.response.data);
            } else {
                setMessage("Błąd połączenia z serwerem.");
            }
        }
    };

    return (
        <div className="container mt-4">

            <div className="card">
                <div className="card-header">
                    Rejestracja
                </div>

                <div className="card-body">

                    {message && (
                        <div className="alert alert-info">
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label">
                                Imię
                            </label>

                            <input
                                className="form-control"
                                name="firstName"
                                value={form.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Nazwisko
                            </label>

                            <input
                                className="form-control"
                                name="lastName"
                                value={form.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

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
                            className="btn btn-primary"
                        >
                            Zarejestruj się
                        </button>

                    </form>

                </div>
            </div>

        </div>
    );
}

export default RegisterPage;