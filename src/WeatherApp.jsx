import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city:"Delhi",
        feelsLike: 24,
        temp: 25.05,
        minTemp: 25.05,
        maxTemp: 25.05,
        humidity: 47,
        weather: "haze"
    })

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }

    return(
        <>
        <h2 style={{textAlign:"center"}}>Weather App</h2>
        <SearchBox updateInfo={updateInfo}/>
        <br></br>
        <InfoBox info={weatherInfo}/>

        </>
    )
}

//weather info state variable will always have updated weather info which will be passed as a prop
//search 