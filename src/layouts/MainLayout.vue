<script setup lang="ts">
import AppHeader from '../components/layout/AppHeader.vue'
import AppSidebar from '../components/layout/AppSidebar.vue'
import AppFooter from '../components/layout/AppFooter.vue'
</script>

<template>
  <div class="app-layout">
    <AppHeader />
    <AppSidebar />

    <main class="main-content">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>

<style>
.app-layout {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  grid-template-rows: 60px minmax(0, 1fr) 36px;

  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";

  height: 100vh;
  overflow: hidden;
}

.main-content {
  grid-area: main;
  overflow: auto;
  min-width: 0;
  padding: 24px;
  background: #f8fafc;
}
</style>
