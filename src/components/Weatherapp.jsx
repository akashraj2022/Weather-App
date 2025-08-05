import axios, { Axios } from 'axios';
import React, { useState } from 'react'

const Weatherapp = () => {

  const [city, setCity] = useState('')
  const [weatherData, setWeatherData] = useState(null);
  const API_KEY = 'f00c38e0279b7bc85480c3fe775d518c';

  const fetchWeather = async () => {
    try {
      const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      setWeatherData(response.data);
    } catch (error) {
      alert('City not found');
    }
  };

  // const toDateFunction = () => {
  //   const months = [
  //     "January",
  //     "February",
  //     "March",
  //     "April",
  //     "May",
  //     "June",
  //     "July",
  //     "August",
  //     "September",
  //     "October",
  //     "November",
  //     "December",
  //   ];
  //   const WeekDays = [
  //     "Sunday",
  //     "Monday",
  //     "Tuesday",
  //     "Wednesday",
  //     "Thursday",
  //     "Friday",
  //     "Saturday",
  //   ];
  //   const currentDate = new Date();
  //   const date = `${WeekDays[currentDate.getDay()]} ${currentDate.getDate()} ${months[currentDate.getMonth()]
  //     }`;
  //   return date;
  // };

  return (
    <>
      <header class="navbar" id='navbar'>
        <a className="navbar-brand " id='navbar-brand' href="#">Weather-App</a>
      </header>
      <div className="container w-25 my-4  p-2 rounded">
        <div className="d-flex " >
          <input className="form-control me-2 mx-2 border rounded border-dark shadow-lg  "
            type="text"
            placeholder="Enter City Name"
            value={city}
            onChange={(e) => setCity(e.target.value)} />
          <button className="btn btn-outline-danger mx-2 shadow-lg " type="submit" onClick={fetchWeather} > Search </button>
        </div>

        {weatherData && (
          <div className="text-center my-4 animate__animated animate__fadeIn">
            <div className="fs-1 fw-bold text-white my-2 text-glow">
              {weatherData.name}, {weatherData.sys.country}
            </div>

            <div className="fs-2 fw-bold my-3 text-primary temp-box">
              <span className="fs-1 d-block">{weatherData.main.temp}°C</span>
              <span className="fs-4 d-block text-warning weather-fade">
                Weather: {weatherData.weather[0].description}
              </span>
            </div>

            {/* <div className="fw-bold my-3">
              <span className="fs-2 fw-bold text-info d-block fade-in-date">
                {toDateFunction()}
              </span>
            </div> */}
          </div>

        )}

      </div>
    </>
  )
}

export default Weatherapp
