<script setup lang="ts"></script>
<template>
  <footer>
    <div class="wrap">
      <div class="foot">
        <div>
          <h3>Destek</h3>
          <NuxtLink v-for="[label, url] in infoLinks.slice(1, 3)" :key="label" :to="'/' + url">{{
            label
          }}</NuxtLink
          ><NuxtLink to="/hesap/rezervasyonlar">Rezervasyonlarım</NuxtLink>
        </div>
        <div>
          <h3>Keşfedin</h3>
          <NuxtLink to="/ara">Tüm tesisler</NuxtLink><NuxtLink to="/firsatlar">Fırsatlar</NuxtLink
          ><NuxtLink to="/hesap/favoriler">Kaydedilenler</NuxtLink>
        </div>
        <div>
          <h3>Koşullar</h3>
          <NuxtLink v-for="[label, url] in infoLinks.slice(3)" :key="label" :to="'/' + url">{{
            label
          }}</NuxtLink>
        </div>
        <div>
          <h3>Konak.com</h3>
          <NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink
          ><NuxtLink to="/tesis-ekle">Tesisinizi kaydedin</NuxtLink
          ><NuxtLink to="/giris">Hesabım</NuxtLink>
        </div>
      </div>
      <hr />
      <small>Konak.com · Eğitim amaçlı web programlama projesi. Gerçek rezervasyon yapılmaz.</small>
    </div>
  </footer>
</template>
