export const translations = {
    PL: {
        dashboard: "Panel główny",
        stadiums: "Stadiony",
        teams: "Drużyny",
        matches: "Mecze",
        tickets: "Bilety",
        myTickets: "Moje bilety",
        clientPanel: "Panel klienta",
        adminPanel: "Panel administratora",
        logout: "Wyloguj",
        loggedAs: "Zalogowano jako",
        buyTicket: "Kup bilet",
        pay: "Opłać",
        cancel: "Anuluj",
        downloadPdf: "Pobierz PDF",
        status: "Status",
        price: "Cena",
        quantity: "Ilość",
        reservation: "Rezerwacja",
        expires: "Wygasa",
        paidAt: "Opłacono",
        noTickets: "Nie masz jeszcze żadnych biletów.",
        availableMatches: "Dostępne mecze",
        availableTickets: "Dostępne bilety",
        ticketPrice: "Cena biletu",
        language: "Język"
    },

    EN: {
        dashboard: "Dashboard",
        stadiums: "Stadiums",
        teams: "Teams",
        matches: "Matches",
        tickets: "Tickets",
        myTickets: "My tickets",
        clientPanel: "Client panel",
        adminPanel: "Admin panel",
        logout: "Logout",
        loggedAs: "Logged in as",
        buyTicket: "Buy ticket",
        pay: "Pay",
        cancel: "Cancel",
        downloadPdf: "Download PDF",
        status: "Status",
        price: "Price",
        quantity: "Quantity",
        reservation: "Reservation",
        expires: "Expires",
        paidAt: "Paid at",
        noTickets: "You do not have any tickets yet.",
        availableMatches: "Available matches",
        availableTickets: "Available tickets",
        ticketPrice: "Ticket price",
        language: "Language"
    }
};

export function getTranslation() {
    const lang = localStorage.getItem("language") || "PL";
    return translations[lang];
}

export function changeLanguage(lang) {
    localStorage.setItem("language", lang);
    window.location.reload();
}