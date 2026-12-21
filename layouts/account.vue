<script setup lang="ts"></script>
<template>
  <div>
    <SiteHeader />
    <main class="wrap section split">
      <AccountNav />
      <section class="stack"><slot /></section>
    </main>
    <SiteFooter />
  </div>
</template>
