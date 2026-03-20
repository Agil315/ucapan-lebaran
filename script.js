const slides = document.querySelectorAll(".slide");
const nextBtns = document.querySelectorAll(".next-btn");
const music = document.getElementById("music");

let current = 0;

/* 💖 nama custom */
const nama = "Kamu ❤️";

/* typing text */
const texts1 = [`Hai ${nama} 😍`, "Gak kerasa ya...", "Udah mau Lebaran 🥺"];

const texts2 = [
  "Kalau aku punya salah...",
  "Baik disengaja atau tidak...",
  "Maafin aku ya 🙏",
];

const texts3 = [
  "Semoga di hari yang baik ini",
  "Kita bisa saling memaafkan",
  "Dan mulai lagi dengan lebih baik",
];

function typeText(element, texts, speed = 50) {
  element.innerHTML = "";
  let i = 0,
    line = 0;

  function typing() {
    if (line < texts.length) {
      if (i < texts[line].length) {
        element.innerHTML += texts[line][i];
        i++;
        setTimeout(typing, speed);
      } else {
        element.innerHTML += "<br>";
        i = 0;
        line++;
        setTimeout(typing, 300);
      }
    }
  }
  typing();
}

/* pindah slide */
function showSlide(index) {
  slides.forEach((s) => s.classList.remove("active"));
  slides[index].classList.add("active");

  if (index === 0) typeText(document.getElementById("text1"), texts1);
  if (index === 1) typeText(document.getElementById("text2"), texts2);
  if (index === 2) typeText(document.getElementById("text3"), texts3);
}

/* tombol geser */
nextBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    current++;
    if (current >= slides.length) current = slides.length - 1;
    showSlide(current);
  });
});

/* musik */
document.body.addEventListener(
  "click",
  () => {
    music.volume = 0.2;
    music.play().catch(() => {});
  },
  { once: true },
);

/* 🌧️ hujan */
function createRain() {
  const rain = document.querySelector(".rain");

  const drop = document.createElement("div");
  drop.classList.add("drop");

  drop.style.left = Math.random() * 100 + "vw";
  drop.style.animationDuration = 0.5 + Math.random() + "s";
  drop.style.opacity = Math.random();

  rain.appendChild(drop);

  setTimeout(() => {
    drop.remove();
  }, 2000);
}

/* jumlah hujan (atur di sini) */
setInterval(createRain, 100);

/* tombol kabur */
const noBtn = document.querySelector(".no");
const noSound = document.getElementById("noSound");

function moveButton() {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

/* hover (desktop) */
noBtn.addEventListener("mouseover", () => {
  moveButton();

  noSound.currentTime = 0;
  noSound.play().catch(() => {});
});

/* mobile (biar tetap kabur) */
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveButton();

  noSound.currentTime = 0;
  noSound.play().catch(() => {});
});

/* tambahan: makin susah diklik 😆 */
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveButton();
});

/* confetti */
function confetti() {
  for (let i = 0; i < 80; i++) {
    let c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = `hsl(${Math.random() * 360},100%,50%)`;
    document.body.appendChild(c);

    c.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(100vh)" }],
      { duration: 2000 },
    );

    setTimeout(() => c.remove(), 3000);
  }
}

/* start */
showSlide(current);

const yesBtn = document.querySelector(".yes");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

yesBtn.addEventListener("click", () => {
  confetti(); // tetap jalan 🎆
  popup.classList.add("active");
});

/* tombol tutup */
closePopup.addEventListener("click", () => {
  popup.classList.remove("active");
});

/* klik luar popup = tutup */
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("active");
  }
});
