/* =========================================
   SONIYA AGRAWAL — INTERACTIVE 3D AVATAR
   Speech Synthesis + Motion + Live Captions
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const voiceBtn = document.getElementById("voiceBtn");
    const replayBtn = document.getElementById("replayBtn");
    const voiceIcon = document.getElementById("voiceIcon");
    const voiceText = document.getElementById("voiceText");
    const avatarMessage = document.getElementById("avatarMessage");
    const bubbleState = document.getElementById("bubbleState");
    const speechBubble = document.getElementById("speechBubble");
    const voiceBars = document.getElementById("voiceBars");
    const avatarStage = document.getElementById("heroAvatarStage");
    const avatarMotion = document.getElementById("avatarMotion");
    const avatarParallax = document.getElementById("avatarParallax");
    const avatarRipple = document.getElementById("avatarRipple");

    if (!voiceBtn) return;

    const scriptLines = [
        {
            speak: "Hi there! I'm Soniya Agrawal, a Software Developer and aspiring AI Engineer!",
            display: "Hi there! 👋 I'm Soniya Agrawal — Software Developer & Aspiring AI Engineer!"
        },
        {
            speak: "I'm a final-year B.Tech Computer Science student at Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore.",
            display: "Final-year B.Tech CSE student at SVVV, Indore 🎓"
        },
        {
            speak: "I build AI-powered applications and workflow automation using Python, FastAPI, LangChain, LangGraph, Gemini API, and MCP.",
            display: "Python · FastAPI · LangGraph · Gemini API · MCP 🚀"
        },
        {
            speak: "My projects include an AI Multi-Agent Software Testing System, an AI Placement Automation System, and ISL Converter — which I presented at AVDHARAN 2026!",
            display: "Multi-Agent Testing, Placement Automation & ISL Converter ✨"
        },
        {
            speak: "I also volunteer with Campus Placement, PyData Indore, and CNCF Cloud Native Indore, and won second place in the Science Club Presentation Competition. Scroll down to explore!",
            display: "Campus, PyData & CNCF volunteer · Scroll to explore! 💙"
        }
    ];

    const speechSupported = "speechSynthesis" in window;
    let isSpeaking = false;
    let currentUtterance = null;
    let selectedVoice = null;
    let fallbackTimer = null;

    function loadVoices() {
        if (!speechSupported) return;
        const voices = window.speechSynthesis.getVoices();
        // Prefer natural female English voices (India first, then UK/US)
        const prefer = (list) =>
            list.find(v => /neerja|heera|veena|raveena|female|zira|samantha|victoria|karen|aria|jenny|sonia|natasha|google uk english female/i.test(v.name)) ||
            list[0];

        const enIN = voices.filter(v => /^en[-_]IN/i.test(v.lang));
        const enGB = voices.filter(v => /^en[-_]GB/i.test(v.lang));
        const enUS = voices.filter(v => /^en[-_]US/i.test(v.lang));
        const enAny = voices.filter(v => /^en/i.test(v.lang));

        selectedVoice =
            (enIN.length && prefer(enIN)) ||
            (enGB.length && prefer(enGB)) ||
            (enUS.length && prefer(enUS)) ||
            (enAny.length && prefer(enAny)) ||
            voices[0] ||
            null;
    }

    if (speechSupported) {
        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    function setBubble(text, stateLabel) {
        if (avatarMessage) {
            avatarMessage.classList.remove("text-pop");
            void avatarMessage.offsetWidth;
            avatarMessage.textContent = text;
            avatarMessage.classList.add("text-pop");
        }
        if (bubbleState && stateLabel) {
            bubbleState.textContent = stateLabel;
        }
    }

    function setSpeakingUI(active) {
        isSpeaking = active;
        voiceBtn.setAttribute("aria-pressed", String(active));
        if (voiceIcon) voiceIcon.textContent = active ? "■" : "▶";
        if (voiceText) voiceText.textContent = active ? "Stop Intro" : "Hear My Intro";
        if (voiceBars) voiceBars.classList.toggle("active", active);
        if (speechBubble) speechBubble.classList.toggle("is-speaking", active);
        if (avatarMotion) avatarMotion.classList.toggle("is-talking", active);
        if (avatarRipple) avatarRipple.classList.toggle("is-active", active);
        if (replayBtn) replayBtn.hidden = !active && bubbleState?.textContent !== "DONE";
    }

    function stopIntro(resetMessage = true) {
        if (fallbackTimer) {
            clearTimeout(fallbackTimer);
            fallbackTimer = null;
        }
        if (speechSupported) {
            window.speechSynthesis.cancel();
        }
        currentUtterance = null;
        setSpeakingUI(false);
        if (resetMessage) {
            setBubble("Hey there! 👋 Click Hear My Intro and I'll introduce myself!", "READY");
            if (replayBtn) replayBtn.hidden = true;
        }
    }

    function playFallbackCaptions(index) {
        if (!isSpeaking || index >= scriptLines.length) {
            setSpeakingUI(false);
            setBubble("Thanks for visiting! Scroll down to explore my work ✨", "DONE");
            if (replayBtn) replayBtn.hidden = false;
            return;
        }
        setBubble(scriptLines[index].display, `LIVE · ${index + 1}/${scriptLines.length}`);
        fallbackTimer = setTimeout(() => playFallbackCaptions(index + 1), 3200);
    }

    function speakLine(index) {
        if (!isSpeaking || index >= scriptLines.length) {
            setSpeakingUI(false);
            setBubble("Thanks for visiting! Scroll down to explore my work ✨", "DONE");
            if (replayBtn) replayBtn.hidden = false;
            return;
        }

        const line = scriptLines[index];
        const utterance = new SpeechSynthesisUtterance(line.speak);
        currentUtterance = utterance;
        utterance.lang = selectedVoice?.lang || "en-IN";
        utterance.rate = 0.96;
        utterance.pitch = 1.08;
        utterance.volume = 1;
        if (selectedVoice) utterance.voice = selectedVoice;

        setBubble(line.display, `LIVE · ${index + 1}/${scriptLines.length}`);

        utterance.onend = () => {
            if (currentUtterance === utterance && isSpeaking) {
                speakLine(index + 1);
            }
        };

        utterance.onerror = (event) => {
            if (event.error === "canceled" || event.error === "interrupted") return;
            // Smoothly continue with animated visual captions if audio fails
            playFallbackCaptions(index);
        };

        window.speechSynthesis.speak(utterance);
    }

    function startIntro() {
        stopIntro(false);
        setSpeakingUI(true);
        if (replayBtn) replayBtn.hidden = true;

        if (!speechSupported) {
            playFallbackCaptions(0);
            return;
        }
        try {
            window.speechSynthesis.cancel();
            speakLine(0);
        } catch {
            playFallbackCaptions(0);
        }
    }

    voiceBtn.addEventListener("click", () => {
        if (isSpeaking) {
            stopIntro(true);
        } else {
            startIntro();
        }
    });

    if (replayBtn) {
        replayBtn.addEventListener("click", startIntro);
    }

    // Subtle interactive mouse-following 3D tilt on the moving avatar
    if (avatarStage && avatarParallax && window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const heroSection = document.getElementById("home") || avatarStage;
        let targetX = 0, targetY = 0;
        let curX = 0, curY = 0;

        heroSection.addEventListener("mousemove", (e) => {
            const rect = heroSection.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            targetX = nx;
            targetY = ny;
        });

        heroSection.addEventListener("mouseleave", () => {
            targetX = 0;
            targetY = 0;
        });

        function tickAvatarParallax() {
            curX += (targetX - curX) * 0.08;
            curY += (targetY - curY) * 0.08;
            avatarParallax.style.transform =
                `perspective(900px) translate3d(${curX * 14}px, ${curY * 8}px, 0) rotateY(${curX * 7}deg) rotateX(${-curY * 4}deg)`;
            requestAnimationFrame(tickAvatarParallax);
        }
        tickAvatarParallax();
    }

    // Gentle avatar wave greeting when hovered/clicked
    if (avatarMotion) {
        avatarMotion.addEventListener("click", () => {
            if (!isSpeaking) {
                startIntro();
            } else {
                stopIntro(true);
            }
        });
    }

    window.addEventListener("beforeunload", () => {
        if (speechSupported) {
            window.speechSynthesis.cancel();
        }
    });
});
