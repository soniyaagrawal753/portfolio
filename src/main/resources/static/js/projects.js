/* =========================================
   SONIYA AGRAWAL — PROJECT DETAILS MODAL
   Interactive UI Gallery + README.md Viewer
   ========================================= */

const PROJECT_DATA = {
    "multi-agent-testing": {
        category: "01 · MULTI-AGENT AI SYSTEM",
        title: "AI Multi-Agent Software Testing System",
        subtitle: "Autonomous QA pipeline using LangChain, LangGraph, Gemini API, FastAPI & Pytest.",
        tags: ["Python", "LangChain", "LangGraph", "Gemini API", "FastAPI", "Pytest"],
        github: "https://github.com/soniyaagrawal753",
        githubLabel: "View GitHub Profile ↗",
        images: [
            {
                src: "/images/projects/testing-ui.jpg",
                caption: "Multi-Agent QA Studio — LangGraph pipeline orchestrating Requirement, Test Gen, Pytest Runner, and Failure Analysis agents."
            }
        ],
        readme: {
            tagline: "A multi-agent AI system built to automate software testing, test case generation, execution, and structured bug reporting.",
            features: [
                { name: "Requirement Analysis Agent", desc: "Parses specifications and identifies testable scenarios and edge cases automatically." },
                { name: "Test Case Generation Agent", desc: "Synthesizes executable Pytest suites aligned with functional requirements." },
                { name: "LangGraph State Orchestration", desc: "Coordinates specialized agents with persistent state management and conditional routing." },
                { name: "Automated Execution & Triage", desc: "Runs generated tests via Pytest and captures tracebacks, assertions, and runtime metrics." },
                { name: "Gemini Failure Analysis", desc: "Explains root causes and outputs structured, developer-ready testing & bug reports." }
            ],
            stack: {
                "Language": "Python",
                "AI Orchestration": "LangChain, LangGraph",
                "LLM API": "Google Gemini API",
                "Backend & Testing": "FastAPI, Pytest"
            },
            structure: `multi-agent-testing/
├── agents/
│   ├── requirement_agent.py
│   ├── test_generator_agent.py
│   ├── execution_agent.py
│   └── failure_analysis_agent.py
├── graph/
│   └── testing_workflow.py   # LangGraph conditional state machine
├── api/
│   └── main.py               # FastAPI endpoints
└── reports/                  # Structured QA & bug reports`,
            steps: [
                "Install Python dependencies and configure your Gemini API key locally as an environment variable.",
                "Start the FastAPI backend server to expose the testing workflow endpoints.",
                "Submit a requirement spec or feature module to trigger the LangGraph agent pipeline.",
                "Inspect Pytest execution logs and the structured AI bug analysis report."
            ],
            note: "All API keys are kept outside version control via local environment variables."
        }
    },

    "placement-automation": {
        category: "02 · AI AUTOMATION & INTEGRATIONS",
        title: "AI Placement Automation System",
        subtitle: "End-to-end campus recruitment automation powered by AI Agents, MCP, ViaSocket & Google Workspace APIs.",
        tags: ["Python", "AI Agents", "MCP", "ViaSocket", "Google Workspace APIs"],
        github: "https://github.com/soniyaagrawal753",
        githubLabel: "View GitHub Profile ↗",
        images: [
            {
                src: "/images/projects/placement-ui.jpg",
                caption: "Workflow canvas connecting Google Forms, Google Sheets, MCP AI Screening Agent, ViaSocket triggers, and automated Gmail updates."
            }
        ],
        readme: {
            tagline: "An AI-powered workflow automation platform that streamlines student registration, eligibility screening, and campus placement communication.",
            features: [
                { name: "Automated Registration Sync", desc: "Collects student details directly through Google Forms and structures them in Google Sheets." },
                { name: "AI Eligibility Screening", desc: "Evaluates candidate records against drive criteria using AI agents connected via MCP." },
                { name: "ViaSocket Event Triggers", desc: "Bridges workspace events and APIs for real-time, zero-manual-intervention workflows." },
                { name: "Automated Gmail Notifications", desc: "Sends personalized shortlisting, schedule, and placement updates automatically." },
                { name: "Reduced Admin Overhead", desc: "Replaces repetitive spreadsheet filtering and bulk emailing with reliable automation." }
            ],
            stack: {
                "Language": "Python",
                "AI & Protocols": "AI Agents, Model Context Protocol (MCP)",
                "Automation": "ViaSocket",
                "Workspace APIs": "Google Forms, Google Sheets, Gmail APIs"
            },
            structure: `ai-placement-automation/
├── mcp_tools/
│   ├── sheets_tool.py
│   └── gmail_tool.py
├── workflows/
│   ├── screening_agent.py
│   └── notification_pipeline.py
├── config/
│   └── eligibility_rules.json
└── app.py`,
            steps: [
                "Connect Google Workspace OAuth credentials for Forms, Sheets, and Gmail locally.",
                "Configure ViaSocket webhook triggers pointing to the automation workflow.",
                "Define drive eligibility criteria for the AI screening agent.",
                "New form submissions automatically validate, update records, and dispatch emails."
            ],
            note: "Built to minimize manual administrative effort and improve campus recruitment coordination."
        }
    },

    "isl-converter": {
        category: "03 · MULTIMODAL GENERATIVE AI",
        title: "ISL Converter",
        subtitle: "AI-powered Indian Sign Language video interpretation — research paper presented at AVDHARAN 2026 (ICTDTS3F).",
        tags: ["Python", "Gradio", "FastAPI", "Gemini API", "Uvicorn"],
        github: "https://github.com/soniyaagrawal753",
        githubLabel: "View GitHub Profile ↗",
        images: [
            {
                src: "/images/projects/isl-app-live.jpg",
                caption: "Live Gradio App (ISL Sign Language Interpreter) — Upload a 10–15 second ISL video and get accurate interpretation via Gemini API."
            },
            {
                src: "/images/projects/isl-smart-watch.jpg",
                caption: "ISL Smart Watch (Future Concept) — Wearable two-way communication device supporting ISL to text/speech, avatar output, and wall projection."
            }
        ],
        readme: {
            tagline: "A multimodal Generative AI application that interprets uploaded Indian Sign Language (ISL) videos into clear, meaningful text.",
            features: [
                { name: "Video Upload Interface", desc: "Clean, accessible Gradio web interface for uploading and previewing ISL video clips." },
                { name: "FastAPI + Uvicorn Backend", desc: "Asynchronous Python API handling video processing and structured model responses." },
                { name: "Multimodal Gemini Interpretation", desc: "Leverages Google's Gemini API to analyze visual hand gestures and contextual cues." },
                { name: "Research Publication", desc: "Presented as 'AI-Based Indian Sign Language Video Interpretation Using Multimodal Generative AI' at AVDHARAN 2026 (ICTDTS3F)." }
            ],
            stack: {
                "Language": "Python",
                "Frontend UI": "Gradio",
                "Backend API": "FastAPI, Uvicorn",
                "AI Model": "Google Gemini API (Multimodal)"
            },
            structure: `isl-converter/
├── backend/
│   ├── main.py               # FastAPI + Uvicorn server
│   └── gemini_service.py     # Multimodal video interpretation
├── frontend/
│   └── app.py                # Gradio UI
├── requirements.txt
└── README.md`,
            steps: [
                "Install dependencies from requirements.txt and set GEMINI_API_KEY in your environment.",
                "Run the FastAPI backend using Uvicorn (e.g., uvicorn backend.main:app --reload).",
                "Launch the Gradio frontend interface to upload an Indian Sign Language video.",
                "View the generated English interpretation returned by the multimodal AI pipeline."
            ],
            note: "Certificate of Paper Presentation at AVDHARAN 2026 is available in the Certifications section below."
        }
    },

    "foodiehub": {
        category: "04 · FULL-STACK SPRING BOOT PLATFORM",
        title: "FoodieHub — Online Food Ordering Platform",
        subtitle: "Pure-vegetarian food ordering platform with JWT auth, role-based dashboards, Razorpay payments, WhatsApp updates & AI chatbot.",
        tags: ["Java 23", "Spring Boot", "Spring Security", "JWT", "Thymeleaf", "MySQL", "Razorpay", "WhatsApp API", "OpenAI API"],
        github: "https://github.com/soniyaagrawal753/Foodiehub-",
        githubLabel: "View on GitHub ↗",
        images: [
            {
                src: "/images/projects/foodiehub-home.jpg",
                caption: "Customer Home & Discovery — Pure vegetarian restaurants, cuisine cards (South Indian, Indian, Italian, Healthy), and multi-city delivery."
            },
            {
                src: "/images/projects/foodiehub-menu-cart.jpg",
                caption: "Menu, Cart & Checkout — Vegetarian dish browsing, live cart quantity controls, Razorpay payment gateway, and WhatsApp order alerts."
            },
            {
                src: "/images/projects/foodiehub-admin.jpg",
                caption: "Admin & Restaurant Owner Dashboard — KPIs, order management, restaurant/menu controls, user administration, and FoodieHub AI chatbot."
            }
        ],
        readme: {
            tagline: "A full-stack online food ordering platform developed using Java, Spring Boot, Thymeleaf, and MySQL — featuring restaurant management, secure JWT auth, Razorpay payments, WhatsApp order notifications, and an AI chatbot.",
            features: [
                { name: "User Authentication", desc: "Secure registration and login powered by Spring Security and JWT tokens." },
                { name: "Role-Based Access Control", desc: "Dedicated workflows & dashboards for Admin, Customers, and Restaurant Owners." },
                { name: "Restaurant & Food Management", desc: "Explore restaurants, filter cuisines/cities, and manage menus and food items." },
                { name: "Shopping Cart & Order Tracking", desc: "Add, update, and remove items, place orders, and follow order status live." },
                { name: "Razorpay Online Payments", desc: "Integrated payment gateway with webhook verification." },
                { name: "WhatsApp Cloud API Alerts", desc: "Real-time order updates delivered straight through WhatsApp." },
                { name: "AI Chatbot Integration", desc: "OpenAI-powered assistant helping users navigate dishes and ordering." },
                { name: "Admin Dashboard", desc: "Centralized management for users, restaurants, menus, payments, and orders." }
            ],
            stack: {
                "Backend": "Java 23, Spring Boot, Spring Security, Spring Data JPA, Hibernate, Maven",
                "Frontend": "HTML, CSS, Thymeleaf",
                "Database": "MySQL 8.0+",
                "APIs & Integrations": "Razorpay Payment Gateway, WhatsApp Cloud API, OpenAI API",
                "Tools": "IntelliJ IDEA / VS Code, MySQL Workbench, Git & GitHub, Postman"
            },
            structure: `FoodieHub/
├── src/
│   ├── main/
│   │   ├── java/com/example/foodiehub/
│   │   │   ├── config/       # Security, JWT, Exception handling, Seeder
│   │   │   ├── controller/   # Admin, Auth, Cart, Chatbot, Order, Payment, WhatsApp
│   │   │   ├── dto/
│   │   │   ├── entity/
│   │   │   ├── enums/
│   │   │   ├── exception/
│   │   │   ├── repository/
│   │   │   ├── service/
│   │   │   └── web/
│   │   └── resources/
│   │       ├── static/
│   │       ├── templates/    # Customer, Owner & Admin Thymeleaf views
│   │       └── application.properties
│   └── test/
├── Dockerfile
├── pom.xml
├── mvnw / mvnw.cmd
└── README.md`,
            steps: [
                "git clone https://github.com/soniyaagrawal753/Foodiehub-.git && cd Foodiehub-",
                "Create MySQL database: CREATE DATABASE foodiehub;",
                "Configure local env vars: DB_URL, DB_USERNAME, DB_PASSWORD, JWT_SECRET, OPENAI_API_KEY, WHATSAPP_*, RAZORPAY_*.",
                "Run with Maven Wrapper: mvnw.cmd spring-boot:run (Windows) or mvn spring-boot:run.",
                "Open http://localhost:8080 in your browser."
            ],
            note: "Security: Spring Security + JWT authorization, RBAC, webhook signature verification, and all sensitive API keys kept outside Git."
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("projectModal");
    if (!modal) return;

    const backdrop = document.getElementById("pmBackdrop");
    const closeBtn = document.getElementById("pmClose");
    const pmCategory = document.getElementById("pmCategory");
    const pmTitle = document.getElementById("pmTitle");
    const pmSubtitle = document.getElementById("pmSubtitle");
    const pmTags = document.getElementById("pmTags");
    const pmGithub = document.getElementById("pmGithub");

    const tabBtns = modal.querySelectorAll(".pm-tab");
    const panelGallery = document.getElementById("pmPanelGallery");
    const panelReadme = document.getElementById("pmPanelReadme");

    const slideImg = document.getElementById("pmSlideImg");
    const slideCaption = document.getElementById("pmSlideCaption");
    const slideCounter = document.getElementById("pmSlideCounter");
    const prevBtn = document.getElementById("pmPrev");
    const nextBtn = document.getElementById("pmNext");
    const thumbsWrap = document.getElementById("pmThumbs");
    const readmeBody = document.getElementById("pmReadmeBody");

    let activeProject = null;
    let slideIndex = 0;
    let lastFocused = null;

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function setTab(tabName) {
        tabBtns.forEach(btn => {
            const isActive = btn.dataset.tab === tabName;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-selected", String(isActive));
        });
        panelGallery.hidden = tabName !== "gallery";
        panelReadme.hidden = tabName !== "readme";
    }

    function renderSlide() {
        if (!activeProject || !activeProject.images.length) return;
        const imgs = activeProject.images;
        slideIndex = (slideIndex + imgs.length) % imgs.length;
        const current = imgs[slideIndex];

        slideImg.src = current.src;
        slideImg.alt = `${activeProject.title} — ${current.caption}`;
        slideCaption.textContent = current.caption;
        slideCounter.textContent = `${slideIndex + 1} / ${imgs.length}`;

        const single = imgs.length <= 1;
        prevBtn.hidden = single;
        nextBtn.hidden = single;
        thumbsWrap.hidden = single;

        thumbsWrap.querySelectorAll(".pm-thumb").forEach((t, i) => {
            t.classList.toggle("active", i === slideIndex);
        });
    }

    function buildReadme(proj) {
        const r = proj.readme;
        const featuresHtml = r.features.map(f =>
            `<li><strong>${escapeHtml(f.name)}:</strong> ${escapeHtml(f.desc)}</li>`
        ).join("");

        const stackRows = Object.entries(r.stack).map(([k, v]) =>
            `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`
        ).join("");

        const stepsHtml = r.steps.map(s =>
            `<li>${escapeHtml(s)}</li>`
        ).join("");

        return `
            <div class="rm-doc">
                <div class="rm-badge-line">
                    <span class="rm-file-pill">📄 README.md</span>
                    <span class="rm-repo-note">${escapeHtml(proj.title)}</span>
                </div>
                <p class="rm-lead">${escapeHtml(r.tagline)}</p>

                <h4>🚀 Key Features</h4>
                <ul class="rm-list">${featuresHtml}</ul>

                <h4>🛠️ Technologies Used</h4>
                <div class="rm-table-wrap">
                    <table class="rm-table">
                        <tbody>${stackRows}</tbody>
                    </table>
                </div>

                <h4>📂 Project Structure</h4>
                <pre class="rm-code"><code>${escapeHtml(r.structure)}</code></pre>

                <h4>⚙️ Quick Start</h4>
                <ol class="rm-steps">${stepsHtml}</ol>

                <div class="rm-note">
                    <strong>🔐 Note:</strong> ${escapeHtml(r.note)}
                </div>
            </div>
        `;
    }

    function openProjectModal(projectId, defaultTab = "gallery") {
        const proj = PROJECT_DATA[projectId];
        if (!proj) return;

        lastFocused = document.activeElement;
        activeProject = proj;
        slideIndex = 0;

        pmCategory.textContent = proj.category;
        pmTitle.textContent = proj.title;
        pmSubtitle.textContent = proj.subtitle;
        pmTags.innerHTML = proj.tags.map(t => `<span>${escapeHtml(t)}</span>`).join("");
        pmGithub.href = proj.github;
        pmGithub.textContent = proj.githubLabel || "View on GitHub ↗";

        thumbsWrap.innerHTML = proj.images.map((img, i) => `
            <button type="button" class="pm-thumb${i === 0 ? " active" : ""}" data-idx="${i}" aria-label="Show screenshot ${i + 1}">
                <img src="${img.src}" alt="Preview ${i + 1}">
            </button>
        `).join("");

        thumbsWrap.querySelectorAll(".pm-thumb").forEach(btn => {
            btn.addEventListener("click", () => {
                slideIndex = Number(btn.dataset.idx);
                renderSlide();
            });
        });

        readmeBody.innerHTML = buildReadme(proj);
        renderSlide();
        setTab(defaultTab);

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastFocused) lastFocused.focus();
    }

    // Bind project card triggers
    document.querySelectorAll("[data-project-id]").forEach(card => {
        card.addEventListener("click", (e) => {
            const tabOverride = e.target.closest("[data-open-tab]")?.dataset.openTab || "gallery";
            openProjectModal(card.dataset.projectId, tabOverride);
        });
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openProjectModal(card.dataset.projectId, "gallery");
            }
        });
    });

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => setTab(btn.dataset.tab));
    });

    prevBtn.addEventListener("click", () => { slideIndex -= 1; renderSlide(); });
    nextBtn.addEventListener("click", () => { slideIndex += 1; renderSlide(); });
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
        if (!modal.classList.contains("open")) return;
        if (e.key === "Escape") closeModal();
        if (!panelGallery.hidden && activeProject?.images.length > 1) {
            if (e.key === "ArrowRight") { slideIndex += 1; renderSlide(); }
            if (e.key === "ArrowLeft") { slideIndex -= 1; renderSlide(); }
        }
    });
});
