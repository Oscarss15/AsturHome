<template>
  <section class="datos" ref="datosSection">
    <div class="datos-container">
      <div class="dato">
        <span class="material-icons icon">home</span>
        <p class="dato-text">Inmuebles vendidos</p>
        <p class="dato-number">{{ counters.vendidos }}</p>
      </div>

      <div class="dato">
        <span class="material-icons icon">apartment</span>
        <p class="dato-text">Inmuebles alquilados</p>
        <p class="dato-number">{{ counters.alquilados }}</p>
      </div>

      <div class="dato">
        <span class="material-icons icon">house</span>
        <p class="dato-text">Propiedades disponibles</p>
        <p class="dato-number">{{ counters.disponibles }}</p>
      </div>

      <div class="dato">
        <span class="material-icons icon">schedule</span>
        <p class="dato-text">Años de experiencia</p>
        <p class="dato-number">{{ counters.experiencia }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const counters = reactive({
  vendidos: 0,
  alquilados: 0,
  disponibles: 0,
  experiencia: 0
})

const targetValues = {
  vendidos: 120,
  alquilados: 85,
  disponibles: 50,
  experiencia: 10
}

const duration = 1500

const datosSection = ref(null)

const animateCounter = (key, target) => {
  const start = 0
  const increment = target / (duration / 16)
  let current = start
  const counterInterval = setInterval(() => {
    current += increment
    if (current >= target) {
      counters[key] = target
      clearInterval(counterInterval)
    } else {
      counters[key] = Math.floor(current)
    }
  }, 16)
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          Object.keys(targetValues).forEach(key => {
            animateCounter(key, targetValues[key])
          })
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.5 }
  )

  if (datosSection.value) {
    observer.observe(datosSection.value)
  }
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');

.datos {
  width: 100%;
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-color);
  padding: 4rem 2rem;
  box-sizing: border-box;
}

.datos-container {
  display: flex;
  gap: 6rem;
  flex-wrap: wrap;
  justify-content: center;
  text-align: center;
}

.dato {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem; 
}

.icon {
  font-size: 6rem;
  color: var(--secondary-color);
}

.dato-text {
  font-size: 2rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.01rem; 
}

.dato-number {
  font-size: 4rem;
  font-weight: 700;
  color: white;
}

@media (max-width: 1024px) {
  .icon {
    font-size: 5rem;
  }
  .dato-text {
    font-size: 1.8rem;
  }
  .dato-number {
    font-size: 3.5rem;
  }
  .datos-container {
    gap: 4rem;
  }
}

@media (max-width: 768px) {
  .datos-container {
    flex-direction: column;
    gap: 3rem;
  }
  .icon {
    font-size: 4.5rem;
  }
  .dato-text {
    font-size: 1.6rem;
  }
  .dato-number {
    font-size: 3rem;
  }
}

@media (max-width: 480px) {
  .icon {
    font-size: 4rem;
  }
  .dato-text {
    font-size: 1.4rem;
  }
  .dato-number {
    font-size: 2.5rem;
  }
}
</style>
