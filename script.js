const courses = [

  {
    title: "Kubernetes Mastery",
    icon: "☸️",
    description:
      "Learn Kubernetes architecture, workloads, networking, storage, security and troubleshooting.",
    link:
      "https://github.com/systemsthatship"
  },

  {
    title: "Docker & Containers",
    icon: "🐳",
    description:
      "Master Docker images, containers, networking, Compose and production container practices.",
    link:
      "https://github.com/systemsthatship"
  },

  {
    title: "Cloud Engineering",
    icon: "☁️",
    description:
      "Explore AWS, Azure, infrastructure automation and cloud architecture.",
    link:
      "https://github.com/systemsthatship"
  },

  {
    title: "GitOps with Argo CD",
    icon: "🔄",
    description:
      "Build declarative deployment pipelines using GitOps, Argo CD, Helm and Kubernetes.",
    link:
      "https://github.com/systemsthatship"
  },

  {
    title: "Platform Engineering",
    icon: "🏗️",
    description:
      "Build internal developer platforms, golden paths and self-service infrastructure.",
    link:
      "https://github.com/systemsthatship"
  },

  {
    title: "AI Agent Engineering",
    icon: "🤖",
    description:
      "Explore intelligent agents, MCP, AI-powered operations and production AI systems.",
    link:
      "https://github.com/systemsthatship"
  }

];

const courseGrid = document.getElementById("courseGrid");

const searchInput = document.getElementById("courseSearch");

function renderCourses(courseList) {

  courseGrid.innerHTML = "";

  if (courseList.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "No courses found.";
    courseGrid.appendChild(message);
    return;
  }

  courseList.forEach((course, index) => {

    const card = document.createElement("article");
    card.className = "course-card";

    const number = document.createElement("span");
    number.className = "course-number";
    number.textContent =
      String(index + 1).padStart(2, "0") + " / COURSE";

    const icon = document.createElement("div");
    icon.className = "course-icon";
    icon.textContent = course.icon;

    const title = document.createElement("h3");
    title.textContent = course.title;

    const description = document.createElement("p");
    description.textContent = course.description;

    const link = document.createElement("a");
    link.className = "course-link";
    link.href = course.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Explore Course →";

    card.append(
      number,
      icon,
      title,
      description,
      link
    );

    courseGrid.appendChild(card);

  });

}

// INITIAL LOAD

renderCourses(courses);

// SEARCH

searchInput.addEventListener("input", () => {

  const query = searchInput.value.toLowerCase();

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(query) ||
    course.description.toLowerCase().includes(query)
  );

  renderCourses(filteredCourses);

});

// MOBILE MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });

});

// COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();