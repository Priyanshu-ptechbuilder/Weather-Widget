import SearchBox from './SearchBox.jsx';
import InfoBox from './InfoBox.jsx';
import { useState } from 'react';

export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feels_like :24.84,
        temp: 25.05,
        tempMin:25.05,
        tempMax: 25.05,
        humidity: 47,
        weather: "haze",
    });

    let updateInfo = (result) => {
        setWeatherInfo(result);
    }
    return (
        <div style = {{textAlign: "center"}}>
            <h1>Weather Widget</h1>
            <SearchBox updateInfo = {updateInfo} />
            <InfoBox info = {weatherInfo} />
            
        </div>
    );
}