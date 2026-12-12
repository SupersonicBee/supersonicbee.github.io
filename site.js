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

if (inquiryEmail && inquiryTopic) {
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
}

const scopeBrowser = document.querySelector(".scope-browser");

if (scopeBrowser) {
  const scopes = Array.from(scopeBrowser.querySelectorAll("details"));
  const bodies = scopes.map((scope) => scope.querySelector(".scenario-body"));
  const panels = document.createElement("div");
  panels.className = "scope-panels";
  const desktop = matchMedia("(min-width: 761px)");
  const options = document.createElement("fieldset");
  options.className = "scope-options";
  options.setAttribute("aria-labelledby", "scenarios-title");

  function selectPanel(index) {
    bodies.forEach((body, position) => { body.inert = position !== index; });
  }

  const selectors = scopes.map((scope, index) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "selected-scope";
    label.append(input, scope.querySelector("summary").textContent);
    options.append(label);
    input.addEventListener("change", () => selectPanel(index));
    return input;
  });

  function updateScopeLayout() {
    if (desktop.matches) {
      const selected = Math.max(0, scopes.findIndex((scope) => scope.open));
      panels.append(...bodies);
      scopeBrowser.append(panels);
      selectPanel(selected);
      selectors[selected].checked = true;
      scopeBrowser.prepend(options);
    } else {
      options.remove();
      scopes.forEach((scope, index) => {
        scope.append(bodies[index]);
        bodies[index].inert = false;
        scope.open = false;
      });
      panels.remove();
    }
    scopeBrowser.classList.toggle("has-selector", desktop.matches);
  }

  updateScopeLayout();
  desktop.addEventListener("change", updateScopeLayout);
}

const pageScroll = document.querySelector(".page-scroll");

if (pageScroll) {
  // The page scrolls below the header, so the browser neither sends it scroll
  // keys from outside nor restores its position after Back or a reload.
  let saveTimer;

  function savePosition() {
    clearTimeout(saveTimer);
    if (document.readyState !== "complete") return;
    history.replaceState({ ...history.state, scrollTop: pageScroll.scrollTop }, "");
  }

  function savePositionSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(savePosition, 150);
  }

  function restorePosition() {
    clearTimeout(saveTimer);
    const top = history.state?.scrollTop;
    if (typeof top === "number") pageScroll.scrollTo({ top, behavior: "instant" });
    else savePositionSoon();
  }

  history.scrollRestoration = "manual";
  if (history.state) restorePosition();
  // Firefox scrolls to the URL fragment after the load event.
  addEventListener("load", () => requestAnimationFrame(() => setTimeout(restorePosition)), { once: true });
  addEventListener("popstate", restorePosition);
  addEventListener("pagehide", savePosition);
  pageScroll.addEventListener("scroll", savePositionSoon);
  document.addEventListener("click", (event) => {
    if (event.target.closest("a")) savePosition();
  }, true);

  document.addEventListener("keydown", (event) => {
    const focused = document.activeElement;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (pageScroll.contains(focused) || (event.key === " " && focused !== document.body)) return;

    const pageStep = pageScroll.clientHeight * 0.875;
    const steps = {
      ArrowDown: 40,
      ArrowUp: -40,
      PageDown: pageStep,
      PageUp: -pageStep,
      " ": event.shiftKey ? -pageStep : pageStep,
      Home: -pageScroll.scrollHeight,
      End: pageScroll.scrollHeight,
    };
    if (!(event.key in steps)) return;

    event.preventDefault();
    pageScroll.scrollBy({ top: steps[event.key] });
  });
}
