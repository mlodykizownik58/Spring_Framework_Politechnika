package pl.football.service;

import org.springframework.stereotype.Service;
import pl.football.model.Stadium;
import pl.football.repository.StadiumRepository;

import java.util.List;

@Service
public class StadiumService {

    private final StadiumRepository stadiumRepository;

    public StadiumService(StadiumRepository stadiumRepository) {
        this.stadiumRepository = stadiumRepository;
    }

    public List<Stadium> findAll() {
        return stadiumRepository.findAll();
    }

    public Stadium findById(Long id) {
        return stadiumRepository.findById(id);
    }

    public Stadium save(Stadium stadium) {
        return stadiumRepository.save(stadium);
    }

    public Stadium update(Long id, Stadium stadium) {
        return stadiumRepository.update(id, stadium);
    }

    public void delete(Long id) {
        stadiumRepository.delete(id);
    }
}