package pl.football.repository;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import pl.football.model.RegistrationToken;

@Repository
public class RegistrationTokenRepository {

    private final SessionFactory sessionFactory;

    public RegistrationTokenRepository(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    public RegistrationToken save(RegistrationToken token) {

        Session session = sessionFactory.openSession();
        Transaction transaction = session.beginTransaction();

        session.persist(token);

        transaction.commit();
        session.close();

        return token;
    }

    public RegistrationToken findByToken(String tokenValue) {

        Session session = sessionFactory.openSession();

        RegistrationToken token = session.createQuery(
                        "from RegistrationToken where token = :token",
                        RegistrationToken.class)
                .setParameter("token", tokenValue)
                .uniqueResult();

        session.close();

        return token;
    }
}