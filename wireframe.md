# Website Wireframe: Pantry Chef

## Page Structure (Vertical Stack)

### 1. Navigation Bar (Sticky)
- [Logo: Lucide 'Utensils'] Pantry Chef (Font: Bold, Orange-500)
- [Link] GitHub Repository (Right aligned)
- [Toggle] Theme Switcher (Dark/Light)

### 2. Hero Section (Visual Focus)
- **H1 Title:** "Преврати продукты в кулинарный шедевр" (Centered, Max-width: 800px)
- **Subtitle:** "Введите ингредиенты через запятую, и мы подберем идеальный рецепт."
- **Search Container:**
  - Input field: Rounded-full, Large padding, Shadow-md.
  - Placeholder: "курица, сыр, чеснок..."
  - Search Button: Icon 'Search', Background: Orange-500.

### 3. Filters & Stats (Optional)
- Text: "Найдено [X] рецептов"
- Filter chips: "Быстро (до 30 мин)", "Минимум ингредиентов".

### 4. Results Grid (Main Content)
- **Grid Layout:** 1 column (mobile), 2 columns (tablet), 3-4 columns (desktop).
- **Recipe Card Design:**
  - Top: Image (Aspect-ratio: 16/9, Hover scale effect).
  - Middle: Title (Line-clamp: 2), Badge "Missing: [N] ingredients".
  - Bottom: Button "Смотреть рецепт" (Outline style).

### 5. Detailed Recipe Modal
- Overlay: Blurred background.
- Left side: Large Image + Cook time + Servings.
- Right side: Ingredients list + Step-by-step instructions.

### 6. Footer
- Simple text: "Made with 🧡 using Vibe Coding"
- Social icons (Twitter/GitHub).