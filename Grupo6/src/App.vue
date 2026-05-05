<script setup></script>

<template>
  <div>
    <nav>
      <router-link to="/">Home1</router-link> |
      <router-link to="/home2">Home2</router-link> |
      <router-link to="/home3">Home3</router-link> |
      <router-link to="/home4">Home4</router-link>
    </nav>

    <router-view />
  </div>
</template>

<style scoped></style>

