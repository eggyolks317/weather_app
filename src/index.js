import "./styles.css";
console.log("Hello World");

async function getData(location, date) {
  //https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/[location]/[date1]/[date2]?key=S4CJURFRNZP4NHSAPP63TH3S3
  const data = await fetch(
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" +
      location +
      "/" +
      date +
      "?key=S4CJURFRNZP4NHSAPP63TH3S3&unitGroup=metric",
  );
  const data_json = await data.json();
  console.log(data_json);
  return data_json.days[0];
}

const data_json = await getData("Kaohsiung", "2026-03-04");
console.log(data_json.temp);
