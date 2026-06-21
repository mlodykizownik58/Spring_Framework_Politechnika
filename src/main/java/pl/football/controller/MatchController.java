package pl.football.controller;

import org.springframework.web.bind.annotation.*;
import pl.football.model.Match;
import pl.football.service.MatchService;

import java.util.List;

@RestController
@RequestMapping("/api/matches")
@CrossOrigin(
        origins = "http://localhost:5173",
        methods = {
                RequestMethod.GET,
                RequestMethod.POST,
                RequestMethod.PUT,
                RequestMethod.DELETE
        }
)
public class MatchController {

    private final MatchService matchService;

    public MatchController(MatchService matchService) {
        this.matchService = matchService;
    }

    @GetMapping
    public List<Match> getMatches() {
        return matchService.findAll();
    }

    @PostMapping
    public Match addMatch(@RequestBody Match match) {
        return matchService.save(match);
    }

    @PutMapping("/{id}")
    public Match updateMatch(
            @PathVariable("id") Long id,
            @RequestBody Match match) {

        return matchService.update(id, match);
    }

    @DeleteMapping("/{id}")
    public void deleteMatch(@PathVariable("id") Long id) {
        matchService.delete(id);
    }
}