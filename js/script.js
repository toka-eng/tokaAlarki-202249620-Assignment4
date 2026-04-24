
// Dark / Light Theme with localStorage

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

// Show More / Show Less

const showMoreBtn = document.getElementById("showMoreBtn");
const moreText = document.getElementById("moreText");

showMoreBtn.addEventListener("click", () => {
  moreText.classList.toggle("hidden");

  if (moreText.classList.contains("hidden")) {
    showMoreBtn.textContent = "Show More";
  } else {
    showMoreBtn.textContent = "Show Less";
  }
});


// Save Visitor Name with localStorage

const visitorNameInput = document.getElementById("visitorName");
const saveNameBtn = document.getElementById("saveNameBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

const savedVisitorName = localStorage.getItem("visitorName");

if (savedVisitorName) {
  welcomeMessage.textContent = `Welcome back, ${savedVisitorName}!`;
  visitorNameInput.value = savedVisitorName;
}

saveNameBtn.addEventListener("click", () => {
  const visitorName = visitorNameInput.value.trim();

  if (visitorName === "") {
    welcomeMessage.textContent = "Please enter your name first.";
    welcomeMessage.style.color = "red";
    return;
  }

  localStorage.setItem("visitorName", visitorName);
  welcomeMessage.textContent = `Welcome, ${visitorName}!`;
  welcomeMessage.style.color = "#2563eb";
});


// Project Filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const emptyMessage = document.getElementById("emptyMessage");
const projectsGrid = document.getElementById("projectsGrid");
const sortProjects = document.getElementById("sortProjects");

let currentFilter = "all";

function getProjectCards() {
  return Array.from(document.querySelectorAll(".project-card"));
}

function updateProjects() {
  const projectCards = getProjectCards();
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const category = card.getAttribute("data-category");

    if (currentFilter === "all" || category.includes(currentFilter)) {
      card.classList.remove("hidden");
      visibleCount++;
    } else {
      card.classList.add("hidden");
    }
  });

  if (visibleCount === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.getAttribute("data-filter");

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    updateProjects();
  });
});

// Project Sorting

sortProjects.addEventListener("change", () => {
  const sortValue = sortProjects.value;
  const cards = getProjectCards();

  if (sortValue === "az") {
    cards.sort((a, b) =>
      a.getAttribute("data-title").localeCompare(b.getAttribute("data-title"))
    );
  } else if (sortValue === "za") {
    cards.sort((a, b) =>
      b.getAttribute("data-title").localeCompare(a.getAttribute("data-title"))
    );
  }

  cards.forEach((card) => projectsGrid.appendChild(card));
  updateProjects();
});

// GitHub API Integration

const githubStatus = document.getElementById("githubStatus");
const githubRepos = document.getElementById("githubRepos");

async function loadGitHubRepos() {
  githubStatus.textContent = "Loading repositories...";

  try {
    const response = await fetch("https://api.github.com/users/toka-eng/repos");

    if (!response.ok) {
      throw new Error("Failed to load repositories.");
    }

    const repos = await response.json();

    if (repos.length === 0) {
      githubStatus.textContent = "No repositories found.";
      return;
    }

    githubStatus.style.display = "none";

    repos.slice(0, 6).forEach((repo) => {
      const repoCard = document.createElement("div");
      repoCard.classList.add("github-card");

      repoCard.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description ? repo.description : "No description available."}</p>
        <a href="${repo.html_url}" target="_blank">View Repository</a>
      `;

      githubRepos.appendChild(repoCard);
    });
  } catch (error) {
    githubStatus.textContent = "Sorry, I could not load GitHub repositories right now.";
    githubStatus.style.color = "red";
  }
}

loadGitHubRepos();


// Contact Form Validation + Feedback

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.style.color = "red";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "red";
    return;
  }

  if (message.length < 10) {
    formMessage.textContent = "Message must be at least 10 characters.";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = "Your message has been sent successfully!";
  formMessage.style.color = "green";

  contactForm.reset();
});


// Back to Top Button

const backToTopBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Initial project update
updateProjects();
