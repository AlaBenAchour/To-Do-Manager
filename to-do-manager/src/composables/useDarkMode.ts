
import { ref, onMounted, watch } from 'vue'

const isDark = ref(false)

export function useDarkMode() {
  // Charger le thème sauvegardé
  onMounted(() => {
    const savedTheme = localStorage.getItem('theme')

    isDark.value = savedTheme
      ? savedTheme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Appliquer le thème et sauvegarder le choix
  watch(isDark, (value) => {
    document.documentElement.classList.toggle('dark', value)
    localStorage.setItem('theme', value ? 'dark' : 'light')
  })

  // Changer le thème
  function toggleDarkMode() {
    isDark.value = !isDark.value
  }

  return {
    isDark,
    toggleDarkMode,
  }
}