
let input = document.getElementById("city");
let searchbtn = document.getElementById("search");
let body = document.getElementById("result");
searchbtn.addEventListener("click", function(){
     let city = input.value;
      let apiKey = "25c37eba1e35b87450d81a27396f4f5b ";
       if(input.value.trim()==""){
         body.innerHTML = "Please Enter City Name"; 
         return; }
          let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`; 
          fetch(url) 
          .then(function(response)
          { if(!response.ok){ 
            throw new Error("city not found"); 
        } return response.json(); }) 
        .then(function(data)
        { let cityname = data.name; 
            let temperature = data.main.temp; 
            let humidity = data.main.humidity; 
            let weatherdescript = data.weather[0].description; 
            body.innerHTML = ` <h2>${cityname}</h2>
             <p>${temperature} °C</p>
             <p>${humidity} %</p> 
             <p>${weatherdescript}</p>`; 
            })
              .catch(function(error){
                 body.innerHTML = `<p>${error.message}</p>` }) 
                });
              