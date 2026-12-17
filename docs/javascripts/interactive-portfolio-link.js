function updateInteractivePortfolioLink() {
  const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);

  if (!localHosts.has(window.location.hostname)) {
    return;
  }

  const link = document.querySelector("#interactive-portfolio-link");

  if (link) {
    link.href = "http://localhost:5173/";
    link.title = "Open the local portfolio app running on port 5173";
  }
}

if (typeof document$ !== "undefined") {
  updateInteractivePortfolioLink();
  document$.subscribe(updateInteractivePortfolioLink);
} else if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", updateInteractivePortfolioLink, {
    once: true,
  });
} else {
  updateInteractivePortfolioLink();
}
