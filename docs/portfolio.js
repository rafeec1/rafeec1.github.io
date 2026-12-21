function renderPortfolio() {
  const main = document.querySelector("main");
  const make = (tag, className, copy) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (copy) node.textContent = copy;
    return node;
  };
  function anchor(label, href, className) {
    const link = make("a", className, label);
    link.href = href;
    return link;
  }
  function picture(src, alt) {
    const img = make("img");
    img.src = src;
    img.alt = alt;
    return img;
  }
  function specs(project) {
    const list = make("dl", "specs");
    for (const [label, value] of project.specs) {
      const pair = make("div");
      pair.append(make("dt", "", label), make("dd", "", value));
      list.append(pair);
    }
    return list;
  }
  function projectCard(project, featured = false) {
    const card = anchor("", "?project=" + encodeURIComponent(project.id), featured ? "card flagship" : "card");
    const media = make("div", "drawing");
    media.append(picture(project.cover, project.coverAlt), make("span", "drawing-id", project.code));
    const copy = make("div", "card-copy");
    copy.append(make("div", "eyebrow", featured ? "Featured build  /  " + project.code : project.field),
      make(featured ? "h2" : "h3", "", project.title), make("p", "", project.summary),
      make("span", "read", featured ? "Open case study" : "Open record"));
    card.append(media, copy, specs(project));
    card.setAttribute("aria-label", "View project record for " + project.title);
    return card;
  }
  function home() {
    const title = make("section", "intro wrap");
    const intro = make("div");
    intro.append(make("h1", "", "Rafee Chowdhury"));
    const location = make("div", "intro-note");
    location.append(make("strong", "", "Electrical Engineering"), make("span", "", "University of Calgary"));
    title.append(intro, location);
    const catalog = make("section", "wrap catalog");
    catalog.id = "projects";
    const flagship = projects.find(p => p.id === profile.flagship) || projects[0];
    catalog.append(projectCard(flagship, true), make("h2", "section-label", "Project index"));
    const cards = make("div", "cards");
    projects.filter(p => p !== flagship).forEach(p => cards.append(projectCard(p)));
    catalog.append(cards);
    const about = make("section", "wrap about");
    about.id = "about";
    about.append(make("h2", "section-label", "About"), make("p", "", profile.about));
    for (const [key, label] of [["github","GitHub"], ["linkedin","LinkedIn"], ["resume","Résumé"]]) {
      if (profile[key]) about.append(anchor(label, profile[key], "text-link"));
    }
    main.append(title, catalog, about);
  }
  function record(project) {
    document.title = project.title + " | Rafee Chowdhury";
    const article = make("article", "wrap record");
    article.append(anchor("Return to project index", "index.html#projects", "text-link"),
      make("p", "eyebrow", [project.code, project.field, project.status].join(" / ")),
      make("h1", "", project.title), make("p", "lede", project.summary), specs(project));
    const overview = make("section", "overview");
    const description = make("div");
    description.append(make("h2", "", "Design objective"), make("p", "", project.objective),
      make("h2", "", "Approach"), make("p", "", project.approach));
    const cover = make("figure");
    cover.append(picture(project.cover, project.coverAlt), make("figcaption", "", project.coverCaption));
    overview.append(description, cover);
    article.append(overview, make("h2", "section-label", "Design evidence"));
    const steps = make("ol", "evidence");
    for (const stage of project.evidence) {
      const step = make("li");
      step.append(make("h3", "", stage.title));
      const figure = make("figure");
      if (stage.image) {
        const fullSize = anchor("", stage.image);
        fullSize.append(picture(stage.image, stage.alt || stage.slot));
        figure.append(fullSize);
        if (stage.caption) figure.append(make("figcaption", "", stage.caption));
      } else {
        const slot = make("div", "empty");
        slot.append(make("span", "eyebrow", "Evidence placeholder"), make("strong", "", stage.slot));
        figure.append(slot);
      }
      step.append(figure);
      steps.append(step);
    }
    article.append(steps);
    if (project.result) article.append(make("h2", "section-label", "Test result"), make("p", "", project.result));
    if (project.repo) article.append(anchor("Source code", project.repo, "text-link"));
    if (project.report) article.append(anchor("Project report", project.report, "text-link"));
    main.append(article);
  }
  const id = new URLSearchParams(location.search).get("project");
  const selected = projects.find(p => p.id === id);
  if (selected) record(selected);
  else home();
}

renderPortfolio();
