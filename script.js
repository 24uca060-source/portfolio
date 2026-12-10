const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const toast = document.querySelector(".toast");
let toastTimer;

function closeMenu() {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  navigation.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navigation.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme !== "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  const label = isLight ? "Switch to dark theme" : "Switch to light theme";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
});

document.querySelectorAll(".profile-photo").forEach((image) => {
  image.addEventListener("error", () => image.closest(".avatar-frame").classList.add("image-missing"));
});

const filterButtons = document.querySelectorAll(".filter-button");
const skillCards = document.querySelectorAll(".skill-card");
const filterStatus = document.querySelector(".filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    skillCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      if (matches) {
        card.hidden = false;
        requestAnimationFrame(() => card.classList.remove("is-hiding"));
      } else {
        card.classList.add("is-hiding");
        window.setTimeout(() => {
          if (card.classList.contains("is-hiding")) card.hidden = true;
        }, 220);
      }
    });
    filterStatus.textContent = filter === "all" ? "Showing all skill categories." : `Showing ${button.textContent.trim()} skills.`;
  });
});

const projectModal = document.querySelector(".project-modal");
document.querySelector(".project-details-trigger").addEventListener("click", () => projectModal.showModal());
document.querySelector(".modal-close").addEventListener("click", () => projectModal.close());
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) projectModal.close();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = text;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.append(temporaryInput);
  temporaryInput.select();
  const copied = document.execCommand("copy");
  temporaryInput.remove();
  if (!copied) throw new Error("Clipboard access is unavailable.");
}

document.querySelector(".copy-email").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  try {
    await copyText(button.dataset.email);
    showToast("Email address copied!");
  } catch {
    showToast("Couldn’t copy automatically — email: gkm22718@gmail.com");
  }
});

const floatingTop = document.querySelector(".floating-top");
function updateBackToTop() {
  floatingTop.classList.toggle("is-visible", window.scrollY > 420);
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector(".form-feedback");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = formData.get("name").toString().trim();
  const sender = formData.get("email").toString().trim();
  const message = formData.get("message").toString().trim();
  if (name.length < 2 || message.length < 10) {
    formFeedback.textContent = "Please enter a name of at least 2 characters and a message of at least 10 characters.";
    formFeedback.className = "form-feedback is-error";
    return;
  }

  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${sender}`);
  formFeedback.textContent = "Your email draft is ready. Send it from your email app to complete your message.";
  formFeedback.className = "form-feedback is-success";
  window.location.href = `mailto:gkm22718@gmail.com?subject=${subject}&body=${body}`;
});
