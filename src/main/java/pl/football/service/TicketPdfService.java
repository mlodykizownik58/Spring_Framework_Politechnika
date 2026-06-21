package pl.football.service;

import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import org.springframework.stereotype.Service;
import pl.football.model.Ticket;

import java.io.ByteArrayOutputStream;

@Service
public class TicketPdfService {

    public byte[] generateTicketPdf(Ticket ticket) {
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

        PdfWriter writer = new PdfWriter(outputStream);
        PdfDocument pdf = new PdfDocument(writer);
        Document document = new Document(pdf);

        document.add(new Paragraph("BILET NA MECZ").setBold().setFontSize(20));
        document.add(new Paragraph("Numer biletu: " + ticket.getId()));
        document.add(new Paragraph("Klient: " + ticket.getCustomerName()));
        document.add(new Paragraph("Email: " + ticket.getCustomerEmail()));
        document.add(new Paragraph("Liczba biletow: " + ticket.getQuantity()));
        document.add(new Paragraph("Cena laczna: " + ticket.getTotalPrice() + " zl"));
        document.add(new Paragraph("Status: " + ticket.getStatus()));

        if (ticket.getMatch() != null) {
            document.add(new Paragraph("Mecz: "
                    + ticket.getMatch().getHomeTeam().getName()
                    + " - "
                    + ticket.getMatch().getAwayTeam().getName()));

            document.add(new Paragraph("Data meczu: "
                    + ticket.getMatch().getMatchDate()));

            if (ticket.getMatch().getStadium() != null) {
                document.add(new Paragraph("Stadion: "
                        + ticket.getMatch().getStadium().getName()));
            }
        }

        document.close();

        return outputStream.toByteArray();
    }
}