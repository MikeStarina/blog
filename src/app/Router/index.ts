import { createRouter, createWebHistory } from 'vue-router'
import { MainPage } from '../../pages/MainPage'
import { Intro } from '../../pages/BlogPages'

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: MainPage },
        { path: '/intro', component: Intro },
    ],
})