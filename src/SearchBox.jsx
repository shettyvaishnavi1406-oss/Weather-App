import TextField from '@mui/material/TextField';
import "./SearchBox.css"
import Button from '@mui/material/Button';
import { useState } from 'react';
import Alert from '@mui/material/Alert';
export default function SearchBox({updateInfo}){
    let  [city, setCity] = useState("");
    let  [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "c25ac2138808704d3de29e127bdf8326"

    let getWeatherInfo=async()=>{
        try{
            let response= await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                minTemp: jsonResponse.main.temp_min,
                maxTemp: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike :jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description
            }
            console.log(result);
            return result;
        }catch(err){
            throw err;
        }
        
    }

    let handlechange = (event) =>{
        setCity(event.target.value);      
    }

    let handleSubmit = async (event) =>{
        try{
            event.preventDefault();
            console.log(city);
            setCity("");
            let  newInfo = await getWeatherInfo();
            updateInfo(newInfo);
        }catch(err){
            setError(true)
        }
        
    }

    return(
        <>
        <div className='searchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="standard" value={city} onChange={handlechange} required/>
                <br></br>
                <br></br>
                <Button variant="contained" type='submit' size="small" >Search</Button>
                {error && <Alert severity="error">No such city found</Alert>}
            </form>
        </div>
        
        </>
    )
}