package pl.football.controller;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pl.football.model.Ticket;
import pl.football.service.TicketPdfService;
import pl.football.service.TicketService;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(
        origins = "http://localhost:5173",
        methods = {
                RequestMethod.GET,
                RequestMethod.POST,
                RequestMethod.PUT,
                RequestMethod.DELETE
        }
)
public class TicketController {

    private final TicketService ticketService;
    private final TicketPdfService ticketPdfService;

    public TicketController(
            TicketService ticketService,
            TicketPdfService ticketPdfService) {

        this.ticketService = ticketService;
        this.ticketPdfService = ticketPdfService;
    }

    @GetMapping
    public List<Ticket> getTickets() {
        return ticketService.findAll();
    }

    @PostMapping
    public Ticket addTicket(@RequestBody Ticket ticket) {
        return ticketService.save(ticket);
    }

    @PutMapping("/{id}/pay")
    public Ticket payTicket(@PathVariable("id") Long id) {
        return ticketService.pay(id);
    }

    @DeleteMapping("/{id}")
    public void cancelTicket(@PathVariable("id") Long id) {
        ticketService.cancel(id);
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadTicketPdf(@PathVariable("id") Long id) {
        Ticket ticket = ticketService.findById(id);

        if (ticket == null) {
            throw new RuntimeException("Bilet nie istnieje.");
        }

        if (!"OPLACONY".equals(ticket.getStatus())) {
            throw new RuntimeException("PDF można pobrać tylko dla opłaconego biletu.");
        }

        byte[] pdf = ticketPdfService.generateTicketPdf(ticket);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=bilet-" + id + ".pdf"
                )
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}