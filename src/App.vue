<!-- src/App.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import type { WeatherData } from './types/weather'
import CurrentWeather from './components/CurrentWeather.vue'
import WeatherTimeline from './components/WeatherTimeline.vue'

const locationInput = ref<string>('')
const weather = ref<WeatherData | null>(null)
const isLoading = ref<boolean>(false)
const errorMessage = ref<string>('')

const fetchWeather = async () => {
  if (!locationInput.value) return

  isLoading.value = true
  errorMessage.value = ''
  
  try {

    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
    
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${locationInput.value}?unitGroup=metric&lang=es&key=${API_KEY}`
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error('No se pudo encontrar la ubicación o hubo un error en la API.')
    }

    const data = await response.json()
    weather.value = data as WeatherData

  } catch (error) {
    errorMessage.value = 'Hubo un error al obtener el clima. Verifica la ciudad o tu conexión.'
    console.error(error)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <main class="app-container">
    <header class="app-header">
      <h1>🌤️ WeatherApp</h1>
    </header>
    
    <div class="search-section">
      <input 
        v-model="locationInput" 
        type="text" 
        placeholder="Ingresa una ubicación (ej. Bogotá)..."
        @keyup.enter="fetchWeather"
      />
      <button @click="fetchWeather" :disabled="isLoading">
        {{ isLoading ? 'Buscando...' : 'Buscar' }}
      </button>
    </div>

    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <!-- Panel del Clima -->
    <div v-if="weather" class="weather-dashboard">
      <!-- Botón de actualización integrado en la esquina superior derecha -->
      <div class="dashboard-header">
        <button class="refresh-btn" @click="fetchWeather" :disabled="isLoading">
          🔄 {{ isLoading ? 'Actualizando...' : 'Actualizar clima' }}
        </button>
      </div>

      <!-- Componente Clima Actual -->
      <CurrentWeather 
        :current="weather.currentConditions" 
        :location="weather.resolvedAddress" 
      />

      <!-- Componente Línea de Tiempo (horas de hoy) -->
      <WeatherTimeline 
        v-if="weather.days && weather.days[0]"
        :hours="weather.days[0].hours" 
      />
    </div>
  </main>
</template>

<style>
/* Estilos globales para mantener el fondo uniforme y oscuro */
body {
  margin: 0;
  background-color: #121214;
  color: #e1e1e6;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>

<style scoped>
.app-container {
  max-width: 650px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem;
}
.app-header {
  text-align: center;
  margin-bottom: 2.5rem;
}
.app-header h1 {
  font-size: 2.2rem;
  margin: 0;
  font-weight: 800;
}
.search-section {
  display: flex;
  gap: 0.8rem;
  margin-bottom: 2.5rem;
}
.search-section input {
  flex: 1;
  padding: 0.9rem 1.2rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background-color: #202024;
  color: #fff;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}
.search-section input:focus {
  border-color: #a855f7; /* Púrpura sutil de acento */
}
.search-section button {
  padding: 0.9rem 1.5rem;
  cursor: pointer;
  border-radius: 12px;
  border: none;
  background-color: #a855f7;
  color: white;
  font-weight: bold;
  font-size: 1rem;
  transition: opacity 0.2s;
}
.search-section button:hover:not(:disabled) {
  opacity: 0.9;
}
.search-section button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.error {
  color: #f87171;
  font-weight: bold;
  text-align: center;
  margin-top: 1rem;
}
.weather-dashboard {
  display: flex;
  flex-direction: column;
}
.dashboard-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 0.8rem;
}
.refresh-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background-color 0.2s;
}
.refresh-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
}
.refresh-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>