package pl.football.repository;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.stereotype.Repository;
import pl.football.model.Role;

@Repository
public class RoleRepository {

    private final SessionFactory sessionFactory;

    public RoleRepository(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }

    public Role findByName(String name) {
        Session session = sessionFactory.openSession();

        Role role = session.createQuery(
                        "from Role where name = :name",
                        Role.class)
                .setParameter("name", name)
                .uniqueResult();

        session.close();

        return role;
    }
}