# Инструкция по деплою проекта

Этот проект можно бесплатно разместить на различных платформах. Ниже описаны все варианты.

## 🚀 Вариант 1: Vercel (Рекомендуется)

Vercel автоматически определяет Vite проекты и требует минимальной настройки.

### Способ 1: Через GitHub (автоматический деплой)

1. **Создайте репозиторий на GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/ваш-username/edu-companion-today.git
   git push -u origin main
   ```

2. **Зайдите на [vercel.com](https://vercel.com) и войдите через GitHub**

3. **Нажмите "Add New Project"**

4. **Выберите ваш репозиторий**

5. **Настройки проекта:**
   - Framework Preset: `Vite`
   - Root Directory: `./` (оставьте как есть)
   - Build Command: `npm run build` (определится автоматически)
   - Output Directory: `dist` (определится автоматически)

6. **Нажмите "Deploy"**

Готово! Ваш сайт будет доступен по адресу `https://ваш-проект.vercel.app`

### Способ 2: Через Vercel CLI

1. **Установите Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Зайдите в папку проекта и выполните:**
   ```bash
   vercel
   ```

3. **Следуйте инструкциям в терминале**

4. **Для продакшн деплоя:**
   ```bash
   vercel --prod
   ```

### Преимущества Vercel:
- ✅ Автоматический деплой при каждом push в main ветку
- ✅ Preview деплои для каждой ветки/PR
- ✅ Мгновенная деплой
- ✅ Автоматический HTTPS
- ✅ Глобальный CDN
- ✅ Бесплатный кастомный домен

---

## 🌐 Вариант 2: Netlify

### Способ 1: Через GitHub (автоматический деплой)

1. **Зайдите на [netlify.com](https://netlify.com) и войдите через GitHub**

2. **Нажмите "Add new site" → "Import an existing project"**

3. **Выберите ваш репозиторий**

4. **Настройки сборки:**
   - Build command: `npm run build`
   - Publish directory: `dist`

5. **Нажмите "Deploy site"**

### Способ 2: Drag & Drop (без Git)

1. **Соберите проект локально:**
   ```bash
   npm run build
   ```

2. **Зайдите на [app.netlify.com/drop](https://app.netlify.com/drop)**

3. **Перетащите папку `dist` в браузер**

### Способ 3: Через Netlify CLI

1. **Установите Netlify CLI:**
   ```bash
   npm i -g netlify-cli
   ```

2. **Соберите проект:**
   ```bash
   npm run build
   ```

3. **Зайдите в папку проекта и выполните:**
   ```bash
   netlify deploy
   ```

4. **Для продакшн деплоя:**
   ```bash
   netlify deploy --prod
   ```

### Преимущества Netlify:
- ✅ Автоматический деплой из Git
- ✅ Формы и функции (если понадобятся)
- ✅ Split testing
- ✅ Бесплатный SSL

---

## ⚡ Вариант 3: Cloudflare Pages

1. **Зайдите на [dash.cloudflare.com](https://dash.cloudflare.com)**

2. **Выберите "Workers & Pages" → "Create application" → "Pages" → "Connect to Git"**

3. **Авторизуйтесь через GitHub и выберите репозиторий**

4. **Настройки проекта:**
   - Project name: `edu-companion-today`
   - Production branch: `main`
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`

5. **Нажмите "Save and Deploy"**

### Преимущества Cloudflare Pages:
- ✅ Очень быстрый CDN
- ✅ Неограниченная пропускная способность
- ✅ Интеграция с Cloudflare Workers

---

## 📦 Вариант 4: GitHub Pages (простой вариант)

### Настройка проекта для GitHub Pages:

1. **Обновите `vite.config.ts`:**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/edu-companion-today/' // замените на имя вашего репозитория
})
```

2. **Добавьте скрипт деплоя в `package.json`:**

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. **Установите gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **Деплой:**
   ```bash
   npm run deploy
   ```

5. **Включите GitHub Pages в настройках репозитория:**
   - Settings → Pages → Source: `gh-pages branch`

### Преимущества GitHub Pages:
- ✅ Полностью бесплатно
- ✅ Простая интеграция с GitHub

---

## 🔧 Общие шаги перед деплоем

### 1. Проверьте сборку локально:

```bash
npm install
npm run build
npm run preview
```

### 2. Убедитесь, что проект компилируется без ошибок:

```bash
npm run lint
```

### 3. Инициализируйте Git (если еще не сделано):

```bash
git init
git add .
git commit -m "Initial commit"
```

---

## 🎯 Рекомендации

**Для быстрого старта:** Используйте **Vercel** через GitHub — это самый простой и быстрый способ.

**Для максимальной производительности:** Используйте **Cloudflare Pages**.

**Для простоты без Git:** Используйте **Netlify Drag & Drop**.

---

## 🆘 Решение проблем

### Проблема: Белый экран после деплоя

**Решение:** Убедитесь, что настроены правильные редиректы для SPA. Файлы `vercel.json` и `netlify.toml` уже содержат необходимые настройки.

### Проблема: 404 ошибки при переходе по прямым ссылкам

**Решение:** Это нормально для SPA. Редиректы должны перенаправлять все запросы на `index.html`. Проверьте конфигурационные файлы.

### Проблема: Ошибки сборки

**Решение:** 
1. Проверьте сборку локально: `npm run build`
2. Убедитесь, что все зависимости установлены
3. Проверьте версию Node.js (рекомендуется 18+)

---

## 📝 Примечания

- Все платформы предоставляют бесплатный HTTPS
- Кастомные домены обычно можно подключить в настройках проекта
- Для автоматического деплоя рекомендуется использовать Git интеграцию
- Все платформы поддерживают preview деплои для pull requests

Удачи с деплоем! 🚀
