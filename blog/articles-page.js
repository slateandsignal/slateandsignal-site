const rack = document.getElementById("rack");
const dialog = document.getElementById("issue");

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function cover(article) {
  const front = element("span", "cover");
  const masthead = element("span", "cover-mast");
  const mark = element("img", "cover-mark");
  mark.src = "assets/ampersand.png";
  mark.alt = "";
  const badge = element("span", "masthead-badge");
  badge.append(mark);
  masthead.append("SLATE", badge, "SIGNAL");
  const photo = element("img", "cover-image");
  photo.src = article.image;
  photo.alt = "";
  const title = element("span", "cover-title", article.title);
  if (article.title.length > 49) title.classList.add("cover-title-long");
  front.append(masthead, photo, title);
  return front;
}

for (const article of window.ARTICLES) {
  const slot = element("li", "magazine-slot");
  const link = element("a", "magazine");
  link.href = article.url;
  link.setAttribute("aria-label", article.title);
  const front = cover(article);
  front.setAttribute("aria-hidden", "true");
  link.append(front);
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.getElementById("large-cover").replaceChildren(cover(article));
    document.getElementById("issue-title").textContent = article.title;
    document.getElementById("issue-subtitle").textContent = article.subtitle;
    document.getElementById("read").href = article.url;
    dialog.showModal();
  });
  slot.append(link);
  rack.append(slot);
}

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
