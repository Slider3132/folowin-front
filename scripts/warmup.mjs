#!/usr/bin/env node
/**
 * Скрипт для прогрева страниц в dev режиме
 * Запускается автоматически после старта dev сервера
 */

const pages = ['/', '/dashboard', '/categories', '/products', '/orders'];

const BASE_URL = 'http://localhost:3000';

const warmup = async () => {
  console.log('🔥 Warming up pages...\n');

  for (const page of pages) {
    try {
      const start = Date.now();
      await fetch(`${BASE_URL}${page}`);
      const time = Date.now() - start;
      console.log(`✓ ${page} - ${time}ms`);
    } catch (e) {
      console.log(`✗ ${page} - failed (server not ready?)`);
    }
  }

  console.log('\n✅ Warmup complete!');
};

// Ждем пока сервер запустится
setTimeout(warmup, 3000);
