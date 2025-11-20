import { ref } from 'vue'

export function useLyrics() {
  const lyrics = ref({})
  const loading = ref({})

  async function fetchLyrics(artist, track) {
    const key = `${artist}-${track}`
    
    if (lyrics.value[key]) {
      return lyrics.value[key]
    }

    loading.value[key] = true
    
    try {
      const res = await fetch(
        `https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(track)}`
      )
      if (!res.ok) throw new Error("Letra não encontrada")
      const data = await res.json()
      lyrics.value[key] = data.lyrics
      return data.lyrics
    } catch (err) {
      console.error(err)
      lyrics.value[key] = "Letra não disponível."
      return "Letra não disponível."
    } finally {
      loading.value[key] = false
    }
  }

  function isLoading(artist, track) {
    const key = `${artist}-${track}`
    return loading.value[key] || false
  }

  return {
    fetchLyrics,
    isLoading
  }
}

