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

function createCallRequestLink() {
  const subject = "Request for a conversation about a potential opportunity";
  const body = [
    "Hello Dominique,",
    "",
    "I'm contacting you because your profile combines enterprise architecture leadership, finance-domain experience, technology strategy, large-scale transformation, and delivery experience. I think this opportunity may align with your background and your openness to leadership, enterprise strategy, or AI roles.",
    "",
    "Role and level:",
    "Company and domain:",
    "Leadership or strategy mandate:",
    "AI scope, if relevant:",
    "Location and working arrangement:",
    "",
    "I'd welcome an initial discussion to explore whether there is a mutual fit. If so, we can arrange a call and exchange phone details.",
    "",
    "Best,",
  ].join("\n");
  const link = document.createElement("a");

  link.className = "md-header-phone";
  link.href = `mailto:tewdominique@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
  link.setAttribute(
    "aria-label",
    "Email Dominique Tew to request a call about a potential opportunity"
  );
  link.title = "Request a call by email";

  const label = document.createElement("span");
  label.className = "md-header-phone__label";
  label.textContent = "Request a call";
  link.append(createPhoneIcon(), label);

  return link;
}

function addHeaderOpportunity() {
  const search = document.querySelector(".md-header .md-search");

  if (!search || document.querySelector(".md-header-opportunity")) {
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
    "Raise an opportunity by email for a leadership, enterprise strategy, or AI role"
  );
  opportunity.title = "Email an opportunity proposal";

  const opportunityLabel = document.createElement("span");
  opportunityLabel.className = "md-header-opportunity__label";
  opportunityLabel.textContent = "Raise an Opportunity";
  opportunity.append(createPullRequestIcon(), opportunityLabel);

  const actions = document.createElement("div");
  actions.className = "md-header-actions";
  actions.append(opportunity, createCallRequestLink());
  search.before(createHeaderLocation());
  search.before(actions);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", addHeaderOpportunity, {
    once: true,
  });
} else {
  addHeaderOpportunity();
}
