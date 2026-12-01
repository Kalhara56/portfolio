const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigation");
const filters = document.querySelector(".filters");
const filterStatus = document.querySelector("#filter-status");
const projects = [...document.querySelectorAll(".project")];
const filterButtons = [...filters.querySelectorAll("button")];
const mobileViewport = matchMedia("(max-width: 680px)");

document.documentElement.classList.add("js");

function closeMenu() {
  navigation.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}

function syncMenu() {
  menu.hidden = !mobileViewport.matches;
  closeMenu();
}

menu.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(isOpen));
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});

mobileViewport.addEventListener("change", syncMenu);
syncMenu();

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  const filter = button.dataset.filter;
  filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  for (const project of projects) {
    project.hidden = filter !== "All" && project.dataset.type !== filter;
  }

  const count = projects.filter((project) => !project.hidden).length;
  filterStatus.textContent = count + " projects shown.";
});

const contactForm = document.querySelector("#contact-form");
contactForm.hidden = false;
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const subject = encodeURIComponent(fields.get("subject").trim());
  const message = fields.get("message").trim();
  const sender = fields.get("name").trim() + " <" + fields.get("email").trim() + ">";
  const body = encodeURIComponent([message, "", "From: " + sender].join("\r\n"));
  window.location.href = "mailto:himashakalhara230@gmail.com?subject=" + subject + "&body=" + body;
});
