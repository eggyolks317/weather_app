import "./styles.css";
import "normalize.css";
import "./elements.js";
import { createDateElement, createInfoElement } from "./elements.js";
console.log("Hello World");

const location_input = document.querySelector("#location");
location_input.addEventListener("keydown", (e) => searchLocation(e));
const date_container = document.querySelector("#date_container");

//return today's data
async function getData(location, date = "") {
  try {
    //https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/[location]/[date1]/[date2]?key=S4CJURFRNZP4NHSAPP63TH3S3
    const data = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${date}?key=S4CJURFRNZP4NHSAPP63TH3S3&unitGroup=metric`,
    );
    if (!data.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data_json = await data.json();
    console.log(data_json);
    return data_json.days;
  } catch (error) {
    console.error("Failed to fetch weather data: ", error);
    throw error;
  }
}

async function searchLocation(e) {
  if (e.key == "Enter") {
    e.preventDefault();
    const location = e.target.value;
    if (!location) {
      return;
    }
    const data_json = await getData(location);
    console.log(data_json.temp);
  }
}

const data_json = await getData("Taipei");
console.log(data_json.temp);
data_json.slice(0, 7).forEach((day) => {
  console.log(day.datetime);
  date_container.appendChild(createDateElement(day.datetime));
});
