package pl.football.repository;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import pl.football.model.User;

@Repository
public class UserRepository {

    private final SessionFactory sessionFactory;

    public UserRepository(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    public User save(User user) {

        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        session.persist(user);

        transaction.commit();
        session.close();

        return user;
    }

    public User findByEmail(String email) {

        Session session = sessionFactory.openSession();

        User user = session.createQuery(
                        "from User where email = :email",
                        User.class)
                .setParameter("email", email)
                .uniqueResult();

        session.close();

        return user;
    }

    public User findById(Long id) {

        Session session = sessionFactory.openSession();

        User user = session.get(User.class, id);

        session.close();

        return user;
    }

    public User update(User user) {

        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        session.merge(user);

        transaction.commit();
        session.close();

        return user;
    }
}