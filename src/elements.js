const degree = "°C";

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
  info.forEach((i, idx) => {
    let element = document.createElement("td");
    if (idx != 0 && idx != 5) {
      element.textContent = `${i}${degree}`;
    } else {
      element.textContent = i;
    }
    row.appendChild(element);
  });
  return row;
}

export function createCurrentData(data) {
  let container = document.createElement("div");
  const conditions = data.currentConditions;
  container.classList.add("grid");
  container.id = "currentForecastContent";

  let temp = document.createElement("div");
  temp.textContent = `${conditions.temp} ${degree}`;
  temp.id = "current_temp";
  let feelslike = document.createElement("div");
  feelslike.textContent = `Feels like: ${conditions.feelslike}${degree}`;
  let condition = document.createElement("div");
  condition.textContent = `${conditions.conditions}`;
  let precip_chance = document.createElement("div");
  precip_chance.textContent = `Precipitation chance: ${conditions.precipprob}%`;

  container.appendChild(temp);
  container.appendChild(feelslike);
  container.appendChild(condition);
  container.appendChild(precip_chance);

  return container;
}
