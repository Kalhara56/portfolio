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

const particleCanvas = document.querySelector("#pointer-background");
const particleContext = particleCanvas.getContext("2d");
const allowPointerMotion = matchMedia("(prefers-reduced-motion: no-preference) and (any-pointer: fine)");

if (particleContext) {
  const particles = [];
  const colors = ["82, 229, 212", "125, 173, 247", "186, 150, 251"];
  let pointerActive = false;
  let lastMovement = 0;
  let pointerX = 0;
  let pointerY = 0;
  let originX = 0;
  let originY = 0;
  let frame = 0;
  let width = 0;
  let height = 0;

  function resizeParticles() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    particleCanvas.width = Math.round(width * scale);
    particleCanvas.height = Math.round(height * scale);
    particleContext.setTransform(scale, 0, 0, scale, 0, 0);
  }

  function drawParticles(time) {
    particleContext.clearRect(0, 0, width, height);
    if (pointerActive && time - lastMovement > 180) pointerActive = false;
    if (pointerActive) {
      originX += (pointerX - originX) * .19;
      originY += (pointerY - originY) * .19;
      particles.push({ x: originX, y: originY, phase: Math.random() * Math.PI * 2, birth: time });
    }

    while (particles.length && time - particles[0].birth >= 630) particles.shift();

    for (const [index, particle] of particles.entries()) {
      const age = (time - particle.birth) / 630;
      const x = particle.x + Math.cos(particle.phase) * age * 29;
      const y = particle.y + Math.sin(particle.phase) * age * 29;
      const color = colors[index % colors.length];
      const glow = particleContext.createRadialGradient(x, y, 0, x, y, 7);
      glow.addColorStop(0, "rgba(" + color + ", " + ((1 - age) * .64) + ")");
      glow.addColorStop(1, "rgba(" + color + ", 0)");
      particleContext.fillStyle = glow;
      particleContext.fillRect(x - 7, y - 7, 14, 14);
    }

    frame = pointerActive || particles.length ? requestAnimationFrame(drawParticles) : 0;
  }

  function movePointer(event) {
    if (event.pointerType !== "mouse") return;
    lastMovement = performance.now();
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!pointerActive) {
      originX = pointerX;
      originY = pointerY;
      pointerActive = true;
    }
    if (!frame) frame = requestAnimationFrame(drawParticles);
  }

  function clearPointer() {
    pointerActive = false;
  }

  function syncPointerEffects() {
    if (allowPointerMotion.matches) {
      resizeParticles();
      window.addEventListener("resize", resizeParticles, { passive: true });
      window.addEventListener("pointermove", movePointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", clearPointer);
      window.addEventListener("blur", clearPointer);
      return;
    }

    window.removeEventListener("resize", resizeParticles);
    window.removeEventListener("pointermove", movePointer);
    document.documentElement.removeEventListener("pointerleave", clearPointer);
    window.removeEventListener("blur", clearPointer);
    clearPointer();
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    particles.length = 0;
    particleContext.clearRect(0, 0, width, height);
  }

  allowPointerMotion.addEventListener("change", syncPointerEffects);
  syncPointerEffects();
}
