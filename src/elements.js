export function emptyContainer(container) {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
}
export function createRow(data) {
  //data is an object
  let row = document.createElement("tr");
  let date = data.datetime.split("-");
  let info = [
    `${date[1]}/${date[2]}`,
    data.temp,
    data.tempmax,
    data.tempmin,
    data.feelslike,
    data.conditions,
  ];
  info.forEach((i) => {
    let element = document.createElement("td");
    element.textContent = i;
    row.appendChild(element);
  });
  return row;
}
