package pl.football.repository;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import pl.football.model.Match;
import pl.football.model.Ticket;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public class TicketRepository {

    private final SessionFactory sessionFactory;

    public TicketRepository(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    public List<Ticket> findAll() {
        Session session = sessionFactory.openSession();

        List<Ticket> tickets = session
                .createQuery("from Ticket", Ticket.class)
                .getResultList();

        session.close();
        return tickets;
    }
    public Ticket findById(Long id) {
        Session session = sessionFactory.openSession();

        Ticket ticket = session.get(Ticket.class, id);

        if (ticket != null) {
            ticket.getMatch().getHomeTeam().getName();
            ticket.getMatch().getAwayTeam().getName();

            if (ticket.getMatch().getStadium() != null) {
                ticket.getMatch().getStadium().getName();
            }
        }

        session.close();

        return ticket;
    }

    public Ticket save(Ticket ticket) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Long matchId = ticket.getMatch().getId();
        Match match = session.get(Match.class, matchId);

        if (match == null) {
            transaction.rollback();
            session.close();
            throw new RuntimeException("Mecz nie istnieje.");
        }

        if (!"PLANNED".equals(match.getStatus())) {
            transaction.rollback();
            session.close();
            throw new RuntimeException("Nie można kupić biletu na ten mecz.");
        }

        if (ticket.getQuantity() == null || ticket.getQuantity() <= 0) {
            transaction.rollback();
            session.close();
            throw new RuntimeException("Liczba biletów musi być większa od 0.");
        }

        if (match.getAvailableTickets() < ticket.getQuantity()) {
            transaction.rollback();
            session.close();
            throw new RuntimeException("Brak wystarczającej liczby biletów.");
        }

        match.setAvailableTickets(match.getAvailableTickets() - ticket.getQuantity());

        BigDecimal totalPrice = match.getTicketPrice()
                .multiply(BigDecimal.valueOf(ticket.getQuantity()));

        LocalDateTime now = LocalDateTime.now();

        ticket.setMatch(match);
        ticket.setTotalPrice(totalPrice);
        ticket.setStatus("ZAREZERWOWANY");
        ticket.setReservedAt(now);
        ticket.setExpiresAt(now.plusMinutes(5));
        ticket.setPaidAt(null);

        session.persist(ticket);

        transaction.commit();
        session.close();

        return ticket;
    }

    public Ticket pay(Long id) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Ticket ticket = session.get(Ticket.class, id);

        if (ticket == null) {
            transaction.rollback();
            session.close();
            throw new RuntimeException("Bilet nie istnieje.");
        }

        if (!"ZAREZERWOWANY".equals(ticket.getStatus())) {
            transaction.rollback();
            session.close();
            throw new RuntimeException("Bilet nie jest w statusie ZAREZERWOWANY.");
        }

        ticket.setStatus("OPLACONY");
        ticket.setPaidAt(LocalDateTime.now());

        transaction.commit();
        session.close();

        return ticket;
    }

    public void cancel(Long id) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Ticket ticket = session.get(Ticket.class, id);

        if (ticket != null && "ZAREZERWOWANY".equals(ticket.getStatus())) {
            Match match = ticket.getMatch();
            match.setAvailableTickets(match.getAvailableTickets() + ticket.getQuantity());

            ticket.setStatus("ANULOWANY");
        }

        transaction.commit();
        session.close();
    }
    public void cancelExpiredReservations() {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        LocalDateTime now = LocalDateTime.now();

        List<Ticket> expiredTickets = session
                .createQuery(
                        "from Ticket where status = :status and expiresAt < :now",
                        Ticket.class
                )
                .setParameter("status", "ZAREZERWOWANY")
                .setParameter("now", now)
                .getResultList();

        for (Ticket ticket : expiredTickets) {
            Match match = ticket.getMatch();

            if (match != null) {
                match.setAvailableTickets(
                        match.getAvailableTickets() + ticket.getQuantity()
                );
            }

            ticket.setStatus("ANULOWANY");
        }

        transaction.commit();
        session.close();
    }
}