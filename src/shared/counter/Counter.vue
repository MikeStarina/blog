<script setup lang="ts">
const { count } = defineProps<{ count: string }>();
</script>

<template>
    <span class="counter">
        {{ count }}
    </span>
</template>

<style scoped>
.counter {
  font-size: 10px;
  font-weight: bold;
  color: lightgray;
  position: absolute;
  top: 4px;
  left: 4px;
  font-family: monospace;
  line-height: 1;
}
</style>