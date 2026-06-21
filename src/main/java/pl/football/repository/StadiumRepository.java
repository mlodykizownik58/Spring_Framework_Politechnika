package pl.football.repository;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import pl.football.model.Stadium;

import java.util.List;

@Repository
public class StadiumRepository {

    private final SessionFactory sessionFactory;

    public StadiumRepository(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    public List<Stadium> findAll() {
        Session session = sessionFactory.openSession();

        List<Stadium> stadiums = session
                .createQuery("from Stadium", Stadium.class)
                .getResultList();

        session.close();
        return stadiums;
    }

    public Stadium findById(Long id) {
        Session session = sessionFactory.openSession();
        Stadium stadium = session.get(Stadium.class, id);
        session.close();
        return stadium;
    }

    public Stadium save(Stadium stadium) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        session.persist(stadium);

        transaction.commit();
        session.close();

        return stadium;
    }

    public Stadium update(Long id, Stadium updatedStadium) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        session.createMutationQuery(
                        "update Stadium s set s.name = :name, s.city = :city, s.capacity = :capacity where s.id = :id"
                )
                .setParameter("name", updatedStadium.getName())
                .setParameter("city", updatedStadium.getCity())
                .setParameter("capacity", updatedStadium.getCapacity())
                .setParameter("id", id)
                .executeUpdate();

        transaction.commit();

        Stadium stadium = session.get(Stadium.class, id);
        session.close();

        return stadium;
    }

    public void delete(Long id) {
        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        session.createMutationQuery(
                        "delete from Stadium s where s.id = :id"
                )
                .setParameter("id", id)
                .executeUpdate();

        transaction.commit();
        session.close();
    }
}