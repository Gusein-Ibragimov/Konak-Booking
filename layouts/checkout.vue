<script setup lang="ts"></script>
<template>
  <div>
    <SiteHeader simple /><CheckoutSteps />
    <main class="wrap section"><slot /></main>
    <SiteFooter />
  </div>
</template>
