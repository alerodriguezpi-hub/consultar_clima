<!-- src/components/CurrentWeather.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import type { CurrentWeather } from '../types/weather'

const props = defineProps<{
  current: CurrentWeather
  location: string
}>()

// Selector de emojis simple basado en el estado del clima
const weatherIcon = computed(() => {
  const cond = props.current.conditions.toLowerCase()
  if (cond.includes('lluvia') || cond.includes('rain') || cond.includes('llovizna')) return '🌧️'
  if (cond.includes('nublado') || cond.includes('cloud') || cond.includes('cubierto')) return '☁️'
  if (cond.includes('despejado') || cond.includes('clear') || cond.includes('sol')) return '☀️'
  return '🌤️'
})
</script>

<template>
  <div class="current-weather-card">
    <h2 class="location-title">{{ location }}</h2>
    
    <div class="main-info">
      <span class="weather-icon">{{ weatherIcon }}</span>
      <span class="temp">{{ Math.round(current.temp) }}°C</span>
    </div>
    
    <p class="conditions">{{ current.conditions }}</p>
    
    <div class="details-grid">
      <div class="detail-item">
        <span class="label">Viento</span>
        <span class="value">{{ current.windspeed }} km/h</span>
      </div>
      <div class="detail-item">
        <span class="label">Probabilidad Lluvia</span>
        <span class="value">{{ current.precipprob }}%</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.current-weather-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 2.5rem 2rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
  margin-bottom: 2rem;
}
.location-title {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  text-transform: capitalize;
  letter-spacing: 0.5px;
}
.main-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin: 1.5rem 0;
}
.weather-icon {
  font-size: 4rem;
}
.temp {
  font-size: 4rem;
  font-weight: bold;
}
.conditions {
  font-size: 1.3rem;
  opacity: 0.9;
  text-transform: capitalize;
  margin-bottom: 2rem;
}
.details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 2rem;
}
.detail-item {
  display: flex;
  flex-direction: column;
}
.label {
  font-size: 0.9rem;
  opacity: 0.6;
  margin-bottom: 0.3rem;
}
.value {
  font-size: 1.4rem;
  font-weight: bold;
}
</style>