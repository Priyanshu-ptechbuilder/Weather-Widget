import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

import SunnyIcon from '@mui/icons-material/Sunny';    
import WbCloudyIcon from '@mui/icons-material/WbCloudy';           
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';   
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WaterDropIcon from '@mui/icons-material/WaterDrop';         
import BlurOnIcon from '@mui/icons-material/BlurOn';   
import SearchIcon from '@mui/icons-material/Search';            
import PublicIcon from '@mui/icons-material/Public';
            

import "./InfoBox.css";
export default function InfoBox({ info }) {
  // let info = {
  //     city: "Delhi",
  //     feels_like :24.84,
  //     temp: 25.05,
  //     tempMin:25.05,
  //     tempMax: 25.05,
  //     humidity: 47,
  //     weather: "haze",
  // };  no longer this objecct is passed as a prop from WeatherApp.jsx
let weather = info.weather.toLowerCase(); // ensure consistency

let imageUrl = 
  weather.includes("rain") ? "https://images.unsplash.com/photo-1605035015406-54c130d0bf89?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" :
  weather.includes("cloud") ? "https://plus.unsplash.com/premium_photo-1667143327769-1c36fd30a7c6?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" :
  weather.includes("haze") ? "https://images.unsplash.com/photo-1514911620166-71d61f3dc3bc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" :
  weather.includes("snow") ? "https://images.unsplash.com/photo-1537039144207-07d7fb037bdf?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" :
  weather.includes("thunder") ? "https://images.unsplash.com/photo-1492011221367-f47e3ccd77a0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" :
  info.temp > 30 ? "https://images.unsplash.com/photo-1582122423889-4dc16dfca9f4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" :
  info.temp < 10 ? "https://images.unsplash.com/photo-1505944201382-1ed4505d5c28?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" :
  "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


const getWeatherIcon = (weather) => {
  weather = weather.toLowerCase();

  if (weather.includes("rain") || weather.includes("drizzle")) return <WaterDropIcon />;
  if (weather.includes("cloud") || weather.includes("overcast")) return <WbCloudyIcon />;
  if (weather.includes("clear") || weather.includes("sun")) return <SunnyIcon />;
  if (weather.includes("snow")) return <AcUnitIcon />;
  if (weather.includes("thunder") || weather.includes("storm")) return <ThunderstormIcon />;
  if (weather.includes("haze") || weather.includes("fog") || weather.includes("mist") || weather.includes("smoke")) return <SearchIcon />;
  
  return <PublicIcon />;
};


  return (
    <div className="InfoBox">
      <div className="CardContainer">
        {/* <h2>Weather-Infor = {}</h2> */}
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image= { imageUrl}
                
               
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
             {info.city} <span style={{ marginLeft: "8px" }}>{getWeatherIcon(info.weather)}</span>

            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}component ="div">
              <div>Temperature: {info.temp}&deg;C</div>
              <div>Humidity: {info.humidity}%</div>
              <div>Min Temperature: {info.tempMin}&deg;C</div>
              <div>Max Temperature: {info.tempMax}&deg;C</div>
              <div>Feels Like: {info.feels_like}&deg;C</div>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
