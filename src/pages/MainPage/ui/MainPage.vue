<script setup lang="ts">
import { Header } from "../../../widgets/Header";
import { contacts } from "../model/contacts";
import Counter from "../../../shared/counter/Counter.vue";
import { BLOG_ITEMS } from "../model/blogItems";
import BlogCard from "./BlogCard.vue";
</script>

<template>
  <main class="page">
    <Header />
    <div class="page__content">
      <aside class="page__sidebar">
        <Counter count="02" />
        <div class="page__avatarWrapper">
          <img
            src="../../../../public/avatar.jpeg"
            alt="avatar"
            class="page__sidebarAvatar"
            width="180"
            height="180"
          />
        </div>
        <div class="page__sidebarBlock">
          <Counter count="04" />
          <ul class="page__contactsList">
            <template v-for="c in contacts" :key="c.id">
              <li v-if="!c.link" :key="c.id" class="page__contactsListItem">
                <b>{{ c.name }}{{ c.text ? ":" : "" }}</b> {{ c.text ?? "" }}
              </li>
              <li v-if="c.link" :key="c.id" class="page__contactsListItem">
                <a :href="c.link" target="_blank">
                  <b>{{ c.name }}{{ c.text ? ":" : "" }}</b> {{ c.text ?? "" }}
                </a>
              </li>
            </template>
          </ul>
        </div>
      </aside>
      <section class="page__mainContent">
        <div class="page__quoteBlock">
          <Counter count="03" />
          <p class="page__sidebarQuote">
            Hi there!, My name is Mike Starina and I'm a frontend/product
            engineer. This is my blog and also this is a place for my
            experiments with modern features of web platform and all things
            around it.
          </p>
        </div>
        <ul class="page__blogList">
          <Counter count="05" />
          <li
            class="page__blogListItem"
            v-for="blogItem in BLOG_ITEMS"
            :key="blogItem.id"
          >
            <BlogCard
              :id="blogItem.id"
              :href="blogItem.href"
              :title="blogItem.title"
              :cover="blogItem.cover"
              :date="blogItem.date"
              :description="blogItem.description"
            />
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>

<style scoped>
.page {
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.page__content {
  width: 100%;
  display: grid;
  grid-template-columns: 300px 1fr;
  flex: 1 1 auto;
}

.page__sidebar {
  width: 100%;
  border-right: 1px solid lightgray;
  display: flex;
  flex-direction: column;
  grid-row: 1 / -1;
  padding-bottom: 20px;
  position: relative;
}

.page__avatarWrapper {
  margin-top: 20px;
  border: 1px solid lightgray;
  width: calc(100% - 40px);
  border-radius: 50%;
  min-width: 180px;
  align-self: center;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  flex: 0 0 auto;
}

.page__sidebarAvatar {
  width: 100%;
  height: 100%;
  filter: grayscale(100%);
  object-fit: cover;
}

.page__sidebarQuote {
  font-size: 14px;
  font-weight: 400;
  max-width: 75%;
  line-height: 1.2;
}

.page__sidebarBlock {
  width: 100%;
  border-top: 1px solid lightgray;
  padding: 20px;
  margin-top: 20px;
  position: relative;
}

.page__mainContent {
  width: 100%;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
}

.page__quoteBlock {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  height: 300px;
  flex: 0 0 auto;
  border-bottom: 1px solid lightgray;
  position: relative;
}

.page__contactsList {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.page__contactsListItem {
  font-size: 14px;
  white-space: nowrap;
}
.page__contactsListItem a {
  text-decoration: underline;
  line-height: 1.4;
}

.page__blogList {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px;
  position: relative;
  height: 100%;
  flex: 1 1 auto;
}
</style>
