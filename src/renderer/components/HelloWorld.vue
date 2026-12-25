<template>
  <div class="hello">
    <h1>{{ msg }}</h1>
    <p>
      A starter template combining Electron, Vue 3, TypeScript, Webpack 5, and a C++ native addon.
    </p>
    <h3>Stack</h3>
    <ul>
      <li><a href="https://www.electronjs.org/docs/latest/" target="_blank" rel="noopener">Electron</a></li>
      <li><a href="https://vuejs.org/guide/introduction.html" target="_blank" rel="noopener">Vue 3</a></li>
      <li><a href="https://www.typescriptlang.org/docs/" target="_blank" rel="noopener">TypeScript</a></li>
      <li><a href="https://webpack.js.org/concepts/" target="_blank" rel="noopener">Webpack 5</a></li>
      <li><a href="https://eslint.org/docs/latest/" target="_blank" rel="noopener">ESLint</a></li>
      <li><a href="https://jestjs.io/docs/getting-started" target="_blank" rel="noopener">Jest</a></li>
      <li><a href="https://playwright.dev/docs/intro" target="_blank" rel="noopener">Playwright</a></li>
    </ul>
    <h3>Ecosystem</h3>
    <ul>
      <li><a href="https://router.vuejs.org" target="_blank" rel="noopener">vue-router</a></li>
      <li><a href="https://vuex.vuejs.org" target="_blank" rel="noopener">vuex</a></li>
      <li><a href="https://www.electron.build/" target="_blank" rel="noopener">electron-builder</a></li>
      <li><a href="https://vue-loader.vuejs.org" target="_blank" rel="noopener">vue-loader</a></li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{
	msg?: string;
}>();
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
h3 {
  margin: 40px 0 0;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  display: inline-block;
  margin: 0 10px;
}

a {
  color: #42b983;
}
</style>
