import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");

    let [error, setError] = useState(false);

    const API_URL  = "API_URL"; // Replace with the actual API URL
    const API_KEY= "API_KEY"; // Replace with your actual API key


    let getWeatherInfo = async(city) => {

        try{
           let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
           let jsonResponse  = await response.json();
        // console.log(jsonResponse);

        let result = {
            city: city,
            temp: jsonResponse.main.temp, // as temperature is present insid ethe main 
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feels_like: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description, // weather is an array, so we take the first element

        };

        console.log(result);
        return result; 
        } catch (error) {
        throw error; // Propagate the error to be handled in the calling function
    }
    };
    let handleChange = (e) =>  {
        setCity(e.target.value) 
        setError(false); // Reset error state on input change
    };

    let handleSubmit = async (e) => {

        try{
            
            e.preventDefault();
            console.log(city);
            setCity(""); // Clear the input after submission
            let info = await getWeatherInfo(city); // Fetch weather info
            updateInfo(info); // Update the parent component with the new info
            setCity(""); // Clear the input field after submission
        } catch(error){
            setError(true)
        }
        
    }

    return (
        <div className="SearchBox">
        {/* <h3>Search for the weather</h3> */}
        <form onSubmit={handleSubmit}>
            <TextField id="City Name" 
            label="City Name" 
            variant="outlined" 
            required
            value = {city}
            onChange = {handleChange}/>
            <br></br><br></br>
            <Button variant="contained"  type= "submit" 
            >Send</Button>

    {error &&<p style = {{color: "red"}}>No such place exist</p>}
        </form> 
        </div>

    )
    
}