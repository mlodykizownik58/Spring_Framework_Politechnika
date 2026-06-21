package pl.football.controller;

import org.springframework.web.bind.annotation.*;
import pl.football.model.Stadium;
import pl.football.service.StadiumService;

import java.util.List;

@RestController
@RequestMapping("/api/stadiums")
@CrossOrigin(
        origins = "http://localhost:5173",
        methods = {
                RequestMethod.GET,
                RequestMethod.POST,
                RequestMethod.PUT,
                RequestMethod.DELETE
        }
)
public class StadiumController {

    private final StadiumService stadiumService;

    public StadiumController(StadiumService stadiumService) {
        this.stadiumService = stadiumService;
    }

    @GetMapping
    public List<Stadium> getStadiums() {
        return stadiumService.findAll();
    }

    @PostMapping
    public Stadium addStadium(@RequestBody Stadium stadium) {
        return stadiumService.save(stadium);
    }

    @PutMapping("/{id}")
    public Stadium updateStadium(@PathVariable("id") Long id, @RequestBody Stadium stadium) {
        return stadiumService.update(id, stadium);
    }

    @DeleteMapping("/{id}")
    public void deleteStadium(@PathVariable("id") Long id) {
        stadiumService.delete(id);
    }
}