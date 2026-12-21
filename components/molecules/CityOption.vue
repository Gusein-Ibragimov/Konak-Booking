<script setup lang="ts">
import type { Destination } from '~/types'
defineProps<{ city: Destination }>()
</script>
<template>
  <button class="row option" type="button">
    <UiIcon name="MapPin" /><span
      ><UiLabel :text="city.name" /><small>{{ city.country }}</small></span
    >
  </button>
</template>
