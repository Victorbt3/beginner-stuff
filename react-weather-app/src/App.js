\
    import React, {useState} from 'react';

    export default function App(){
      const [city, setCity] = useState('');
      const [data, setData] = useState(null);
      const [err, setErr] = useState(null);

      async function search(e){
        e.preventDefault();
        setErr(null);
        setData(null);
        if (!city) return;
        try {
          // NOTE: Replace YOUR_API_KEY with your OpenWeatherMap API key
          const key = 'YOUR_API_KEY';
          const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${key}`);
          if (!res.ok) throw new Error('City not found');
          const json = await res.json();
          setData(json);
        } catch (e) {
          setErr(e.message);
        }
      }

      return (
        <div style={{fontFamily:'sans-serif', padding:20}}>
          <h2>Weather App</h2>
          <form onSubmit={search}>
            <input value={city} onChange={e=>setCity(e.target.value)} placeholder="City name" />
            <button type="submit" style={{marginLeft:8}}>Search</button>
          </form>
          {err && <p style={{color:'red'}}>Error: {err}</p>}
          {data && (
            <div>
              <h3>{data.name}</h3>
              <p>Temp: {data.main.temp} °C</p>
              <p>Humidity: {data.main.humidity}%</p>
              <p>Weather: {data.weather[0].description}</p>
            </div>
          )}
        </div>
      );
    }
