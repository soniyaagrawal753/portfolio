package com.example.portfolio.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("name", "Soniya Agrawal");
        model.addAttribute("firstName", "Soniya");
        model.addAttribute("lastName", "Agrawal");
        model.addAttribute("headline", "Software Developer — Aspiring AI Engineer");
        model.addAttribute("email", "soniyaagrawal753@gmail.com");
        model.addAttribute("phone", "+91-7611105594");
        model.addAttribute("location", "Indore, MP");
        return "index";
    }
}