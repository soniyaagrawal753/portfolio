package com.example.portfolio.contact;

import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class ContactController {
    private final ContactRepository repository;
    private final EmailService email;

    public ContactController(ContactRepository repository, EmailService email) {
        this.email = email;
        this.repository = repository;
    }

    @PostMapping("/contact")
    public String save(@Valid @ModelAttribute ContactRequest request,
                       BindingResult errors, RedirectAttributes redirect) {
        if (errors.hasErrors()) {
            redirect.addFlashAttribute("notice", "Please check your details and try again.");
            redirect.addFlashAttribute("noticeType", "error");
        } else {
            ContactMessage m = new ContactMessage(
                    request.name().trim(),
                    request.email().trim(),
                    request.message().trim()
            );
            repository.save(m);
            email.send(m);
            redirect.addFlashAttribute("notice", "Thank you, " + m.getName() + "! Your message was received.");
            redirect.addFlashAttribute("noticeType", "success");
        }
        return "redirect:/#contact";
    }
}