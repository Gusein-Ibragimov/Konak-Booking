<script setup lang="ts">
defineProps<{ title: string; detail: string }>()
const value = defineModel<string>()
</script>
<template>
  <label class="box row choice" :class="{ selected: value === title }"
    ><input type="radio" v-model="value" :value="title" /><span
      ><UiLabel :text="title" />{{ detail }}</span
    ></label
  >
</template>
