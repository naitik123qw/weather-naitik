import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import About from "./About";
import Footer from "./Footer";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Forecast = () => {
  
  const [data, setData] = useState(null);

  const getDataAll = async () => {
    try {
      const weather = await axios.get(
        "https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.23&hourly=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m"
      );

      setData(weather.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getDataAll();
  }, []);
  useEffect(() => {
    toast.success("Welcome to Forecast page!")
  }, [])
  

  return (
    <>
      <Navbar fort no />
      <ToastContainer />
      <div className="mt-20 border p-4 ml-80 flex justify-center items-center w-xl">
        {data ? (
          <div className="mt-7">
            <h2 className="text-xl font-bold mb-4">Your Area </h2>
            <h2 className="text-xl font-bold mb-4">Weather forecast </h2>
            <p>
              <strong>Time:</strong> {data.hourly.time[0]}
            </p>

            <p>
              <strong>Temperature:</strong>{" "}
              {data.hourly.temperature_2m[0]}°C
            </p>

            <p>
              <strong>Humidity:</strong>{" "}
              {data.hourly.relative_humidity_2m[0]}%
            </p>

            <p>
              <strong>Wind Speed:</strong>{" "}
              {data.hourly.wind_speed_10m[0]} km/h
            </p>

            <p>
              <strong>Precipitation:</strong>{" "}
              {data.hourly.precipitation[0]} mm
            </p>
          </div>
        ) : (
          <p>Loading weather data...</p>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Forecast;