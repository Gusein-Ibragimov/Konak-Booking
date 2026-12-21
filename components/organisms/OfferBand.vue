<script setup lang="ts">
import type { Campaign } from '~/types'
defineProps<{ offer: Campaign }>()
</script>
<template>
  <article class="offer box">
    <div>
      <h3>{{ offer.name }}</h3>
      <p>{{ offer.description }}</p>
      <NuxtLink class="btn primary" :to="'/firsatlar/' + offer.slug">Fırsatları incele</NuxtLink>
    </div>
    <UiPhoto :id="offer.image" :alt="offer.name" />
  </article>
</template>
