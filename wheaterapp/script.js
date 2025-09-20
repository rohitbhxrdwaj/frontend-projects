let target = 'Mumbai';

const fetchResults = async (targetLoc) => {
  let url = `http://api.weatherapi.com/v1/current.json?key=dfca0d7e2add4fb08b344859252009&q=${targetLoc}&aqi=no`;

  const res = await fetch(url);
  const data = await res.json();
  console.log(data);

  let locationName = data.location.name;
  let time = data.current.last_updated;
  let tmp = data.current.temp_c;
  let condition = data.current.condition.text;

  const element = document.getElementsByClassName("loc")[0];
  if (element) element.innerHTML = locationName;

  const elementtwo = document.getElementsByClassName("tad")[0];
  if (elementtwo) elementtwo.innerHTML = time;

  const elementthree = document.getElementsByClassName("temp")[0];
  if (elementthree) elementthree.innerHTML = tmp + "°C";

  const conditionElement = document.querySelector(".condition p:first-child");
  if (conditionElement) conditionElement.innerHTML = condition;
};

// Handle search form submit
function searchLoc(e) {
  e.preventDefault();
  let target = document.querySelector(".seachfield").value;
  if (target.trim() !== "") {
    fetchResults(target);
  }
}

// Attach event listener to the form (outside fetchResults)
const form = document.querySelector("form");
form.addEventListener("submit", searchLoc);

// Initial fetch (default city)
fetchResults(target);
