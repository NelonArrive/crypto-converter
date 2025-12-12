<script setup lang="ts">
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen">
    <h1 class="text-9xl font-extrabold  animate-bounce">404</h1>

    <p class="mt-4 text-xl text-gray-500 animate-fadeIn">
      Oops! Page not found.
    </p>

    <router-link 
      to="/converter" 
      class="mt-6 px-6 py-3 bg-green-900 text-white rounded-lg hover:bg-green-800 transition"
    >
      Go to Converter
    </router-link>
  </div>
</template>

<style>
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}

.animate-fadeIn {
  animation: fadeIn 1s ease forwards;
}
</style>
