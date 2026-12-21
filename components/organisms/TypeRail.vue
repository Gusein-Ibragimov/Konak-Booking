<script setup lang="ts">
import type { Category } from '~/types'
defineProps<{ types: Category[] }>()
const rail = ref<HTMLElement>(),
  left = ref(false),
  right = ref(true)
function move(direction: number) {
  const r = rail.value
  if (r) r.scrollBy({ left: direction * (r.clientWidth + 16), behavior: 'smooth' })
}
function update() {
  const r = rail.value
  if (r) {
    left.value = r.scrollLeft > 4
    right.value = r.scrollLeft + r.clientWidth < r.scrollWidth - 4
  }
}
</script>
<template>
  <section>
    <UiTitle>Tesis türüne göre göz atın</UiTitle>
    <div class="rail">
      <div ref="rail" class="scroll" @scroll="update">
        <NuxtLink v-for="c in types" :key="c.slug" :to="'/tur/' + c.slug"
          ><UiPhoto :id="c.image" :alt="c.name" />
          <h3>{{ c.name }}</h3></NuxtLink
        >
      </div>
      <button class="round prev" aria-label="Geri" v-if="left" @click="move(-1)">
        <UiIcon name="ChevronLeft" /></button
      ><button class="round next" aria-label="İleri" v-if="right" @click="move(1)">
        <UiIcon name="ChevronRight" />
      </button>
    </div>
  </section>
</template>
