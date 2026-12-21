<script setup lang="ts">
import type { Review } from '~/types'
defineProps<{ review: Review }>()
</script>
<template>
  <article class="box">
    <div class="row">
      <UiAvatar :name="review.name" /><b>{{ review.name }}</b
      ><UiRate :score="review.score" />
    </div>
    <p>{{ review.text }}</p>
  </article>
</template>
