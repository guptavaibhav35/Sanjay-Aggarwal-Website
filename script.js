/* ================= HERO SLIDER DATA ================= */

const slides = [
  {
    type: "video",
    src: "hero-site/images/video.mp4",
    duration: 30000, // 30 sec
    title: "Building India’s<br>Future",
    text: "Engineering & Construction • Energy • Water • Infrastructure • Real Estate • Financial Services"
  },
  {
    type: "image",
    src: "hero-site/images/hero2.jpeg",
    duration: 5000,
    title: "Engineering Excellence",
    text: "Delivering world-class engineering and construction solutions."
  },
  {
    type: "video",   // 🔁 IMAGE → VIDEO
    src: "hero-site/images/video2.mp4",
    duration: 13000,
    title: "A globally diversified organisation delivering challenging projects<br>in 40+ countries for over 160 years.",
    text: "Engineering & Construction • Energy • Water • Infrastructure • Real Estate • Financial Services"
  }
];

let current = 0;
let timer = null;
let isPaused = false;

/* ================= DOM ELEMENTS ================= */

const hero = document.querySelector(".hero");
const titleEl = document.getElementById("hero-title");
const textEl = document.getElementById("hero-text");
const dots = document.querySelectorAll(".dot");
const playBtn = document.querySelector(".hero-controls button");

/* ================= SLIDE RENDER ================= */

function showSlide(index) {
  clearTimeout(timer);

  // remove old video
  const oldVideo = hero.querySelector(".hero-video");
  if (oldVideo) oldVideo.remove();

  hero.style.background = "none";

  const slide = slides[index];

  if (slide.type === "video") {
    const video = document.createElement("video");
    video.className = "hero-video";
    video.muted = true;
    video.playsInline = true;
    video.autoplay = !isPaused;

    const source = document.createElement("source");
    source.src = slide.src;
    source.type = "video/mp4";

    video.appendChild(source);
    hero.prepend(video);

    if (!isPaused) video.play();
  } else {
    // reset animation classes
hero.classList.remove("animate-fade-zoom", "animate-pan");

hero.style.background = `url(${slide.src}) center/cover no-repeat`;

// force reflow (important to restart animation)
void hero.offsetWidth;

// Slide-specific animations
if (index === 1) {
  // Slide 2 → fade + zoom
  hero.classList.add("animate-fade-zoom");
}

if (index === 2) {
  // Slide 3 → pan animation
  hero.classList.add("animate-pan");
}


  }
    

  // text update
  titleEl.innerHTML = slide.title;
  textEl.innerHTML = slide.text;

  // dots
  dots.forEach(d => d.classList.remove("active"));
  dots[index].classList.add("active");

  current = index;

  if (!isPaused) {
    timer = setTimeout(nextSlide, slide.duration);
  }
}

/* ================= CONTROLS ================= */

function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}

function goToSlide(index) {
  showSlide(index);
}

/* ================= PLAY / PAUSE (FIXED) ================= */

function pauseSlide() {
  const video = hero.querySelector(".hero-video");

  if (!isPaused) {
    // PAUSE
    clearTimeout(timer);
    if (video) video.pause();
    playBtn.textContent = "▶";
    isPaused = true;
  } else {
    // PLAY
    if (video) video.play();
    playBtn.textContent = "❚❚";
    isPaused = false;

    timer = setTimeout(nextSlide, slides[current].duration);
  }
}

/* ================= WHAT WE DO SCROLLER ================= */

function scrollWWD(direction) {
  const container = document.querySelector(".wwd-container");
  if (!container) return;

  const card = container.querySelector(".wwd-card");
  if (!card) return;

  const gap = 28; // gap between cards
  const scrollAmount = card.offsetWidth + gap;

  container.scrollLeft += direction * scrollAmount;
}

/* ================= INIT ================= */

showSlide(0);
