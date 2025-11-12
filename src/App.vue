<script setup>
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import Loading from './components/loading/loading.vue'
import BotonSubir from './components/botonSubir/botonSubir.vue'
import BotonWhatssap from './components/botonWhatssap/botonWhatssap.vue'

const loading = ref(false)
const router = useRouter()


router.beforeEach((to, from, next) => {
  loading.value = true
  next()
})


router.afterEach(() => {
  nextTick(() => {
    setTimeout(() => {
      loading.value = false
    }, 1500) 
  })
})
</script>

<template>

  <Loading :visible="loading" />

  
  <router-view />
  <BotonSubir/>
  <BotonWhatssap/>
</template>

<style scoped>

</style>
