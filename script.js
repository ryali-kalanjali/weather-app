async function getWeather(){

let city =
document.getElementById("city").value;

let apiKey =
"660b22f85cf2fc4a6b5f5f113eaeb2d5";

let url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

let response =
await fetch(url);

let data =
await response.json();

if(data.cod=="404"){

document.getElementById("weather")
.innerHTML =
"<h3>City not found</h3>";

return;

}

displayWeather(data);

}

catch(error){

document.getElementById("weather")
.innerHTML =
"<h3>Something went wrong</h3>";

}

}


function displayWeather(data){

let weatherDiv =
document.getElementById("weather");

let icon =
data.weather[0].icon;

let iconURL =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

weatherDiv.innerHTML = `
<h2>${data.name}</h2>

<img src="${iconURL}">

<p>
Temperature:
${data.main.temp}°C
</p>

<p>
Condition:
${data.weather[0].main}
</p>

<p>
Humidity:
${data.main.humidity}%
</p>
`;

}


document
.getElementById("city")
.addEventListener(
"keypress",

function(event){

if(event.key==="Enter"){

getWeather();

}

});
