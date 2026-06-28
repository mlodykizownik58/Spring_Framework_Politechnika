import { useState } from "react";
import axios from "axios";

function RegisterPage() {

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",

    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const validateForm = () => {
        if (form.firstName.trim().length < 2) {
            setMessage("Imię musi mieć minimum 2 znaki.");
            return false;
        }

        if (form.lastName.trim().length < 2) {
            setMessage("Nazwisko musi mieć minimum 2 znaki.");
            return false;
        }

        if (!form.email.includes("@")) {
            setMessage("Podaj poprawny adres email.");
            return false;
        }

        if (form.password.length < 6) {
            setMessage("Hasło musi mieć minimum 6 znaków.");
            return false;
        }


        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:8080/ProjektKAPJBilety/api/auth/register",
                {
                    firstName: form.firstName,
                    lastName: form.lastName,
                    email: form.email,
                    password: form.password
                }
            );

            setMessage(response.data);

            setForm({
                firstName: "",
                lastName: "",
                email: "",
                password: "",

            });

        } catch (error) {
            if (error.response) {
                if (typeof error.response.data === "string") {
                    setMessage(error.response.data);
                } else {
                    setMessage("Nie udało się utworzyć konta.");
                }
            } else {
                setMessage("Błąd połączenia z serwerem.");
            }
        }
    };

    return (
        <div className="container mt-4" style={{ maxWidth: "600px" }}>
            <div className="card shadow">
                <div className="card-header bg-primary text-white">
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
                            <label className="form-label">Imię</label>
                            <input
                                className="form-control"
                                name="firstName"
                                value={form.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Nazwisko</label>
                            <input
                                className="form-control"
                                name="lastName"
                                value={form.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email</label>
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
                            <label className="form-label">Hasło</label>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                            <small className="text-muted">
                                Minimum 6 znaków.
                            </small>
                        </div>


                        <button type="submit" className="btn btn-primary w-100">
                            Zarejestruj się
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default RegisterPage;