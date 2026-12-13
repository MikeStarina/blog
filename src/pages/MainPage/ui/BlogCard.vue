<script setup lang="ts">
import type { IBlogItem } from "../../../shared/types";
interface IBlogCardProps extends IBlogItem {}
const { href, title, cover, date, description } = defineProps<IBlogCardProps>();
</script>

<template>
  <router-link :to="href">
    <div class="card">
      <img
        v-if="cover"
        class="card__coverImage"
        :src="cover"
        alt="Blog cover"
      />
      <div class="card__info">
        <h3>{{ title }}</h3>
        <p v-if="description">{{ description }}</p>
        <span>{{ date }}</span>
      </div>
    </div>
  </router-link>
</template>

<style scoped>
.card {
  width: 100%;
  border: 1px solid lightgray;
  container-name: blog-card;
  /* background: lightgray; */
  height: 300px;
  position: relative;
}

.card__coverImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card__info {
  position: absolute;
  inset: 0;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card__info h3 {
  font-size: 30px;
  line-height: 1.2;
  text-transform: uppercase;
  font-weight: 700;
  text-wrap: balance;
}

.card__info span {
  font-size: 10px;
  font-weight: 400;
}

.card__info p {
  font-size: 14px;
  font-weight: 400;
  text-wrap: balance;
  line-height: 1.2;
}
</style>
