// ===== Menu data =====
// Edit this list to change what customers can order.
// category must match a filter button: "cake", "treats" or "bread" "Sambusa".
// image: put the photo in public/images and write its file name here.
const menuItems = [
  { name: "Birthday Cake", category: "cake", image: "images/cake-purple-oreo.jpeg",
    description: "Your colours, your flavours, your message. Decorated with ribbons, pearls, cookies or anything you love." },
  { name: "Birthday Cake", category: "cake", image: "images/Tall-Drip-Cake.jpeg",
    description: "Chocolate Drip Celebration Cake or Tall Chocolate & Vanilla Drip Cake" },
  { name: "Epiphany Cake", category: "cake", image: "images/Happy-Meskel.jpeg",
    description: "እንኳን ለብርሃነ መስቀሉ በሰላም አደረሳችሁ!" },
  { name: "Baptism Cake", category: "cake", image: "images/cake-baptism.jpg",
    description: "Baptism (ክርስትና)!" },
  { name: "Chocolate & Vanilla Swirl Cake", category: "cake", image: "images/cake-chocolate-swirl.jpg",
    description: "Classic cream swirls in chocolate and vanilla, finished with pearls and a gold topper." },
  { name: "Number & Letter Cake", category: "cake", image: "images/cake-pink-bow.jpg",
    description: "Shaped like a number or letter, covered in cream rosettes, pearls and bows." },
  { name: "Birthday Cake", category: "cake", image: "images/cake-purple-oreo2.jpg",
    description: "Your colours, your flavours, your message. Decorated with ribbons, pearls, cookies or anything you love." },
    { name: "baby-shower", category: "cake", image: "images/baby-shower.jpeg",
    description: "የአጥር ወፍ አትስማሽ" },
  { name: "Christening & Baptism Cake", category: "cake", image: "images/cake-white-christening.jpg",
    description: "Elegant white designs with angel wings, roses and a gold cross for your special day." },
  { name: "Graduation Cake", category: "cake", image: "images/cake-graduation.jpg",
    description: "Celebrate the big achievement with a grad cap, gold accents and a personal message." },
  { name: "Elegant Celebration Cake", category: "cake", image: "images/cake-white-gold.jpg",
    description: "Ivory cream with delicate piped flowers and gold details. Perfect for showers and parties." },
  { name: "Cookie Gift Boxes", category: "treats", image: "images/cookie-gift-boxes.jpg",
    description: "Butter cookies and chocolate-dipped treats in pretty gift boxes. Great for holidays and party favours." },
  { name: "Cookie", category: "treats", image: "images/cookie-02.jpg",
    description: "Butter cookies and chocolate-dipped." },
  { name: "Braided Almond Sweet Bread", category: "bread", image: "images/bread-braided-almond.jpg",
    description: "Soft, golden braided bread topped with almonds and sesame seeds." },
  { name: "Cinnamon Swirl Sweet Bread", category: "bread", image: "images/Sweet-Bread.jpeg",
    description: "Soft sweet bread with a cinnamon sugar swirl, topped with icing." },
  { name: "Sesame Bread Rolls", category: "bread", image: "images/Sesame-Bread-Rolls.jpg",
    description: "Sesame Mini Baguettes or Sesame Bread Rolls." },
  { name: "Cream Puffs", category: "pastries", image: "images/creampuff-01.jpeg",
    description: "Light, airy pastry filled with smooth cream and dusted with powdered sugar." },
  { name: "Cream Puffs", category: "pastries", image: "images/creampuff-02.jpeg",
    description: "Light, airy pastry filled with smooth cream and dusted with powdered sugar." },
    
];

const menuGrid = document.getElementById("menu-grid");

function renderMenu(filter = "all") {
  const items = filter === "all" ? menuItems : menuItems.filter((item) => item.category === filter);

  menuGrid.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    const media = item.image
      ? `<img src="${item.image}" alt="${item.name}" loading="lazy">`
      : `<div class="photo-placeholder">${item.name}</div>`;

    card.innerHTML = `
      ${media}
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <a href="#contact" class="order-link">Ask to order &rarr;</a>
      </div>
    `;

    // "Ask to order" fills in the contact form for the customer
    card.querySelector(".order-link").addEventListener("click", () => {
      form.topic.value = "order";
      form.message.value = `Hello! I'd like to order: ${item.name}.\n\nDate needed: \nNumber of people: \nDesign ideas: `;
    });

    menuGrid.appendChild(card);
  });
}

// ===== Menu filters =====
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    renderMenu(button.dataset.filter);
  });
});

// ===== Mobile navigation =====
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== Contact form =====
// Paste your Formspree link between the quotes (from formspree.io → your form).
const FORMSPREE_URL = "https://formspree.io/f/xkjbzvkb";

const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

function setError(input, message) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", Boolean(message));
  field.querySelector(".error").textContent = message;
}

function validate() {
  let valid = true;
  const name = form.name;
  const email = form.email;
  const message = form.message;

  if (!name.value.trim()) {
    setError(name, "Please enter your name.");
    valid = false;
  } else setError(name, "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    setError(email, "Please enter a valid email address.");
    valid = false;
  } else setError(email, "");

  // Phone is optional: only check it if the customer typed something
  const phone = form.phone;
  const digits = phone.value.replace(/\D/g, ""); // keep only the numbers
  if (phone.value.trim() && (!/^[\d\s()+-]+$/.test(phone.value) || digits.length < 10)) {
    setError(phone, "Please enter a valid phone number, e.g. (403) 555-0123.");
    valid = false;
  } else setError(phone, "");

  if (message.value.trim().length < 10) {
    setError(message, "Please write at least 10 characters.");
    valid = false;
  } else setError(message, "");

  return valid;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusText.textContent = "";
  if (!validate()) return;

  const submitButton = form.querySelector("button[type=submit]");
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";

  // The message we send to the server
  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    topic: form.topic.value,
    message: form.message.value.trim(),
  };

  try {
    // Send it to Formspree, which emails it to seni.bakery@gmail.com
    const response = await fetch(FORMSPREE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ ...data, _subject: `New ${data.topic} from ${data.name}` }),
    });

    if (response.ok) {
      statusText.textContent = `Thanks, ${data.name}! We'll get back to you soon.`;
      form.reset();
    } else {
      statusText.textContent = "Sorry, we couldn't send your message. Please try again or email us at seni.bakery@gmail.com.";
    }
  } catch (error) {
    // No internet connection, or Formspree could not be reached
    statusText.textContent = "Sorry, we couldn't send your message. Please try again or email us at seni.bakery@gmail.com.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send message";
  }
});

// ===== Hero cake slider =====
const slides = document.querySelectorAll(".slide");
const dotsBox = document.querySelector(".slider-dots");
let current = 0;      // which slide is showing (0 = first)
let timer;            // the automatic timer

// If a photo file is missing, hide the <img> so the pink placeholder shows.
document.querySelectorAll(".slide img").forEach((img) => {
  img.addEventListener("error", () => img.classList.add("missing"));
  if (img.complete && img.naturalWidth === 0) img.classList.add("missing");
});

// Make one dot per slide
slides.forEach((slide, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Show cake ${i + 1}`);
  dot.addEventListener("click", () => { showSlide(i); restartTimer(); });
  dotsBox.appendChild(dot);
});
const dots = dotsBox.querySelectorAll("button");

function showSlide(index) {
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");
  current = (index + slides.length) % slides.length; // wrap around: after the last comes the first
  slides[current].classList.add("active");
  dots[current].classList.add("active");
}

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(() => showSlide(current + 1), 4000); // change every 4 seconds
}

document.querySelector(".slider-arrow.next").addEventListener("click", () => { showSlide(current + 1); restartTimer(); });
document.querySelector(".slider-arrow.prev").addEventListener("click", () => { showSlide(current - 1); restartTimer(); });

// Pause while the mouse is over the slider
const slider = document.querySelector(".slider");
slider.addEventListener("mouseenter", () => clearInterval(timer));
slider.addEventListener("mouseleave", restartTimer);

showSlide(0);
restartTimer();

// ===== About section videos =====
// The videos play one after another, then start again from the first.
const aboutVideos = [
  "videos/cake-number-13.mp4",
  "videos/cake-purple-oreo.mp4",
  "videos/cake-teddy-bear.mp4",
  "videos/Chocolate-Cake.mp4",
  
];
const aboutVideo = document.getElementById("about-video");
let videoIndex = 0;

aboutVideo.addEventListener("ended", () => {
  videoIndex = (videoIndex + 1) % aboutVideos.length; // after the last, go back to 0
  aboutVideo.src = aboutVideos[videoIndex];
  aboutVideo.play();
});

// People who turn off animations on their computer get a play button instead of autoplay
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  aboutVideo.removeAttribute("autoplay");
  aboutVideo.pause();
  aboutVideo.controls = true;
}

// ===== Social media =====
// Put the real links here. Change url and handle for each one.
// To add another platform, copy a line; to remove one, delete its line.
const socialLinks = [
  { name: "TikTok",    icon: "tiktok",    handle: "@senaitberhanu6", url: "https://www.tiktok.com/@senaitberhanu6"},  // e.g. "https://www.tiktok.com/@senaitberhanu6"
  { name: "Instagram", icon: "instagram", handle: "@your-handle", url: "#" }, // e.g. "https://www.instagram.com/your-handle"
];

// Small drawings (SVG icons) for each platform
const socialIcons = {
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3z"/></svg>`,
};

// Big cards in the "Follow us" section
document.getElementById("social-grid").innerHTML = socialLinks.map((s) => `
  <a class="social-card" href="${s.url}" target="_blank" rel="noopener">
    <span class="social-icon">${socialIcons[s.icon]}</span>
    <span class="social-name">${s.name}</span>
    <span class="social-handle">${s.handle}</span>
  </a>
`).join("");

// Small round icons in the footer
document.getElementById("footer-social").innerHTML = socialLinks.map((s) => `
  <a href="${s.url}" target="_blank" rel="noopener" aria-label="Seni's Bakery on ${s.name}">${socialIcons[s.icon]}</a>
`).join("");

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

renderMenu();
