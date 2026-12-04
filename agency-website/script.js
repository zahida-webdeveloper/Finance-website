// =====================================================
// FEATURE 1: HAMBURGER MENU
// =====================================================
const hamburger = document.getElementById("hamburger-btn");
const navLinks = document.getElementById("nav-links");

function toggleMenu() {
  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    hamburger.textContent = "✕";
  } else {
    hamburger.textContent = "☰";
  }
}

function closeMenu() {
  navLinks.classList.remove("active");
  hamburger.textContent = "☰";
}

hamburger.addEventListener("click", toggleMenu);

// Menu ke link pe click ho toh menu band
const menuLinks = navLinks.querySelectorAll("a");

menuLinks.forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

// Menu ke bahar click ho toh bhi band
document.addEventListener("click", function (e) {
  if (!e.target.closest("nav")) {
    closeMenu();
  }
});

// ===== NAYA CODE (yahan se) =====
// Link par click karne par uska color change ho
menuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    menuLinks.forEach(function (l) {
      l.classList.remove("active-link");
    });
    link.classList.add("active-link");
  });
});

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}


document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  const href = link.getAttribute("href");

  if (href === "#") return; // khaali # ko chhod do

  link.addEventListener("click", function (e) {
    e.preventDefault();
    scrollToSection(href.slice(1)); // "#" hata kar id nikalo
  });
});


document.querySelectorAll("[data-target]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    scrollToSection(btn.dataset.target);
  });
});


const sectionIds = ["process", "benefits", "services", "portfolio"];
const headerLinks = navLinks.querySelectorAll("a");

const navObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      headerLinks.forEach(function (link) {
        link.classList.remove("active-link");
        if (link.getAttribute("href") === "#" + entry.target.id) {
          link.classList.add("active-link");
        }
      });
    }
  });
}, { rootMargin: "-40% 0px -50% 0px" });

sectionIds.forEach(function (id) {
  const section = document.getElementById(id);
  if (section) {
    navObserver.observe(section);
  }
});



const faqItems = document.querySelectorAll(".faq-item");

function closeAllFaq() {
  faqItems.forEach(function (item) {
    item.classList.remove("active");
    item.querySelector(".faq-answer").style.maxHeight = null;
  });
}

faqItems.forEach(function (item) {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", function () {
    const wasOpen = item.classList.contains("active");

    closeAllFaq();

    if (!wasOpen) {
      item.classList.add("active");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

const openItem = document.querySelector(".faq-item.active");

if (openItem) {
  const openAnswer = openItem.querySelector(".faq-answer");
  openAnswer.style.maxHeight = openAnswer.scrollHeight + "px";
}

function setupLoadMore(items, button, visibleCount) {
  items.forEach(function (item, index) {
    if (index >= visibleCount) {
      item.classList.add("hide");
    }
  });

  if (items.length <= visibleCount) {
    button.style.display = "none";
    return;
  }

  button.addEventListener("click", function () {
    items.forEach(function (item) {
      item.classList.remove("hide");
    });
    button.style.display = "none"; 
  });
}

setupLoadMore(
  document.querySelectorAll(".tags span"),
  document.querySelector(".load-more-btn"),
  9
);

setupLoadMore(
  document.querySelectorAll(".blog1"),
  document.querySelector(".blog-btn"),
  4
);


// =====================================================
// FEATURE 6: FAQ QUESTION FORM
// =====================================================
const askForm = document.querySelector(".ask-form");
const askText = askForm.querySelector("textarea");
const formMsg = askForm.querySelector(".form-msg");

askForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (askText.value.trim() === "") {
    formMsg.textContent = "Please write your question first.";
    return;
  }

  formMsg.textContent = "Thank you! We will reply within 48 hours.";
  askForm.reset();
});