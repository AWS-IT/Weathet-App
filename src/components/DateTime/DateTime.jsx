import React, { useState, useEffect } from 'react';

const Datetime = ({sunrise, timezone = 'Europe/Moscow', type = 'time' }) => {
  const [formattedValue, setFormattedValue] = useState('');

  useEffect(() => {
    
    const updateDateTime = () => {
      const now = new Date();

      const formatTime = (timestamp, timezone) => {
        return new Date((timestamp * 1000) ).toLocaleTimeString('ru-RU', {
          timezone: timezone,
          hour: '2-digit',
          minute: '2-digit'
        });
      }

      if (type === 'time') {
        setFormattedValue(now.toLocaleTimeString('ru-RU', {
          timeZone: timezone, hour: '2-digit', minute: '2-digit',
        }));
      } else if (type === 'date') {
        setFormattedValue(now.toLocaleDateString('ru-RU', {
          timeZone: timezone, day: 'numeric', month: 'long', year: '2-digit'
        }));
      } else if (type === 'weekday') {
        setFormattedValue(now.toLocaleDateString('ru-RU', {
          timeZone: timezone, weekday: 'long'
        }));
      }
    
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, [timezone, type]);

  return <span>{formattedValue}</span>;

};

export default Datetime;
