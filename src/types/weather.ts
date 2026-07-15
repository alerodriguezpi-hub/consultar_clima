// src/types/weather.ts

export interface WeatherHour {
  datetime: string; 
  temp: number;
  windspeed: number;
  precipprob: number;
  conditions: string;
  icon: string;
}

export interface WeatherDay {
  datetime: string; 
  temp: number;
  conditions: string;
  hours: WeatherHour[]; 
}

export interface CurrentWeather {
  temp: number;
  windspeed: number;
  precipprob: number;
  conditions: string;
  icon: string;
}

export interface WeatherData {
  address: string;
  resolvedAddress: string;
  currentConditions: CurrentWeather;
  days: WeatherDay[];
}