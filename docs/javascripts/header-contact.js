function createPullRequestIcon() {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  const path = document.createElementNS(namespace, "path");

  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("class", "md-header-opportunity__icon");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");
  path.setAttribute(
    "d",
    "M6 6v12M6 8h5a6 6 0 0 1 6 6v2m-3-3 3 3 3-3"
  );
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "2");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  icon.append(path);

  for (const [cx, cy] of [
    [6, 4],
    [6, 20],
    [17, 18],
  ]) {
    const node = document.createElementNS(namespace, "circle");
    node.setAttribute("cx", cx);
    node.setAttribute("cy", cy);
    node.setAttribute("r", "2");
    node.setAttribute("fill", "currentColor");
    icon.append(node);
  }

  return icon;
}

function createHeaderLocation() {
  const namespace = "http://www.w3.org/2000/svg";
  const location = document.createElement("span");
  const icon = document.createElementNS(namespace, "svg");
  const path = document.createElementNS(namespace, "path");
  const label = document.createElement("span");

  location.className = "md-header-location";
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("class", "md-header-location__icon");
  icon.setAttribute("aria-hidden", "true");
  path.setAttribute(
    "d",
    "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
  );
  path.setAttribute("fill", "currentColor");
  icon.append(path);

  label.className = "md-header-location__label";
  label.textContent = "Hong Kong";
  location.append(icon, label);

  return location;
}

function addSidebarProfileDetails() {
  const navTitle = document.querySelector(".md-nav--primary > .md-nav__title");

  if (
    !navTitle ||
    navTitle.nextElementSibling?.classList.contains(
      "md-sidebar-profile-details"
    )
  ) {
    return;
  }

  const details = document.createElement("div");
  details.className = "md-sidebar-profile-details";

  const location = createHeaderLocation();
  location.className = "md-sidebar-profile-location";

  const citizenship = document.createElement("span");
  citizenship.className = "md-sidebar-profile-citizenship";
  citizenship.textContent = "HK & French";

  details.append(location, citizenship);
  navTitle.after(details);
}

function createPhoneIcon() {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  const path = document.createElementNS(namespace, "path");

  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("class", "md-header-phone__icon");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");
  path.setAttribute(
    "d",
    "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z"
  );
  path.setAttribute("fill", "currentColor");
  icon.append(path);

  return icon;
}

function createDownloadIcon() {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  const path = document.createElementNS(namespace, "path");

  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("class", "md-footer-download__icon");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");
  path.setAttribute(
    "d",
    "M5 20h14v-2H5v2ZM19 9h-4V3H9v6H5l7 7 7-7Z"
  );
  path.setAttribute("fill", "currentColor");
  icon.append(path);

  return icon;
}

function addFooterDownload() {
  const footer = document.querySelector(".md-footer-meta__inner");

  if (!footer || footer.querySelector(".md-footer-download")) {
    return;
  }

  const link = document.createElement("a");
  link.className = "md-footer-download";
  link.href = "assets/Dom_CV_EA_focus_2026.pdf";
  link.download = "Dom_CV_EA_focus_2026.pdf";
  link.setAttribute("aria-label", "Download Dominique Tew's CV as a PDF");

  const label = document.createElement("span");
  label.textContent = "Download CV";
  link.append(createDownloadIcon(), label);
  footer.append(link);
}

function createCallRequestLink() {
  const link = document.createElement("a");

  link.className = "md-header-phone";
  link.href = "https://calendar.app.google/sm3dWFqXkVJFSKp76";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute(
    "aria-label",
    "Choose an available Google Calendar appointment slot to request a call"
  );
  link.title =
    "Choose an available slot and provide your name, email, and LinkedIn profile.";

  const label = document.createElement("span");
  label.className = "md-header-phone__label";
  label.textContent = "Request For Call";
  link.append(createPhoneIcon(), label);

  return link;
}

function addHeaderOpportunity() {
  const search = document.querySelector(".md-header .md-search");

  if (!search) {
    return;
  }

  if (document.querySelector(".md-header-opportunity")) {
    return;
  }

  const subject =
    "Opportunity PR: Leadership, enterprise strategy, or AI role";
  const body = [
    "Hello Dominique,",
    "",
    "I'd like to propose an opportunity for you to consider.",
    "",
    "Role and level:",
    "Company and domain:",
    "Leadership or strategy mandate:",
    "AI scope, if relevant:",
    "Location and working arrangement:",
    "",
    "Your published profile captures your experience to date. The next chapter is open to discussion, and this note is an invitation to assess whether the opportunity is a good fit.",
    "",
    "Best,",
  ].join("\n");
  const opportunity = document.createElement("a");
  opportunity.className = "md-header-opportunity";
  opportunity.href = `mailto:tewdominique@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
  opportunity.setAttribute(
    "aria-label",
    "Raise a PR opportunity by email for a leadership, enterprise strategy, or AI role"
  );
  opportunity.title = "Email an opportunity proposal";

  const opportunityLabel = document.createElement("span");
  opportunityLabel.className = "md-header-opportunity__label";
  opportunityLabel.textContent = "Raise PR opportunity";
  opportunity.append(createPullRequestIcon(), opportunityLabel);

  const actions = document.createElement("div");
  actions.className = "md-header-actions";
  actions.append(opportunity, createCallRequestLink());
  search.before(createHeaderLocation());
  search.before(actions);
}

function initializePage() {
  addSidebarProfileDetails();
  addFooterDownload();
  addHeaderOpportunity();
}

if (typeof document$ !== "undefined") {
  document$.subscribe(initializePage);
} else if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePage, {
    once: true,
  });
} else {
  initializePage();
}
