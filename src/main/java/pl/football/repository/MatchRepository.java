package pl.football.repository;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import pl.football.model.Match;
import pl.football.model.Stadium;
import pl.football.model.Team;

import java.util.List;

@Repository
public class MatchRepository {

    private final SessionFactory sessionFactory;

    public MatchRepository(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    public List<Match> findAll() {
        Session session = sessionFactory.openSession();

        List<Match> matches = session
                .createQuery("from Match", Match.class)
                .getResultList();

        session.close();
        return matches;
    }

    public Match save(Match match) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Long homeTeamId = match.getHomeTeam().getId();
        Long awayTeamId = match.getAwayTeam().getId();

        Team homeTeam = session.get(Team.class, homeTeamId);
        Team awayTeam = session.get(Team.class, awayTeamId);

        Stadium stadium = homeTeam.getHomeStadium();

        match.setHomeTeam(homeTeam);
        match.setAwayTeam(awayTeam);
        match.setStadium(stadium);

        if (match.getStatus() == null || match.getStatus().isBlank()) {
            match.setStatus("PLANNED");
        }

        session.persist(match);

        transaction.commit();
        session.close();

        return match;
    }

    public Match update(Long id, Match updatedMatch) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Match match = session.get(Match.class, id);

        if (match != null) {
            Long homeTeamId = updatedMatch.getHomeTeam().getId();
            Long awayTeamId = updatedMatch.getAwayTeam().getId();

            Team homeTeam = session.get(Team.class, homeTeamId);
            Team awayTeam = session.get(Team.class, awayTeamId);

            Stadium stadium = homeTeam.getHomeStadium();

            match.setHomeTeam(homeTeam);
            match.setAwayTeam(awayTeam);
            match.setStadium(stadium);
            match.setMatchDate(updatedMatch.getMatchDate());
            match.setTicketPrice(updatedMatch.getTicketPrice());
            match.setAvailableTickets(updatedMatch.getAvailableTickets());
            match.setStatus(updatedMatch.getStatus());
            match.setHomeScore(updatedMatch.getHomeScore());
            match.setAwayScore(updatedMatch.getAwayScore());
        }

        transaction.commit();
        session.close();

        return match;
    }

    public void delete(Long id) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Match match = session.get(Match.class, id);

        if (match != null) {
            session.remove(match);
        }

        transaction.commit();
        session.close();
    }
}