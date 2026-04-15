export type RecipeCard = {
  id: number;
  title: string;
  image: string;
  missedIngredientCount: number;
};

type SpoonacularRecipe = {
  id: number;
  title: string;
  image: string;
  missedIngredientCount: number;
};

const BASE_URL = "https://api.spoonacular.com/recipes/findByIngredients";
const RU_TO_EN_INGREDIENTS: Record<string, string> = {
  курица: "chicken",
  говядина: "beef",
  свинина: "pork",
  рыба: "fish",
  лосось: "salmon",
  тунец: "tuna",
  сыр: "cheese",
  молоко: "milk",
  сливки: "cream",
  масло: "butter",
  яйцо: "egg",
  яйца: "eggs",
  чеснок: "garlic",
  лук: "onion",
  томат: "tomato",
  помидор: "tomato",
  картофель: "potato",
  картошка: "potato",
  морковь: "carrot",
  рис: "rice",
  макароны: "pasta",
  спагетти: "spaghetti",
  мука: "flour",
  сахар: "sugar",
  соль: "salt",
  перец: "pepper",
  хлеб: "bread",
  огурец: "cucumber",
  брокколи: "broccoli",
  шампиньоны: "mushrooms",
};

const normalizeIngredients = (value: string): string[] =>
  value
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

const toEnglishIngredients = (items: string[]): string =>
  items
    .map((item) => RU_TO_EN_INGREDIENTS[item] ?? item)
    .join(",");

const fetchRecipes = async (
  ingredients: string,
  apiKey: string
): Promise<RecipeCard[]> => {
  const params = new URLSearchParams({
    ingredients,
    number: "12",
    ignorePantry: "true",
    ranking: "2",
    apiKey,
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Сервис рецептов временно недоступен.");
  }

  const data = (await response.json()) as SpoonacularRecipe[];
  return data.map((recipe) => ({
    id: recipe.id,
    title: recipe.title,
    image: recipe.image,
    missedIngredientCount: recipe.missedIngredientCount,
  }));
};

export const searchRecipesByIngredients = async (
  ingredients: string
): Promise<RecipeCard[]> => {
  const apiKey = process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Ключ API не найден. Проверьте NEXT_PUBLIC_SPOONACULAR_API_KEY в .env.local."
    );
  }

  const normalizedIngredients = normalizeIngredients(ingredients);
  const originalQuery = normalizedIngredients.join(",");
  const translatedQuery = toEnglishIngredients(normalizedIngredients);
  const queryCandidates = Array.from(
    new Set([originalQuery, translatedQuery])
  ).filter(Boolean);

  for (const query of queryCandidates) {
    const recipes = await fetchRecipes(query, apiKey);
    if (recipes.length > 0) {
      return recipes;
    }
  }

  return [];
};
