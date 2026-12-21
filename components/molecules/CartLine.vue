<script setup lang="ts">
import type { CartItem } from '~/types'
defineProps<{ item: CartItem; total: string; editable?: boolean }>()
defineEmits<{ remove: []; rooms: [n: number] }>()
</script>
<template>
  <article class="box">
    <div class="row">
      <UiPhoto class="thumb" :id="item.product.images[0]!" :alt="item.product.name" />
      <div>
        <NuxtLink :to="'/otel/' + item.product.id"
          ><b>{{ item.product.name }}</b></NuxtLink
        >
        <p>{{ item.variant }} · {{ item.trip.rooms }} oda</p>
        <small
          >{{ shortDate(item.trip.start) }} – {{ shortDate(item.trip.end) }} ·
          {{ nights(item.trip) }} gece</small
        >
      </div>
    </div>
    <GuestCounter
      v-if="editable"
      label="Oda"
      :min="1"
      :model-value="item.trip.rooms"
      @update:model-value="$emit('rooms', $event)"
    />
    <div class="between">
      <UiPrice :value="total" /><UiButton v-if="editable" kind="plain" @click="$emit('remove')"
        ><UiIcon name="Trash2" :size="16" /> Kaldır</UiButton
      >
    </div>
  </article>
</template>
