<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useMeta('Hesap')
</script>
<template>
  <AuthForm mode="signup" />
</template>
