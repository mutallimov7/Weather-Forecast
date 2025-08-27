const apiKey = "001de8c06c599d5b14d258cdac72840d";

async function Search(){
    let city=document.getElementById("city").value;
    let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{
        let response=await fetch(url);

        if (!response.ok){
            throw new Error("City not found");
        }

        let data=await response.json();

        document.getElementById("myResult").innerHTML = 
            `<b>${data.name}</b><br><br>
            🌡️ Temperature: ${data.main.temp} °C <br><br>
            ☁️ Weather: ${data.weather[0].description} <br><br>
            💨 Wind speed: ${data.wind.speed} m/s`;
    } 
    
    catch (error){
        document.getElementById("myResult").innerHTML="City didn't find!";
    }
}
