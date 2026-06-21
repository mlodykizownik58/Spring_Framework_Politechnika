package pl.football.controller;

import org.springframework.web.bind.annotation.*;
import pl.football.model.Team;
import pl.football.service.TeamService;

import java.util.List;

@RestController
@RequestMapping("/api/teams")
@CrossOrigin(
        origins = "http://localhost:5173",
        methods = {
                RequestMethod.GET,
                RequestMethod.POST,
                RequestMethod.PUT,
                RequestMethod.DELETE
        }
)
public class TeamController {

    private final TeamService teamService;

    public TeamController(TeamService teamService) {
        this.teamService = teamService;
    }

    @GetMapping
    public List<Team> getTeams() {
        return teamService.findAll();
    }

    @PostMapping
    public Team addTeam(@RequestBody Team team) {
        return teamService.save(team);
    }

    @PutMapping("/{id}")
    public Team updateTeam(
            @PathVariable("id") Long id,
            @RequestBody Team team) {

        return teamService.update(id, team);
    }

    @DeleteMapping("/{id}")
    public void deleteTeam(@PathVariable("id") Long id) {
        teamService.delete(id);
    }
}