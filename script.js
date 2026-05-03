/* ==============================
       LOADER
    ============================== */
    window.addEventListener('load', () => {
      setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        // Animate hero counters after loader
        animateCounter('counter1', 2200000, 'M+', 2000, 2200000);
        animateCounter('counter2', 24, '', 1500, 24);
        animateCounter('counter3', 12, '', 1500, 12);
        animateCounter('counter4', 27, '', 1500, 27);
      }, 1800);
    });

    /* ==============================
       COUNTER ANIMATION
    ============================== */
    function animateCounter(id, target, suffix, duration, rawTarget) {
      const el = document.getElementById(id);
      if (!el) return;
      let start = 0;
      const step = rawTarget / (duration / 16);
      const formatNum = n => {
        if (rawTarget >= 1000000) return Math.floor(n / 1000000) + 'M+';
        return Math.floor(n) + suffix;
      };
      const tick = () => {
        start = Math.min(start + step, rawTarget);
        el.textContent = formatNum(start);
        if (start < rawTarget) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    /* ==============================
       NAVBAR & MOBILE MENU
    ============================== */
    function toggleMenu() {
      document.getElementById('hamburger').classList.toggle('open');
      document.getElementById('mobileNav').classList.toggle('open');
    }
    function closeMobile() {
      document.getElementById('hamburger').classList.remove('open');
      document.getElementById('mobileNav').classList.remove('open');
    }

    /* ==============================
       SCROLL EFFECTS
    ============================== */
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
      // Back to top button
      backToTop.classList.toggle('show', window.scrollY > 500);
    });

    // Intersection observer for fade-up animations
    const fadeEls = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => observer.observe(el));

    /* ==============================
       CONTACT FORM
    ============================== */
    function submitForm() {
      const name    = document.getElementById('contactName').value.trim();
      const email   = document.getElementById('contactEmail').value.trim();
      const topic   = document.getElementById('contactTopic').value;
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !topic || !message) {
        alert('Please fill in all fields before submitting.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      document.getElementById('formFields').style.display = 'none';
      document.getElementById('formSuccess').classList.add('show');
    }

    /* ==============================
       QUIZ ENGINE
    ============================== */
    const quizQuestions = [
      {
        q: "What type of attack involves flooding a server with traffic from multiple sources to make it unavailable?",
        opts: ["Man-in-the-Middle", "SQL Injection", "Distributed Denial of Service (DDoS)", "Phishing"],
        correct: 2,
        explanation: "DDoS (Distributed Denial of Service) attacks use multiple compromised systems to overwhelm a target with traffic, rendering it unavailable to legitimate users."
      },
      {
        q: "Which NSA-leaked exploit was used by the WannaCry ransomware to spread across networks?",
        opts: ["BlueKeep", "EternalBlue", "ShellShock", "Heartbleed"],
        correct: 1,
        explanation: "WannaCry exploited EternalBlue, an SMB vulnerability tool leaked from the NSA, allowing it to spread autonomously across networks without user interaction."
      },
      {
        q: "A security tool that monitors network traffic and generates alerts but does NOT block threats is called a(n)?",
        opts: ["Firewall", "IPS (Intrusion Prevention System)", "IDS (Intrusion Detection System)", "SIEM"],
        correct: 2,
        explanation: "An IDS (Intrusion Detection System) passively monitors and alerts on suspicious activity. Unlike an IPS, it does not actively block threats."
      },
      {
        q: "What is the primary goal of a 'Man-in-the-Middle' (MitM) attack?",
        opts: ["Encrypt all network traffic", "Intercept and potentially alter communication between two parties", "Overload servers with requests", "Inject malicious SQL commands"],
        correct: 1,
        explanation: "In a MitM attack, the attacker secretly positions themselves between two communicating parties to intercept, read, or modify the data being exchanged."
      },
      {
        q: "Which of the following BEST describes 'Zero Trust' security architecture?",
        opts: ["Trust all internal network traffic by default", "Trust no one — always verify every user and device", "Only verify external connections", "Disable all user authentication for faster access"],
        correct: 1,
        explanation: "Zero Trust operates on the principle of 'never trust, always verify.' No user, device, or connection is trusted by default, even inside the network perimeter."
      },
      {
        q: "What attack involves corrupting the DNS cache to redirect users to malicious websites?",
        opts: ["ARP Spoofing", "SSL Stripping", "DNS Cache Poisoning", "Phishing"],
        correct: 2,
        explanation: "DNS Cache Poisoning (or DNS Spoofing) involves corrupting a DNS resolver's cache with false entries to redirect users to attacker-controlled IP addresses."
      },
      {
        q: "The 3-2-1 backup rule states you should have 3 copies of data on 2 different media, with...",
        opts: ["1 copy encrypted", "1 copy offsite", "1 copy on the cloud", "1 copy on tape"],
        correct: 1,
        explanation: "The 3-2-1 rule: 3 total copies, on 2 different media types, with at least 1 copy stored offsite to protect against local disasters like fires or ransomware."
      },
      {
        q: "Which attack type specifically involves injecting malicious code into application input fields to manipulate a backend database?",
        opts: ["Cross-Site Scripting (XSS)", "Buffer Overflow", "SQL Injection", "CSRF Attack"],
        correct: 2,
        explanation: "SQL Injection involves inserting malicious SQL statements into input fields to manipulate the backend database — allowing data theft, authentication bypass, or data deletion."
      },
      {
        q: "What is a 'Zero-Day' exploit?",
        opts: ["An exploit that only works for 24 hours", "An attack on day zero of a product launch", "An exploit targeting an unknown vulnerability with no available patch", "A type of DDoS attack lasting zero seconds"],
        correct: 2,
        explanation: "A Zero-Day exploit targets a software vulnerability that is unknown to the vendor. Because no patch exists yet, defenders have 'zero days' to protect against it before it's used."
      },
      {
        q: "Which tool would a security analyst use to capture and analyze network packet data in real-time?",
        opts: ["Metasploit", "Wireshark", "Nessus", "Splunk"],
        correct: 1,
        explanation: "Wireshark is the industry-standard network packet analyzer. It captures live network traffic and allows analysts to examine each packet in detail for forensic investigation."
      }
    ];

    let currentQ = 0;
    let score    = 0;
    let answered = false;

    function loadQuestion() {
      if (currentQ >= quizQuestions.length) { showResults(); return; }

      const q = quizQuestions[currentQ];
      answered = false;

      // Progress
      const pct = ((currentQ + 1) / quizQuestions.length) * 100;
      document.getElementById('progressFill').style.width = pct + '%';
      document.getElementById('progressText').textContent = (currentQ + 1) + ' / ' + quizQuestions.length;

      // Question
      document.getElementById('questionText').textContent = q.q;

      // Options
      const container = document.getElementById('optionsContainer');
      container.innerHTML = '';
      const letters = ['A','B','C','D'];
      q.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.innerHTML = `<span class="opt-letter">${letters[i]}</span> ${opt}`;
        btn.onclick = () => selectAnswer(i, btn);
        container.appendChild(btn);
      });

      // Reset
      document.getElementById('quizFeedback').className = 'quiz-feedback';
      document.getElementById('quizFeedback').textContent = '';
      document.getElementById('nextBtn').style.display = 'none';
      document.getElementById('liveScore').textContent = score;
    }

    function selectAnswer(idx, btn) {
      if (answered) return;
      answered = true;

      const q = quizQuestions[currentQ];
      const buttons = document.querySelectorAll('.quiz-option');
      buttons.forEach(b => b.disabled = true);

      const feedback = document.getElementById('quizFeedback');

      if (idx === q.correct) {
        score++;
        btn.classList.add('correct');
        feedback.className = 'quiz-feedback correct-fb show';
        feedback.innerHTML = '<i class="fas fa-circle-check"></i> &nbsp; Correct! ' + q.explanation;
      } else {
        btn.classList.add('wrong');
        buttons[q.correct].classList.add('correct');
        feedback.className = 'quiz-feedback wrong-fb show';
        feedback.innerHTML = '<i class="fas fa-circle-xmark"></i> &nbsp; Incorrect. ' + q.explanation;
      }

      document.getElementById('liveScore').textContent = score;
      document.getElementById('nextBtn').style.display = 'inline-flex';
    }

    function nextQuestion() {
      currentQ++;
      loadQuestion();
    }

    function showResults() {
      document.getElementById('quizGame').style.display    = 'none';
      document.getElementById('quizProgress').style.display = 'none';
      const result = document.getElementById('quizResult');
      result.classList.add('show');

      document.getElementById('finalScore').textContent = score;
      document.getElementById('finalTotal').textContent  = '/ ' + quizQuestions.length;

      const pct = (score / quizQuestions.length) * 100;
      let label, desc;
      if (pct === 100) {
        label = '🏆 Perfect Score!';
        desc  = 'Outstanding! You have mastered network threat identification. You\'re ready to work as a cybersecurity professional.';
      } else if (pct >= 80) {
        label = '🎯 Excellent!';
        desc  = 'Great work! You have a strong understanding of network threats and defenses. Review the areas you missed to achieve perfection.';
      } else if (pct >= 60) {
        label = '👍 Good Job!';
        desc  = 'Solid foundation! You understand the basics well. Revisit the Threats and Detection sections to improve further.';
      } else if (pct >= 40) {
        label = '📚 Keep Learning';
        desc  = 'You\'re on the right track! Review all sections of this resource carefully and retake the quiz to improve your score.';
      } else {
        label = '🔰 Beginner Level';
        desc  = 'Don\'t be discouraged! Cybersecurity is complex. Read through each section carefully and try again — practice makes perfect.';
      }

      document.getElementById('resultLabel').textContent = label;
      document.getElementById('resultDesc').textContent  = desc;
    }

    function resetQuiz() {
      currentQ = 0; score = 0; answered = false;
      document.getElementById('quizGame').style.display    = 'block';
      document.getElementById('quizProgress').style.display = 'flex';
      document.getElementById('quizResult').classList.remove('show');
      loadQuestion();
    }

    // Initialize quiz on page load
    loadQuestion();

    /* ==============================
       GRID ANIMATION PAUSE ON SCROLL
    ============================== */
    // Pause ticker on hover for accessibility
    const ticker = document.getElementById('ticker');
    ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
    ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');