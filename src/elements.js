export function createDateElement(date) {
  let element = document.createElement("div");
  date = date.split("-");
  element.id = dayCount;
  dayCount++;
  element.textContent = `${date[1]}/${date[2]}`;
  element.addEventListener("click", () => {
    console.log(element.textContent);
  });
  return element;
}
