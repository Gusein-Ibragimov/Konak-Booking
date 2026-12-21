<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ p: Product }>()
const ui = useUiStore()
</script>
<template>
  <div class="photos">
    <button v-for="(id, i) in p.images" :key="id" @click="ui.show(p, 'gallery', i)">
      <UiPhoto :id="id" :alt="p.name + ' fotoğraf ' + (i + 1)" /><span v-if="i === 4"
        >Tüm fotoğraflar</span
      >
    </button>
  </div>
</template>
