// today variables
var todayName = document.getElementById("today-date-day-name");
var todayNumber = document.getElementById("today-date-day-num");
var todayMonth = document.getElementById("today-date-month");
var todayLocation = document.getElementById("today-location");
var todayTemp = document.getElementById("today-temp");
var todayConditionImg = document.getElementById("today-condition-img");
var todayConditionText = document.getElementById("today-condition-text");
var humidity = document.getElementById("humidity");
var wind = document.getElementById("wind");
var windDirection = document.getElementById("wind-direction");

var weatherData;

// next Data
var nextDay = document.getElementsByClassName("next-day-name");
var nextMaxTemp = document.getElementsByClassName("next-max-temp");
var nextMinTemp = document.getElementsByClassName("next-min-temp");
var nextConditionImg = document.getElementsByClassName("next-condition-img");
var nextConditionText = document.getElementsByClassName("next-condition-text");


// search input
var searchInput = document.getElementById("search");



async function getWeatherData(city){
    var weatherResponse = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=5c80809182da49b0a41151953250209&q=${city}&days=3`);
    weatherData = await weatherResponse.json();
    return weatherData;
}

async function startApp(city){
    weatherData = await getWeatherData(city);
    if(!weatherData.error){
        displayData(weatherData);
        displayNextData(weatherData);
    }else{
        // console.log("Error Message", weatherData.error.message);
    }
}

startApp("cairo");

function displayData(data){
    // console.log(data);
    var todayDate = new Date();
    todayName.innerHTML =  todayDate.toLocaleDateString("en-Us", {
        weekday: "long"
    });

    todayNumber.innerHTML = todayDate.toLocaleDateString("en-US", {
        day: "numeric"
    });

    todayMonth.innerHTML =  todayDate.toLocaleDateString("en-Us", {
        month: "long"
    }); 

    todayLocation.innerHTML = data.location.name;
    todayTemp.innerHTML = data.current.temp_c;
    todayConditionImg.setAttribute('src', 'https:' + data.current.condition.icon);
    todayConditionText.innerHTML = data.current.condition.text;
    humidity.innerHTML = data.current.humidity + "%";
    wind.innerHTML = data.current.wind_kph + "km/h";
    windDirection.innerHTML = data.current.wind_dir; 
}





function displayNextData(data){
    var forecastData = data.forecast.forecastday;
    for(var i=0 ; i<2 ; ++i){
        var forecastDate = new Date(forecastData[i + 1].date);
        nextDay[i].innerHTML =  forecastDate.toLocaleDateString("en-Us", {
            weekday: "long"
        });

        nextConditionImg[i].setAttribute("src", "https:"+forecastData[i + 1].day.condition.icon);

        nextMaxTemp[i].innerHTML = forecastData[i + 1].day.maxtemp_c; 
        nextMinTemp[i].innerHTML = forecastData[i + 1].day.mintemp_c;
        nextConditionText[i].innerHTML = forecastData[i + 1].day.condition.text;

    }
}


var search = document.getElementById('search');


search.addEventListener('input', function(){
    if(search.value != ""){
      startApp(search.value);
    }
    else{
      startApp("cairo");
    }
});





// menu
let main_nav = document.getElementsByClassName('main-nav')[0];
let nav_elements = document.getElementById('nav-elements');
let open_menu = document.getElementsByClassName('open-icon')[0];
let close_menu = document.getElementsByClassName('close-icon')[0];
menu.addEventListener('click', () =>{
  main_nav.classList.toggle('open-nav');  
  nav_elements.classList.toggle('open-menu');  
  open_menu.classList.toggle('d-none');
  close_menu.classList.toggle('d-none');
});



// hover
let child_active = Array.from(document.getElementsByClassName('child-active'));
let active = document.getElementsByClassName('active')[0];
child_active.forEach((e) => {
  e.addEventListener('mouseenter',() => {
    active.classList.add('disable-active');
  });
  e.addEventListener('mouseleave',() => {
    active.classList.remove('disable-active');
  });
})