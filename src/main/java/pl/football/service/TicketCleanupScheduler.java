package pl.football.service;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import pl.football.repository.TicketRepository;

@Service
public class TicketCleanupScheduler {

    private final TicketRepository ticketRepository;

    public TicketCleanupScheduler(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    @Scheduled(fixedRate = 30000)
    public void cancelExpiredTickets() {
        ticketRepository.cancelExpiredReservations();
    }
}
