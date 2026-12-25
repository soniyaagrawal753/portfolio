# Soniya Agrawal — Personal Portfolio

A bright, interactive, fully animated personal portfolio web application built with **Java 21**, **Spring Boot**, **Thymeleaf**, **MySQL**, **GSAP**, and the **Web Speech API**.

## Features

- **Interactive Hero with Moving 3D Avatar** — Custom animated 3D avatar with mouse-tracking parallax, floating tech chips, live speech bubble captions, and a voice-synthesized introduction (`Hear My Intro`).
- **About & Education Timeline** — Real campus portrait with layered animated frames, shimmer hover effect, bio, and complete academic timeline.
- **Interactive Tech Stack** — Filterable skill cards across *Languages*, *Frameworks & APIs*, *AI & Automation*, and *Web & Tools* plus a smooth marquee ribbon.
- **Alternating Project Showcases** — Full-width alternating Left/Right layout with custom live animated UI windows, glowing bottom highlights, and an interactive **UI Gallery + `README.md` modal** for:
  1. AI Multi-Agent Software Testing System
  2. AI Placement Automation System
  3. ISL Converter (AVDHARAN 2026 research paper)
  4. FoodieHub Platform
- **Community & Volunteering** — Showcasing **CNCF / Cloud Native Indore**, **PyData Community Indore**, and **Campus Placement Volunteer** roles with fullscreen lightbox previews.
- **Certifications & Achievements** — Fullscreen zoomable certificates for NPTEL Cloud Computing (Elite + Silver), NPTEL Human Behavior (Elite), AVDHARAN 2026 (ICTDTS3F), Walkover AI Agents/MCP Workshop, and Science Club 2nd Position.
- **Contact Form (MySQL + Async Email)** — Spring Boot validated form saving messages to MySQL with asynchronous Gmail SMTP notifications.

## Tech Stack

- **Backend:** Java 21, Spring Boot 4, Spring MVC, Spring Data JPA, Hibernate, Jakarta Validation, JavaMail
- **Frontend:** Thymeleaf, HTML5, CSS3, JavaScript, GSAP + ScrollTrigger, Canvas Particles, Web Speech API
- **Database:** MySQL

## Running Locally

### Prerequisites
- Java 21+
- MySQL 8+

### Environment Variables
Set these before running (never commit real passwords or app keys):

| Variable | Description |
|---|---|
| `DB_URL` | Optional JDBC URL (defaults to `jdbc:mysql://localhost:3306/portfolio?createDatabaseIfNotExist=true`) |
| `DB_USERNAME` | MySQL username (defaults to `root`) |
| `DB_PASSWORD` | MySQL password |
| `MAIL_USERNAME` | Gmail address for notifications |
| `MAIL_PASSWORD` | Gmail App Password |

### Start the App

On Windows PowerShell:
```powershell
$env:DB_PASSWORD="your-mysql-password"
$env:MAIL_PASSWORD="your-gmail-app-password"
.\mvnw.cmd spring-boot:run
```

Then open: `http://localhost:8080`
