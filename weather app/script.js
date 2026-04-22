let weather_card=document.querySelector(".weather_card")
      let search_history=document.querySelector(".search_history");
      let city_input = document.querySelector("#city");
      let search_button = document.querySelector("#search");
      let api_key = "50eded924b155403a69fa274fa5cfbda";

      search_button.addEventListener("click", async () => {
        const city_name = city_input.value;
        await getData(city_name);
        storeData(city_name);
      });

      async function getData(city_name) {
        try {
          let url = `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${api_key}`;
          let data = await fetch(url);
          let response = await data.json();
          console.log(response);
          getWeatherInfo(response)
        } catch (error) {
          console.error(error);
        }

        
      }


      function storeData(city_name) {
        let history = JSON.parse(localStorage.getItem("city")) || [];

        // Add new city if it's not already in the list
        if (!history.includes(city_name)) {
          history.push(city_name);
          localStorage.setItem("city", JSON.stringify(history));
          console.log("Saved to Local Storage:", city_name);
        } 
        displayCity(history)
      }

      function displayCity(history)
      {
        search_history.innerHTML="<h2>Search History</h2>";
        history.forEach((element)=>{
            const city_element=document.createElement("p");
            city_element.className="created_city_history";
            city_element.textContent=element;
            search_history.appendChild(city_element);
        })
      }

      async function getWeatherInfo(response)
      {
        const city=document.createElement("div")
        city.className="details"
        city.innerHTML=`<p>City:</p>
                        <p>${response.name}</p>`;
        city.style.padding="0 1vw"

        const Temperature=document.createElement("div")
        Temperature.className="details"
        Temperature.innerHTML=`<p>Temperature:</p>
                               <p>${response.main.temp}</p>`
        Temperature.style.padding="0 1vw"
        const Weather=document.createElement("div")
        Weather.className="details"
        Weather.innerHTML=`<p>Weather:</p>
                           <p>${response.weather[0].description}</p>`
        Weather.style.padding="0 1vw"

        const Humidity=document.createElement("div")
        Humidity.className="details"
        Humidity.innerHTML=`<p>Humidity:</p>
                            <p>${response.main.humidity}</p>`
        Humidity.style.padding="0 1vw"

        const Wind=document.createElement("div")
        Wind.className="details"
        Wind.innerHTML=`<p>Wind:</p>
                        <p>${response.wind.speed}</p>`
        Wind.style.padding="0 1vw"

        weather_card.appendChild(city)
        weather_card.appendChild(Temperature)
        weather_card.appendChild(Weather)
        weather_card.appendChild(Humidity)
        weather_card.appendChild(Wind)
      }