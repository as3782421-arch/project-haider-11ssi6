// function* numberGenerator() {
//   yield 1;
//   yield 2;
//   yield 3;
// }

// const gen = numberGenerator();

// console.log(gen.next()); // { value: 1, done: false }
// console.log(gen.next()); // { value: 2, done: false }
// console.log(gen.next()); // { value: 3, done: false }
// console.log(gen.next()); // { value: undefined, done: true }

// function add(a) {
//   return function(b) {
//     return function(c) {
//       return a + b + c;
//     };
//   };
// }

// console.log(add(1)(2)(3)); // 6


// const API_KEY="0133cc5316757ac730cc46ae342334e4"
// const search=document.querySelector("@weatherForm")
// const container=document.querySelector(".info")
// search.addEventListener('submit',async(e)=>{
// e.preventDefault()
// const data=city.value
// const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${data}&appid=${API_KEY}`)
// const weatherData=await response.json()
// console.log(weatherData)
// console.log("City:", weatherData.name)
// console.log("Temp:", (weatherData.main.temp-273).toFixed(1),"C")
// console.log("Weather:",weatherData.weather[0].main)
// console.log("Humidity:", weatherData.main.humidity)
// console.log("Wind:", weatherData.wind.speed, "miles/hr")
// container.innerHTML=`<p>City: ${weatherData.name}</p>
// <p>Temp: ${(weatherData.main.temp-273).toFixed(1)}C</p>
// <p>Weather: ${weatherData.weather[0].main}</p>
// <p>Humidity: ${weatherData.main.humidity}</p>
// <p>Wind: ${weatherData.wind.speed} miles/hr</p>` 

// })

// search.addEventListener('submit', async () => {
//     const data = city.value
//     try {
//         const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${data}&appid=[API KEY]`)
//         const weatherData = await response.json()
//         console.log(weatherData)
//         if (weatherData.cod == 200) {
//             container.innerHTML = `<h3>Weather Info</h3>
//             <p>City: ${weatherData.name}</p>
//             <p>Temp: ${(weatherData.main.temp - 273).toFixed(1)}C</p>
//             <p>Weather: ${weatherData.weather[0].main}</p>
//             <p>Humidity: ${weatherData.main.humidity}</p>
//             <p>Wind: ${weatherData.wind.speed} miles/hr</p>`
//         } else {
//             container.innerHTML = `<h3>Weather Info</h3>
//             <p>${weatherData.message}</p>`
//         }
//     } catch (e) {
//         console.log(e)
//     }
// })
function showHistory(){
    history.innerHTML=""
    const cities=JSON.parse(localStorage.getItem("visitedCities"))
    if(cities){
        cities.forEach((city)=>{
            const li=document.createElement("button")
            li.textContent=city
            li.addEventListener("click",()=>{
                searchWeather(city)
            })
            history.appendChild(li)
        })
    }
}

showHistory()