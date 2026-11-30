document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector("#main-nav");

if (menuButton && mainNavigation) {
  menuButton.hidden = false;

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    mainNavigation.classList.remove("is-open");
  }

  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    mainNavigation.classList.toggle("is-open", !expanded);
  });

  mainNavigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });

  matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);
}

const inquiryEmail = document.querySelector("#inquiry-email");
const inquiryTopic = document.querySelector("#inquiry-topic");
const generalInquiry = inquiryEmail.href;

document.querySelectorAll('a[href="#contact"]').forEach((link) => {
  link.addEventListener("click", () => {
    const topic = link.dataset.interest;
    const email = new URL(generalInquiry);
    if (topic) email.search = "?subject=" + encodeURIComponent("SupersonicBee inquiry — " + topic);

    inquiryEmail.href = email.href;
    inquiryTopic.textContent = topic || "";
    inquiryTopic.hidden = !topic;
  });
});
