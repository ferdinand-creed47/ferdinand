let navbar = document.querySelector(".header .navbar");

let section = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header .navbar a");
let navIcons = document.querySelectorAll("header .nav-icons a");

window.onscroll = () => {
  if (window.scrollY > 0) {
    document.querySelector(".header").classList.add("active");
  } else {
    document.querySelector(".header").classList.remove("active");
  }

  section.forEach((sec) => {
    let top = window.scrollY;
    let height = sec.offsetHeight;
    let offset = sec.offsetTop - 150;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector(".header .navbar a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });

  section.forEach((sec) => {
    let top = window.scrollY;
    let height = sec.offsetHeight;
    let offset = sec.offsetTop - 150;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navIcons.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector(".header .nav-icons a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });
};

window.onload = () => {
  if (window.scrollY > 0) {
    document.querySelector(".header").classList.add("active");
  } else {
    document.querySelector(".header").classList.remove("active");
  }
};

// === Stacked Cards ===
let cards = document.querySelectorAll(".card");

function rotateCards() {
  let angle = 0;
  cards.forEach((card, index) => {
    if (card.classList.contains("away")) {
      card.style.transform = `translateY(-120vh) rotate(-48deg)`;
    } else {
      card.style.transform = `rotate(${angle}deg)`;
      angle = angle - 10;
      card.style.zIndex = cards.length - index;
    }
  });
}

rotateCards();

let stackArea = document.querySelector(".stacked");

window.addEventListener("scroll", () => {
  let distance = window.innerHeight / 2;
  let topVal = stackArea.getBoundingClientRect().top;
  let index = -1 * (topVal / distance + 1);
  index = Math.floor(index);
  for (i = 0; i < cards.length; i++) {
    if (i <= index) {
      cards[i].classList.add("away");
    } else {
      cards[i].classList.remove("away");
    }
  }
  rotateCards();
});

// === SCroll Reveal ANimation ===
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 3000,
  delay: 400,
  reset: true,
});

sr.reveal(".home .content, .home .home-img");
sr.reveal(".project .container .box", {
  delay: 600,
  distance: "100px",
  interval: 100,
});

sr.reveal(".about .wrapper .content", {
  origin: "right",
});

sr.reveal(".about .wrapper .image", {
  origin: "left",
});

sr.reveal(".contact .container .content", {
  origin: "right",
});

sr.reveal(".contact .container form", {
  origin: "left",
});
