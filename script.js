
let input = document.getElementById("city");
let searchbtn = document.getElementById("search");
let body = document.getElementById("result");

searchbtn.addEventListener("click", function(){

    let city = input.value.trim();

    if(city == ""){
        body.innerHTML = "Please Enter City Name";
        return;
    }

    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;

    fetch(url)
    .then(function(response){
        if(!response.ok){
            throw new Error("API error " + response.status);
        }
        return response.json();
    })
    .then(function(data){

        if(!data.results || data.results.length == 0){
            throw new Error("City not found!");
        }

        let latitude = data.results[0].latitude;
        let longitude = data.results[0].longitude;

       let weatherurl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;

        return fetch(weatherurl);
    })
    .then(function(response){
        if(!response.ok){
            throw new Error("Weather API error");
        }
        return response.json();
    })
    .then(function(data){
        let temperature = data.current.temperature_2m;
        let humidity = data.current.relative_humidity_2m;
        let wind = data.current.wind_speed_10m;
        let weather = data.current.weather_code;

        let condition = "";

if(weather == 0){
    condition = "sunny";
}
else if(weather == 1 || weather == 2 || weather == 3){
    condition = "cloudy";
}
else if(weather == 45 || weather == 48){
    condition = "foggy";
}
else if(weather >= 51 && weather <= 67){
    condition = "rainy";
}
else if(weather >= 71 && weather <= 77){
    condition = "snowy";
}
else if(weather >= 80 && weather <= 82){
    condition = "rainy";
}
else if(weather >= 95 && weather <= 99){
    condition = "stormy";
}
let image = "";
if(condition == "sunny"){
   image = `https://d1pra95f92lrn3.cloudfront.net/media/thumb/1125_fit512.jpg`;
}else if(condition == "cloudy"){
image = `https://t3.ftcdn.net/jpg/03/10/45/78/360_F_310457894_HIpFBaxSQxiptoVgx0y1o4ZGXyH92YO9.jpg`;
}
else if(condition == "foggy"){
    image = `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS3t3lpJoShDhAhEsWA0xpAczQqOqRuGIojYiDO2I6BEf7zpRbdnKwnWc&s=10`;
}else if(condition == "rainy"){
    image = `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJoL_NvSgOVEhxRKjWsVHJGNMubFosjCv1lIoAkaYXVg&s=10`;
}else if(condition == "snowy"){
    image = `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUVxYPHDG6oHRt4Br2EfwJ2nGMVoip3TV1bCJjCEyD0Q&s=10`;
}else if(condition == "stormy"){
    image = `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7V9wp-4pc3Pqa4X8O-UgePfzP6ZOcdoRfmsyjEZqFuA&s=10`;
}
        body.innerHTML = `
            <h2>${city}</h2>
            <img src = "${image}" alt = "${condition}">
            <p>Temperature : ${temperature} °C</p>
            <p> Humidity : ${humidity}%</p>
            <p> Wind : ${wind} km/h</p>
        `;
    })
    .catch(function(error){
        body.innerHTML = `<p>${error.message}</p>`;
    });

});
