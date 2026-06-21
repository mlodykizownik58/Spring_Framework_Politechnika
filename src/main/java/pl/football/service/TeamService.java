package pl.football.service;

import org.springframework.stereotype.Service;
import pl.football.model.Team;
import pl.football.repository.TeamRepository;

import java.util.List;

@Service
public class TeamService {

    private final TeamRepository teamRepository;

    public TeamService(TeamRepository teamRepository) {
        this.teamRepository = teamRepository;
    }

    public List<Team> findAll() {
        return teamRepository.findAll();
    }

    public Team save(Team team) {
        return teamRepository.save(team);
    }

    public Team update(Long id, Team team) {
        return teamRepository.update(id, team);
    }

    public void delete(Long id) {
        teamRepository.delete(id);
    }
}