import { useState } from "react";
import obloko from "../../assets/icons/obloko.svg";
import styles from "../slider/slider.module.scss"; 
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination"; 
import { Navigation, Pagination } from "swiper/modules"; 



const WeatherSlider = () => {
    const weatherData = [
        { day: "Fri", temp: "24°C" },
        { day: "Sat", temp: "26°C" },
        { day: "Sun", temp: "25°C" },
        { day: "Mon", temp: "23°C" },
        { day: "Tues", temp: "22°C" },
        { day: "Wed", temp: "21°C" },
        { day: "Thu", temp: "20°C" },
    ];

    return (
        <div className={styles["weather-slider"]}>
            <Swiper
                modules={[Navigation, Pagination]} // Pagination
                spaceBetween={15}
                slidesPerView={4} 
                
                pagination={{ clickable: true }} // точки под слайдер
                loop={true}
                grabCursor={true}
            >
                {weatherData.map((item, index) => (
                    <SwiperSlide key={index}>
                        <div className={styles["weather-card"]}>
                            <p className={styles.temp}>{item.temp}</p>
                            <img src={obloko} alt="Weather icon" />
                            <p className={styles.day}>{item.day}</p>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default WeatherSlider;






/*
<div className='dayBlock' alt="slide 7">
    <p>24°C</p>
    <img src={obloko} alt="/" />
    <p>Sun</p>
</div> 
*/   

/*const [WeekData, setWeekData] = useState(false); 

const search = async (city) => {
    try {
      console.log("API Key:", process.env.REACT_APP_ID)
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.REACT_APP_ID}`;
  
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      setWeekData({
        
        //icon:
      })
    } catch (error) {
      
    }
  }*/