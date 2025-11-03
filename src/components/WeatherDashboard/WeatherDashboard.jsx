import {useState, useEffect, useRef} from 'react'
import CitySelector from '../CitySelector/CitySelector'
import AirQuality from '../AirQuality/AirQuality'
import DetailsPanel from '../DetailsPanel/DetailsPanel'
import ForecastList from '../ForecastList/ForecastList'
import ForecastItem from '../ForecastItem/ForecastItem'
import TemperatureInfo from '../TemperatureInfo/TemperatureInfo'
import UVIndex from '../UVIndex/UVIndex'
import "./WeatherDashboard.module.scss";
import icon from '../../assets/icons/WeatherIcon - 2-40.svg'
import windIcon from '../../assets/icons/windIcon.svg'
import humIcon from '../../assets/icons/HumIcon.svg'
import rainIcon from '../../assets/icons/RainIcon.svg'
import obloko from '../../assets/icons/obloko.svg'
import lupa from '../../assets/icons/lupa.svg'
import point from '../../assets/icons/point.svg'
//import clocklines from '../../assets/icons/clocklines.svg'
import listbtn from '../../assets/icons/slidebtn 17.svg'
import DateTime from '../DateTime/DateTime'
import WeatherSlider from '../slider/slider'

const WeatherDashboard = () => {

  const inputRef = useRef()

  const [weatherData, setWeatherData] = useState(false);

  const formatTime = (timestamp, timezone) => {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  };

  const search = async (city) => {
    try {
      console.log("API Key:", process.env.REACT_APP_ID)
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.REACT_APP_ID}`;
  
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      setWeatherData({
        temperature: Math.floor(data.main.temp),
        windspeed: data.wind.speed,
        location: data.name,
        humidity: data.main.humidity,
        rain: data.rain,
        timezone: data.timezone,
        sunrise: data.sys.sunrise,
        sunset: data.sys.sunset,
        //icon:
      })
    } catch (error) {
      
    }
  }

  useEffect(() => {
    search("Grozny");
  },[])

  return(
    <div className='container'>
      <div className='interface'>
            <div className='icon'>
              <img src={icon} alt="" />
            </div>

            <div className='CF'></div>

            <h1 className='temperature'>{weatherData.temperature}<span>°C</span></h1>

            <div className='date'>
              <p className='month'><DateTime timezone="Europe/Moscow" type="date"/></p>
              <div className='time-info'>
                <p className='day'><DateTime timezone="Europe/Moscow" type="weekday"/></p>
                <p className='time'><DateTime timezone="Europe/Moscow" type="time"/></p>
              </div>
            </div>

            <div className='detailedInfo'>
              <div className='Wind'>
                <img className='icon' src={windIcon} alt="/" />
                <p className='info'>Wind</p>
                <span className='value'>{weatherData.windspeed} km/h</span>
              </div>

              <div className='Hum'>
                <img className='icon' src={humIcon} alt="/" />
                <p className='info'>Hum</p>
                <span className='value'>{weatherData.humidity} %</span>
              </div>

              <div className='Rain'>
                <img className='icon' src={rainIcon} alt="/" />
                <p className='info'>Rain</p>
                <span className='value'>{weatherData.rain ? weatherData.rain["1h"] + '%' : "Нет осадков"}</span>
              </div>
            </div>


            <div className='daysBlocks'>
             <WeatherSlider/>
            </div>


            <div className='rightSide'>

              <div className='CitySelector'>
                <img src={point} alt="/" />
                <input ref={inputRef} type="text" placeholder='...' />
                <button className='searchBtn'><img src={lupa} alt="/" onClick={()=>search(inputRef.current.value)}/></button>
              </div>


              <div className="timePhazes">

                <p>Sunrise</p>
                <div className='Sunrise'>                 
                  <div className='phaze'>
                    
                    <p>{weatherData.sunrise ? formatTime(weatherData.sunrise, weatherData.timezone) : "N/A"}</p>
                    <p className='graytext'>{weatherData.sunrise ? formatTime(weatherData.sunrise, weatherData.timezone) : "N/A" + 1800}</p>
                  </div>
                </div>

                <p className='gh'>Golden Hour</p>
                <div className='GoldenHour'>  
                  <div className='phaze'>
                   
                    <p>{weatherData.sunrise ? formatTime(weatherData.sunrise, weatherData.timezone + 3600) : "N/A"}<span>AM</span></p>
                    <p className='graytext'>{weatherData.sunrise ? formatTime(weatherData.sunrise, weatherData.timezone) : "N/A" - 3600}<span>PM</span></p>
                  </div>
                </div>

                <p>Sunset</p>
                <div className='Sunset'>                  
                  <div className='phaze'>
                   
                    <p>{weatherData.sunset ? formatTime(weatherData.sunset, weatherData.timezone) : "N/A"}</p>
                    <p className='graytext'>{weatherData.sunset ? formatTime(weatherData.sunset, weatherData.timezone) : "N/A" + 1800}</p>
                  </div>
                </div>

              </div>

            </div>
          </div>
      </div>
  )
}


export default WeatherDashboard;





















/*const WeatherDashboard = () => {
    const [weatherData, setWeatherData] = useState(null);
    const [city, setCity] = useState("Tokyo"); // Город по умолчанию
    const [gradient, setGradient] = useState("linear-gradient(to top, #2c3e50, #3498db)"); // Градиент фона
  
    // Функция загрузки данных
    useEffect(() => {
      async function loadWeather() {
        const data = await fetchWeatherData(city);
        setWeatherData(data);
        updateGradient(data);
      }
      loadWeather();
    }, [city]);
  
    // Функция обновления градиента в зависимости от температуры
    const updateGradient = (data) => {
      if (!data) return;
  
      const temp = data.current.temp; // Температура
      if (temp <= 0) {
        setGradient("linear-gradient(to top, #2c3e50, #3498db)"); // Холодный синий
      } else if (temp > 0 && temp < 20) {
        setGradient("linear-gradient(to top, #2c3e50, #f1c40f)"); // Желтоватый
      } else {
        setGradient("linear-gradient(to top, #f39c12, #e74c3c)"); // Теплый красно-оранжевый
      }
    };
  
    return (
      <div className="weatherDashboard" style={{ background: gradient }}>
        <CitySelector setCity={setCity} />
        {weatherData && (
          <>
            <TemperatureInfo data={weatherData} />
            <ForecastList data={weatherData} />
            <AirQuality data={weatherData} />
            <UVIndex data={weatherData} />
            <DetailsPanel data={weatherData} />
          </>
        )}
      </div>
    );
  };
  */
  