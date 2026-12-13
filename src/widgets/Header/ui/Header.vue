<script setup lang="ts">
import Counter from "../../../shared/counter/Counter.vue";
</script>

<template>
  <header class="header">
    <Counter count="01" />
    <router-link to="/">
      <span class="header__logo">STRN.</span>
    </router-link>
    <!-- <nav>
            <ul class="header__nav-list">
                <li class="header__nav-item">
                    <a href="#" class="header__nav-link">Home</a>
                </li>
                <li class="header__nav-item">
                    <a href="#" class="header__nav-link">About</a>
                </li>
            </ul>
        </nav>
        <p class="header__lang">en / ru</p> -->
  </header>
</template>

<style scoped>
.header {
  width: 100%;
  margin: 0 auto;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid lightgray;
  position: relative;
}

.header__logo {
  font-size: 32px;
  font-weight: 700;
  font-family: "Times New Roman", serif;
  line-height: 1;
}

.header__nav-list {
  display: flex;
  gap: 20px;
}

.header__nav-item {
  list-style: none;
}

.header__nav-link {
  text-decoration: none;
  color: #000;
}
</style>
