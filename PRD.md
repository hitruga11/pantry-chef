# Project: Pantry Chef (Full Specification)

## 1. Core Concept
Одностраничное приложение (SPA) для поиска рецептов. ИИ должен фокусироваться на чистоте кода и отзывчивости интерфейса.

## 2. Технический стек
- Framework: Next.js 14+ (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Data Source: Spoonacular API (endpoint: /recipes/findByIngredients)
- Icons: Lucide-react

## 3. Правила разработки (Rules)
- **Git:** Коммитить каждое значимое изменение. Формат: `type: description`.
- **UI:** Использовать Mobile-First подход.
- **Components:** Разделять логику (services/) и отображение (components/).
- **Error Handling:** Обязательно обрабатывать пустые результаты и ошибки API.
- **Performance:** Использовать `next/image` для оптимизации картинок.

## 4. Схема API (Endpoints)
- GET `https://api.spoonacular.com/recipes/findByIngredients?ingredients={list}&number=12&apiKey={key}`
- GET `https://api.spoonacular.com/recipes/{id}/information` (для модального окна).