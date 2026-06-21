package pl.football.repository;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import pl.football.model.Stadium;
import pl.football.model.Team;

import java.util.List;

@Repository
public class TeamRepository {

    private final SessionFactory sessionFactory;

    public TeamRepository(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    public List<Team> findAll() {
        Session session = sessionFactory.openSession();

        List<Team> teams = session
                .createQuery("from Team", Team.class)
                .getResultList();

        session.close();
        return teams;
    }

    public Team save(Team team) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Long stadiumId = team.getHomeStadium().getId();
        Stadium stadium = session.get(Stadium.class, stadiumId);
        team.setHomeStadium(stadium);

        session.persist(team);

        transaction.commit();
        session.close();

        return team;
    }

    public Team update(Long id, Team updatedTeam) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Team team = session.get(Team.class, id);

        if (team != null) {
            Long stadiumId = updatedTeam.getHomeStadium().getId();
            Stadium stadium = session.get(Stadium.class, stadiumId);

            team.setName(updatedTeam.getName());
            team.setCity(updatedTeam.getCity());
            team.setFoundedYear(updatedTeam.getFoundedYear());
            team.setHomeStadium(stadium);
        }

        transaction.commit();
        session.close();

        return team;
    }

    public void delete(Long id) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        Team team = session.get(Team.class, id);

        if (team != null) {
            session.remove(team);
        }

        transaction.commit();
        session.close();
    }
}