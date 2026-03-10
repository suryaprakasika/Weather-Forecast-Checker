function login(){

var mobile=document.getElementById("mobile").value;

if(mobile.length==10){

document.getElementById("loginPage").style.display="none";
document.getElementById("mainPage").style.display="block";

}

else{

alert("Enter valid 10 digit mobile number");

}

}


function toggleMode(){

document.body.classList.toggle("dark");

}


function checkWeather(){

var temp=Math.floor(Math.random()*40);
var humidity=Math.floor(Math.random()*100);
var wind=Math.floor(Math.random()*20);

document.getElementById("temp").innerHTML="Temperature: "+temp+" °C";
document.getElementById("humidity").innerHTML="Humidity: "+humidity+" %";
document.getElementById("wind").innerHTML="Wind Speed: "+wind+" km/h";


if(temp>30){

document.getElementById("icon").innerHTML="☀️";

}

else if(temp<10){

document.getElementById("icon").innerHTML="❄️";

}

else{

document.getElementById("icon").innerHTML="☁️";

}


/* PACKING SUGGESTIONS */

if(temp>30){

document.getElementById("packing").innerHTML="☀️ Hot Weather → Carry water bottle and cap 🧢";

}

else if(temp<10){

document.getElementById("packing").innerHTML="❄️ Cold Weather → Carry jacket 🧥";

}

else{

document.getElementById("packing").innerHTML="🌧️ Rain Expected → Carry umbrella ☂️";

}


/* SUNRISE SUNSET */

document.getElementById("sunrise").innerHTML="Sunrise: 6:10 AM";
document.getElementById("sunset").innerHTML="Sunset: 6:25 PM";


/* WEATHER ALERTS */

if(temp>35){

document.getElementById("alerts").innerHTML="🔥 Heat Wave Alert! Avoid travelling in afternoon.";

}

else if(temp<5){

document.getElementById("alerts").innerHTML="❄️ Cold Wave Alert! Wear warm clothes.";

}

else{

document.getElementById("alerts").innerHTML="🌤️ No severe weather alerts.";

}

}



function getLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(showPosition);

}

else{

document.getElementById("locationWeather").innerHTML="Geolocation not supported.";

}

}


function showPosition(position){

var lat=position.coords.latitude;
var lon=position.coords.longitude;

document.getElementById("locationWeather").innerHTML=
"Latitude: "+lat+"<br>Longitude: "+lon+"<br>Weather: Pleasant";

}