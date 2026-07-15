<!-- src/components/WeatherTimeline.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import type { WeatherHour } from '../types/weather'

const props = defineProps<{
  hours: WeatherHour[]
}>()

// Recorta la hora de "13:00:00" a "13:00" para que quepa en la interfaz
const formatHour = (timeStr: string) => {
  return timeStr.slice(0, 5)
}

const getWeatherIcon = (conditions: string) => {
  const cond = conditions.toLowerCase()
  if (cond.includes('lluvia') || cond.includes('rain') || cond.includes('llovizna')) return '🌧️'
  if (cond.includes('nublado') || cond.includes('cloud') || cond.includes('cubierto')) return '☁️'
  if (cond.includes('despejado') || cond.includes('clear') || cond.includes('sol')) return '☀️'
  return '🌤️'
}
</script>

<template>
  <div class="timeline-container">
    <h3>Pronóstico de las Próximas Horas</h3>
    <div class="hours-scroll">
      <div 
        v-for="hour in hours" 
        :key="hour.datetime" 
        class="hour-card"
      >
        <span class="time">{{ formatHour(hour.datetime) }}</span>
        <span class="icon">{{ getWeatherIcon(hour.conditions) }}</span>
        <span class="temp">{{ Math.round(hour.temp) }}°C</span>
        <span class="rain-prob" v-if="hour.precipprob > 0">
          💧{{ Math.round(hour.precipprob) }}%
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.timeline-container {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}
h3 {
  margin-bottom: 1.2rem;
  font-size: 1.2rem;
  opacity: 0.9;
}
.hours-scroll {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}
/* Scrollbar para navegadores basados en Webkit */
.hours-scroll::-webkit-scrollbar {
  height: 6px;
}
.hours-scroll::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
}
.hour-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 80px;
  background: rgba(255, 255, 255, 0.03);
  padding: 1rem 0.6rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}
.time {
  font-size: 0.85rem;
  opacity: 0.7;
}
.icon {
  font-size: 1.8rem;
  margin: 0.5rem 0;
}
.temp {
  font-weight: bold;
  font-size: 1.1rem;
}
.rain-prob {
  font-size: 0.75rem;
  color: #74b9ff;
  margin-top: 0.4rem;
  font-weight: bold;
}
</style>