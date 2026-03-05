import "./styles.css";
import "normalize.css";
import "./elements.js";
import {
  createCurrentData,
  createDateElement,
  createInfoElement,
  createRow,
  emptyContainer,
} from "./elements.js";
console.log("Hello World");

const location_input = document.querySelector("#location");
const content = document.querySelector("#content");
const lcoation_info = document.querySelector("#location_info");
const error_msg = document.querySelector("#error_msg");
const description = document.querySelector("#description");
const currentForecast = document.querySelector("#currentForecast");
location_input.addEventListener("keydown", (e) => showData(e));

//return today's data
async function getData(location, date = "") {
  try {
    //https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/[location]/[date1]/[date2]?key=S4CJURFRNZP4NHSAPP63TH3S3
    const data = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${date}?key=S4CJURFRNZP4NHSAPP63TH3S3&unitGroup=metric`,
    );
    if (!data.ok) {
      throw new Error(`HTTP error! status: ${data.status}`);
    }
    const data_json = await data.json();
    console.log(data_json);
    error_msg.textContent = "";
    return data_json;
  } catch (error) {
    console.error("Failed to fetch weather data: ", error);
    error_msg.textContent = "Invalid location";
    return null;
  }
}

async function showData(e) {
  if (e.key == "Enter") {
    e.preventDefault();
    const location = e.target.value;
    if (!location) {
      return;
    }
    const data_json = await getData(location);
    if (data_json) {
      //future forecast info
      const days = data_json.days;
      description.textContent = data_json.description;
      emptyContainer(content);
      days.slice(1, 8).forEach((data) => {
        content.appendChild(createRow(data));
      });

      //edit location info
      emptyContainer(lcoation_info);
      let head = document.createElement("h2");
      head.textContent = "Current Location:";
      let loc_info = document.createElement("h2");
      loc_info.textContent = data_json.resolvedAddress;
      loc_info.style.color = "cadetblue";
      lcoation_info.appendChild(head);
      lcoation_info.appendChild(loc_info);

      //currentForecast info
      emptyContainer(currentForecast);
      currentForecast.appendChild(createCurrentData(data_json));
    }
  }
}
