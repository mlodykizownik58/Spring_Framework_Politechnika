package pl.football.service;

import org.springframework.stereotype.Service;
import pl.football.model.Match;
import pl.football.repository.MatchRepository;

import java.util.List;

@Service
public class MatchService {

    private final MatchRepository matchRepository;

    public MatchService(MatchRepository matchRepository) {
        this.matchRepository = matchRepository;
    }

    public List<Match> findAll() {
        return matchRepository.findAll();
    }

    public Match save(Match match) {
        return matchRepository.save(match);
    }

    public Match update(Long id, Match match) {
        return matchRepository.update(id, match);
    }

    public void delete(Long id) {
        matchRepository.delete(id);
    }
}