let main = document.getElementById("main");
let searchForm = document.forms["searchForm"];
let searchButton = document.getElementById("search_icon");
let dimElement = document.getElementById("dim");
window.onload = GetCurrentCity;
let initialCity;
let availableCities = ["baku", "ankara", "london", "seoul", "dubai", "ottawa",
    "islamabad", "istanbul", "rome", "paris", "warsaw", "tokyo"];

function SendRequest(method, url, body = null) {
    return fetch(url,
        {
            method: method,
            body: body ? JSON.stringify(body) : null
        }
    ).then((r) => {
        console.log("r: ", r);
        return r.json();
    })
}

function SearchCity(cityParam = null) {
    let city = cityParam ? cityParam : searchForm["city"].value.trim();
    if (!city) {
        alert("Enter city name");
        return;
    }
    let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=4VUTFRGCXW8KXU482JQMU2S9U`;

    SendRequest("GET", url)
        .then((data) => {
            console.log("data", data);
            FillData(data);
            if (availableCities.filter(c => c == city.toLowerCase()).length != 0) {
                SetBackground(city);
            }
            else {
                SetRandomBg();
            }
        })
        .catch((e) => console.error(e));
    dimElement.style.display = "none";
    searchForm.style.display = "none";
}
function FillData(object) {
    let currentTempElement = document.getElementById("current_temp");
    let temperature = fahrenheitToCelsius(object.currentConditions.temp);
    let condition = object.currentConditions.icon;
    let conditionTxt = object.currentConditions.conditions;
    let conditionImg = document.getElementById("condition_img");
    let conditionTitleElement = document.getElementById("condition_title");
    let cityNameElement = document.getElementById("city_name");
    let cityName = capitalizeFirstLetter(object.address);

    currentTempElement.innerText = temperature;
    conditionImg.src = `IMGS/Conditions/${condition}.svg`;
    conditionTitleElement.innerText = conditionTxt;
    cityNameElement.innerText = cityName;

    //#region nextDay
    let nextDayDateElement = document.getElementById("next_day_date");
    let nextDayDate = object.days[1].datetime;
    let date = new Date(nextDayDate);
    let maxTempElement = document.getElementById("max_temp");
    let minTempElement = document.getElementById("min_temp");
    let maxTemp = fahrenheitToCelsius(object.days[1].tempmax);
    let minTemp = fahrenheitToCelsius(object.days[1].tempmin);
    let forecastCondition = object.days[1].icon;
    let forecastConditionTxt = object.days[1].conditions;
    let forecastConditionImg = document.getElementById("forecast_condition_img");
    let forecastConditionTitleElement = document.getElementById("forecast_title");


    nextDayDateElement.innerText = date.toDateString();
    maxTempElement.innerText = maxTemp + "°";
    minTempElement.innerText = minTemp + "°";
    forecastConditionImg.src = `IMGS/Conditions/${forecastCondition}.svg`;
    forecastConditionTitleElement.innerText = forecastConditionTxt;
    //#endregion nextDay

}
function GetCurrentCity() {
    let url = "http://ip-api.com/json/";
    SendRequest("GET", url)
        .then((data) => {
            initialCity = data.city.toLowerCase();
            SearchCity(data.city);
            SetBackground(initialCity);
        })
        .catch((e) => console.error(e));

}
function SetBackground(city) {
    main.style.backgroundImage = `url('IMGS/BG/${city}.jpg')`;
}
function SetRandomBg() {
    let randomNum = Math.floor(Math.random() * 6);
    main.style.backgroundImage = `url('IMGS/BG/${randomNum}.jpg')`;

}
function OpenSearch() {
    console.log("H")
    dimElement.style.display = "block";
    searchForm.style.display = "block";
}

function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
function fahrenheitToCelsius(fahrenheit) {
    return Math.ceil((fahrenheit - 32) * 5 / 9);
}