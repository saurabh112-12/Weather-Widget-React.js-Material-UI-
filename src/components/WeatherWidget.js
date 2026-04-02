import React, { useState } from 'react';
import { TextField, Button, Card, CardContent, Typography, Box, Grid } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';

const WeatherWidget = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const API_KEY = "~"; // Yahan apni API Key daalo

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      setWeather(response.data);
    } catch (error) {
      alert("City nahi mili, sahi naam daalo!");
    }
  };

  return (
    <Box sx={{ maxWidth: 400, margin: '50px auto', textAlign: 'center', p: 2 }}>
      <Typography variant="h4" gutterBottom>Weather App</Typography>
      
      {/* Search Bar */}
      <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
        <TextField 
          label="Enter City" 
          variant="outlined" 
          fullWidth 
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <Button variant="contained" onClick={fetchWeather}>
          <SearchIcon />
        </Button>
      </Box>

      {/* Weather Result Card */}
      {weather && (
        <Card sx={{ background: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
          <CardContent>
            <Typography variant="h5">{weather.name}, {weather.sys.country}</Typography>
            <Typography variant="h2" sx={{ my: 2 }}>{Math.round(weather.main.temp)}°C</Typography>
            <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
              {weather.weather[0].description}
            </Typography>
            
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={6}>
                <Typography>Humidity: {weather.main.humidity}%</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography>Wind: {weather.wind.speed} km/h</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default WeatherWidget;