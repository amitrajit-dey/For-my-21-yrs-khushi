
// ==========================================
// KHUSHI'S 21ST BIRTHDAY SURPRISE WEBSITE
// Created with love by Amit 💗
// ==========================================

const $ = id => document.getElementById(id);

// ==========================================
// 1. AUTOMATIC MUSIC PLAYER
// ==========================================

const music = $("music");
const musicButton = $("musicButton");
const volume = $("volume");

music.volume = 0.4;

function startMusic() {
  music.volume = Number(volume.value);

  music.play()
    .then(() => {
      musicButton.textContent = "⏸ Pause Song";
    })
    .catch(error => {
      console.log("Autoplay blocked:", error);
      musicButton.textContent = "▶ Play Our Song";
    });
}

function toggleMusic() {
  if (music.paused) {
    music.play()
      .then(() => {
        musicButton.textContent = "⏸ Pause Song";
      })
      .catch(() => {
        alert("Check that music/our-song.mp3 exists.");
      });
  } else {
    music.pause();
    musicButton.textContent = "▶ Play Our Song";
  }
}

volume.addEventListener("input", () => {
  music.volume = Number(volume.value);
});

music.addEventListener("play", () => {
  musicButton.textContent = "⏸ Pause Song";
});

music.addEventListener("pause", () => {
  musicButton.textContent = "▶ Play Our Song";
});

music.addEventListener("error", () => {
  musicButton.textContent = "Song unavailable";
});

// ==========================================
// 2. PASSWORD UNLOCK
// ==========================================

function unlock() {
  const password = $("password").value.trim().toLowerCase();

  if (password === "kuchu") {
    $("lockScreen").classList.add("hidden");
    $("website").classList.remove("hidden");

    localStorage.setItem("khushiUnlocked", "true");

    // START SONG AFTER PASSWORD BUTTON CLICK
    startMusic();

    sound(660);
    updateProgress();
    celebrate();

  } else {
    $("lockError").textContent =
      "Oops! That's not the password. Try again 💗";

    sound(180);
  }
}

$("password").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    unlock();
  }
});

// ==========================================
// 3. NIGHT MODE
// ==========================================

function toggleNight() {
  document.body.classList.toggle("night");

  localStorage.setItem(
    "khushiNight",
    document.body.classList.contains("night")
  );
}

// ==========================================
// 4. BUTTON SOUND EFFECTS
// ==========================================

let audioContext;

function sound(frequency = 600) {
  try {
    audioContext ??= new (
      window.AudioContext || window.webkitAudioContext
    )();

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gain.gain.setValueAtTime(0.12, audioContext.currentTime);

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.18
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);

  } catch (error) {
    console.log("Sound unavailable", error);
  }
}

// ==========================================
// 5. BIRTHDAY COUNTDOWN
// ==========================================

function updateCountdown() {
  const birthday = new Date("2026-12-26T00:00:00+05:30");
  const now = new Date();

  const difference = birthday - now;

  if (difference <= 0) {
    $("days").textContent = "00";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";

    $("birthdayMessage").textContent =
      "IT'S YOUR BIRTHDAY, KHUSHI! HAPPY 21ST! 🎂💗";

    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  $("days").textContent = String(days).padStart(2, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================================
// 6. BIRTHDAY CAKE
// ==========================================

function blowCandles() {
  $("flame").style.opacity = "0";

  $("cakeMessage").textContent =
    "Your wish is on its way! May all your dreams come true. 💗";

  sound(880);
  celebrate();

  markComplete("cake");
}

// ==========================================
// 7,8 PHOTO MEMORIES + 6 VIDEO MEMORIES
// ==========================================

// Check that all 12 photos are available
document.querySelectorAll("#gallery img").forEach((img, index) => {
  img.addEventListener("error", () => {
    img.alt = `Photo ${index + 1} not found`;
    img.style.background = "#f5d7e8";
  });

  img.addEventListener("click", () => {
    openPhoto(img.src);
  });
});

// Check videos
document.querySelectorAll(".video-card video").forEach(video => {
  video.addEventListener("error", () => {
    console.log("Please check the video file:", video.currentSrc);
  });
});

// Full-screen photo viewer
function openPhoto(src) {
  const viewer = document.createElement("div");

  viewer.className = "photo-viewer";

  viewer.innerHTML = `
    <button class="close-viewer" aria-label="Close">×</button>
    <img src="${src}" alt="Our special memory">
  `;

  document.body.appendChild(viewer);

  viewer.addEventListener("click", () => {
    viewer.remove();
  });
}

// ==========================================
// 9. 21 REASONS
// ==========================================

const reasons = [
  "Your beautiful smile.",
  "The way you make me laugh.",
  "Your kindness.",
  "Your lovely personality.",
  "The way you care.",
  "Your adorable expressions.",
  "Your confidence.",
  "Your beautiful heart.",
  "Your little habits.",
  "Your sense of humour.",
  "Your unique way of thinking.",
  "The way you make moments special.",
  "Your honesty.",
  "Your determination.",
  "Your little surprises.",
  "The happiness you bring.",
  "Your amazing energy.",
  "The memories we share.",
  "The way you inspire me.",
  "Simply because you're YOU.",
  "And a million more reasons. 💗"
];

const reasonsGrid = $("reasonsGrid");

reasons.forEach((reason, index) => {
  const card = document.createElement("button");

  card.className = "reason-card";

  card.innerHTML = `
    <strong>${index + 1} ♡</strong>
    <span>Tap to reveal</span>
  `;

  card.addEventListener("click", () => {
    if (card.classList.contains("revealed")) return;

    card.classList.add("revealed");

    card.innerHTML = `
      <strong>${index + 1} ♡</strong>
      ${reason}
    `;

    sound(500 + index * 15);
    markComplete("reason-" + index);
  });

  reasonsGrid.appendChild(card);
});

// ==========================================
// 10. RELATIONSHIP QUIZ
// ==========================================

const questions = [
  {
    question: "How long have we been together?",
    answers: ["2 months", "5 months", "1 year"],
    correct: 1
  },
  {
    question: "Who made this birthday surprise?",
    answers: ["A secret admirer", "Amit", "A magician"],
    correct: 1
  },
  {
    question: "What is today all about?",
    answers: [
      "A normal day",
      "Khushi's 21st birthday",
      "A school exam"
    ],
    correct: 1
  },
  {
    question: "What do I wish for you?",
    answers: [
      "Happiness and success",
      "More stress",
      "Less laughter"
    ],
    correct: 0
  }
];

let questionIndex = -1;
let score = 0;

function nextQuestion() {
  questionIndex++;

  if (questionIndex >= questions.length) {
    $("question").textContent =
      `Quiz complete! You scored ${score}/${questions.length} 💗`;

    $("answers").innerHTML = "";

    $("quizFeedback").textContent =
      "You are the birthday girl, so you're always a winner!";

    $("nextQuestion").textContent = "Play again ↻";

    questionIndex = -1;
    score = 0;

    markComplete("quiz");
    return;
  }

  const q = questions[questionIndex];

  $("question").textContent = q.question;
  $("quizFeedback").textContent = "";
  $("answers").innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;

    button.onclick = () => {
      if ($("answers").dataset.answered === "true") return;

      $("answers").dataset.answered = "true";

      if (index === q.correct) {
        score++;

        $("quizFeedback").textContent =
          "Correct! You know us well! 💗";

        sound(750);

      } else {
        $("quizFeedback").textContent =
          "Not quite! But you are still amazing. ♡";

        sound(250);
      }

      [...$("answers").children].forEach(button => {
        button.disabled = true;
      });

      $("nextQuestion").textContent =
        questionIndex === questions.length - 1
          ? "See result"
          : "Next question →";
    };

    $("answers").appendChild(button);
  });

  $("answers").dataset.answered = "false";

  $("nextQuestion").textContent = "Choose an answer above";
}

// ==========================================
// 11. SECRET MESSAGE
// ==========================================

function showSecret() {
  $("secretMessage").classList.remove("hidden");

  sound(650);
  markComplete("secret");
}

// ==========================================
// 12. FIND 21 HEARTS
// ==========================================

const heartGrid = $("heartGrid");
const foundHearts = new Set();

for (let i = 1; i <= 21; i++) {
  const heart = document.createElement("button");

  heart.textContent = "♡";
  heart.setAttribute("aria-label", "Find heart " + i);

  heart.onclick = () => {
    if (foundHearts.has(i)) return;

    foundHearts.add(i);

    heart.textContent = "💗";
    heart.classList.add("found");

    $("heartCount").textContent =
      `${foundHearts.size} / 21 hearts found`;

    sound(500 + i * 10);

    if (foundHearts.size === 21) {
      $("heartCount").textContent =
        "You found all 21 hearts! You're amazing! 💗";

      celebrate();
      markComplete("hearts");
    }
  };

  heartGrid.appendChild(heart);
}

// ==========================================
// 13. VIRTUAL GIFT
// ==========================================

function openGift() {
  $("giftMessage").classList.remove("hidden");

  sound(800);
  celebrate();

  markComplete("gift");
}

// ==========================================
// 14. PROGRESS TRACKER
// ==========================================

const completed = new Set(
  JSON.parse(localStorage.getItem("khushiProgress") || "[]")
);

function markComplete(item) {
  completed.add(item);

  localStorage.setItem(
    "khushiProgress",
    JSON.stringify([...completed])
  );

  updateProgress();
}

function updateProgress() {
  const activities = [
    "cake",
    "photos",
    "video",
    "quiz",
    "secret",
    "hearts",
    "gift"
  ];

  reasons.forEach((_, index) => {
    activities.push("reason-" + index);
  });

  const done = activities.filter(item =>
    completed.has(item)
  ).length;

  const percent = Math.round(
    (done / activities.length) * 100
  );

  $("progressBar").style.width = percent + "%";
  $("progressText").textContent = percent + "% unlocked";
}

// ==========================================
// 15. CONFETTI EFFECT
// ==========================================

const canvas = $("effects");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function celebrate() {
  const colors = [
    "#ff80b5",
    "#c7a6ff",
    "#ffe08a",
    "#ffffff",
    "#ffafd5"
  ];

  for (let i = 0; i < 130; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      vx: (Math.random() - 0.5) * 5,
      vy: Math.random() * 4 + 2,
      size: Math.random() * 7 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 130 + Math.random() * 70
    });
  }

  sound(880);
}

function animateEffects() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.life--;

    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.max(0, p.life / 180);

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;

  particles = particles.filter(p =>
    p.life > 0 && p.y < canvas.height + 20
  );

  requestAnimationFrame(animateEffects);
}

animateEffects();

// ==========================================
// 16. RESTORE SAVED NIGHT MODE
// ==========================================

if (localStorage.getItem("khushiNight") === "true") {
  document.body.classList.add("night");
}

// ==========================================
// 17. SECTION VISIT TRACKER
// ==========================================

const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      markComplete("visited-" + entry.target.id);
    }
  });
}, {
  threshold: 0.3
});

sections.forEach(section => {
  observer.observe(section);
});

// ==========================================
// END OF WEBSITE SCRIPT
// ==========================================
