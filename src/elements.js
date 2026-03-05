export function createDateElement(date) {
  let element = document.createElement("div");
  date = date.split("-");
  element.textContent = `${date[1]}/${date[2]}`;
  return element;
}

export function emptyContainer(container) {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
}
