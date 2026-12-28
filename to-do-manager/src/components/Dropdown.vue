
<script setup lang="ts">
import {
  ref, // Créer une valeur réactive
  computed, // Calcule automatique de valeur reactive
  watch, // Surveiller un changement
  nextTick, // Attendre la mise à jour du DOM
  onMounted, // Exécuter du code après l'affichage du composant
  onBeforeUnmount, // Exécuter du code avant la destruction du composant
  useId, // Générer un identifiant unique
} from 'vue'
import type { DropdownOption, Option } from '@/types/task'


const props = defineProps<{
  options: Option[]
  label?: string
  placeholder?: string
  error?: string
  disabled?: boolean
}>()

const model = defineModel<string | number>() // synchroniser une valeur entre parent et enfant
const id = useId()
const root = ref<HTMLElement | null>(null)
const list = ref<HTMLElement | null>(null)
const open = ref(false)
const activeIndex = ref(-1)

const items = computed<DropdownOption[]>(() =>
  props.options.map((option) =>
    typeof option === 'object'
      ? option
      : { label: String(option), value: option }
  )
)

const selected = computed(() =>
  items.value.find((item) => item.value === model.value)
)

const enabledItems = computed(() =>
  items.value.map((item, index) => ({ item, index }))
    .filter(({ item }) => !item.disabled)
)

function openMenu() {
  if (props.disabled) return

  open.value = true

  const selectedIndex = items.value.findIndex(
    (item) => item.value === model.value && !item.disabled
  )

  activeIndex.value = selectedIndex >= 0
    ? selectedIndex
    : (enabledItems.value[0]?.index ?? -1)
}

function close() {
  open.value = false
}

function select(item?: DropdownOption) {
  if (!item || item.disabled) return

  model.value = item.value
  close()
}
// naviguer entre les options
function move(step: number) {
  const enabled = enabledItems.value

  if (enabled.length === 0) {
    activeIndex.value = -1
    return
  }

  const currentPosition = enabled.findIndex(
    ({ index }) => index === activeIndex.value
  )

  const nextPosition =
    (currentPosition + step + enabled.length) % enabled.length

  const nextItem = enabled[nextPosition]

  if (nextItem) {
    activeIndex.value = nextItem.index
  }
}
// gérer le clavier
function onKeydown(event: KeyboardEvent) {
  if (!open.value) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault()
      openMenu()
    }
    return
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    move(1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    move(-1)
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    select(items.value[activeIndex.value])
  } else if (event.key === 'Escape' || event.key === 'Tab') {
    close()
  }
}

function onClickOutside(event: MouseEvent) {
  if (
    root.value &&
    event.target instanceof Node &&
    !root.value.contains(event.target)
  ) {
    close()
  }
}
// surveiller les changements
watch(activeIndex, async (index) => {
  await nextTick()

  const element = list.value?.children.item(index)

  element?.scrollIntoView({
    block: 'nearest',
  })
})

onMounted(() => {
  document.addEventListener('mousedown', onClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onClickOutside)
})
</script>

<template>
  <div ref="root" class="relative w-full">
    <!-- Label -->
    <label
      v-if="label"
      :id="`${id}-label`"
      class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200"
    >
      {{ label }}
    </label>

    <!-- Dropdown button -->
    <button
      type="button"
      role="combobox"
      :disabled="disabled"
      :aria-expanded="open"
      aria-haspopup="listbox"
      :aria-controls="`${id}-list`"
      :aria-labelledby="label ? `${id}-label` : undefined"
      :aria-label="!label ? placeholder : undefined"
      :aria-activedescendant="
        open && activeIndex >= 0
          ? `${id}-opt-${activeIndex}`
          : undefined
      "
      :aria-invalid="!!error"
      :class="[
        'flex h-11 w-full items-center justify-between gap-2 rounded-2xl border border-transparent px-4 text-left text-sm',
        'transition duration-150 focus:outline-none focus-visible:ring-4',
        'disabled:cursor-not-allowed disabled:opacity-50',
        error
          ? 'bg-rose-50 focus-visible:border-rose-300 focus-visible:ring-rose-100 dark:bg-rose-950/30 dark:focus-visible:border-rose-700 dark:focus-visible:ring-rose-900/40'
          : 'bg-slate-100 hover:bg-slate-200/70 focus-visible:border-indigo-300 focus-visible:ring-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700 dark:focus-visible:border-indigo-500 dark:focus-visible:ring-indigo-900/40',
        open && !error && 'border-indigo-300 bg-white ring-4 ring-indigo-100 dark:border-indigo-500 dark:bg-slate-800 dark:ring-indigo-900/40',
      ]"
      @click="open ? close() : openMenu()"
      @keydown="onKeydown"
    >
      <span
        :class="
          selected
            ? 'text-slate-800 dark:text-slate-100'
            : 'text-slate-400 dark:text-slate-500'
        "
      >
        {{ selected ? selected.label : placeholder }}
      </span>

      <svg
        :class="[
          'h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 dark:text-slate-500',
          open && 'rotate-180',
        ]"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m5 7.5 5 5 5-5" />
      </svg>
    </button>

    <!-- Options -->
    <Transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-75 ease-in"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <ul
        v-if="open"
        :id="`${id}-list`"
        ref="list"
        role="listbox"
        :aria-labelledby="label ? `${id}-label` : undefined"
        class="absolute z-20 mt-2 max-h-60 w-full overflow-auto rounded-2xl bg-white p-1.5 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 dark:bg-slate-900 dark:shadow-black/30 dark:ring-slate-700"
      >
        <li
          v-for="(item, i) in items"
          :id="`${id}-opt-${i}`"
          :key="item.value"
          role="option"
          :aria-selected="item.value === model"
          :aria-disabled="!!item.disabled"
          :class="[
            'flex items-center justify-between rounded-xl px-3 py-2 text-sm',
            item.disabled
              ? 'cursor-not-allowed opacity-40'
              : 'cursor-pointer',
            i === activeIndex
              ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
              : 'text-slate-700 dark:text-slate-200',
            item.value === model && 'font-medium',
          ]"
          @mouseenter="!item.disabled && (activeIndex = i)"
          @click="select(item)"
        >
          {{ item.label }}

          <svg
            v-if="item.value === model"
            class="h-4 w-4 text-indigo-500 dark:text-indigo-400"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m4.5 10.5 3.5 3.5 7.5-8" />
          </svg>
        </li>
      </ul>
    </Transition>

    <!-- Error -->
    <p
      v-if="error"
      :id="`${id}-error`"
      class="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
      aria-live="polite"
    >
      {{ error }}
    </p>
  </div>
</template>
