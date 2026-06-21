package pl.football.service;

import org.springframework.stereotype.Service;
import pl.football.model.Ticket;
import pl.football.repository.TicketRepository;

import java.util.List;

@Service
public class TicketService {

    private final TicketRepository ticketRepository;

    public TicketService(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    public List<Ticket> findAll() {
        return ticketRepository.findAll();
    }

    public Ticket findById(Long id) {
        return ticketRepository.findById(id);
    }

    public Ticket save(Ticket ticket) {
        return ticketRepository.save(ticket);
    }

    public Ticket pay(Long id) {
        return ticketRepository.pay(id);
    }

    public void cancel(Long id) {
        ticketRepository.cancel(id);
    }
}