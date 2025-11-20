<template>
  <div class="accordion" :class="{ active: isOpen }">
    <button class="accordion-header" @click="toggle">
      <span>{{ track }}</span>
      <i class="fa-solid fa-chevron-down arrow" :class="{ rotated: isOpen }"></i>
    </button>
    <div class="accordion-body" v-show="isOpen">
      <p>{{ displayText }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useLyrics } from '../composables/useLyrics'

const props = defineProps({
  artist: {
    type: String,
    required: true
  },
  track: {
    type: String,
    required: true
  }
})

const { fetchLyrics, isLoading } = useLyrics()
const isOpen = ref(false)
const displayText = ref('Clique para carregar a letra...')
const loaded = ref(false)

async function loadLyrics() {
  if (loaded.value) return
  
  displayText.value = 'Carregando letra...'
  const lyrics = await fetchLyrics(props.artist, props.track)
  displayText.value = lyrics
  loaded.value = true
}

function toggle() {
  isOpen.value = !isOpen.value
  if (isOpen.value && !loaded.value) {
    loadLyrics()
  }
}

onMounted(() => {
  // Não carregar letras automaticamente, apenas quando abrir
})
</script>

<style scoped>
.accordion {
  margin-bottom: 10px;
  border: 1px solid #333;
  border-radius: 8px;
  overflow: hidden;
  background: #1a1a1a;
}

.accordion-header {
  width: 100%;
  padding: 15px 20px;
  background: #2a2a2a;
  border: none;
  color: #fff;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  transition: background 0.3s;
}

.accordion-header:hover {
  background: #333;
}

.arrow {
  transition: transform 0.3s;
}

.arrow.rotated {
  transform: rotate(180deg);
}

.accordion-body {
  padding: 20px;
  background: #1a1a1a;
  color: #ccc;
  line-height: 1.6;
  white-space: pre-wrap;
}

.accordion-body p {
  margin: 0;
}
</style>

