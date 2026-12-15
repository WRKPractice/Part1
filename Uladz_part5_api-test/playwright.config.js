import { defineConfig } from '@playwright/test';

export default defineConfig({
    // Базовый адрес стенда — единственное место, где он задаётся.
    // Можно переопределить без правки кода: $env:BASE_URL = '...'
    use: {
        baseURL: process.env.BASE_URL ?? 'https://restful-booker.herokuapp.com',
    },
    // Стенд публичный и сбрасывает базу каждые ~10 минут,
    // поэтому на environmental-флакай (таймауты, редкие 404) даём ретраи
    retries: 2,
    reporter: 'list',
});