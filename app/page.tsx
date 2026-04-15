"use client";

import { useCallback, useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { RecipeCard, searchRecipesByIngredients } from "@/lib/spoonacular";
import { uiCopy } from "@/lib/ui-copy";

const HomePage = () => {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState<RecipeCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback(async () => {
    const normalized = ingredients.trim();
    if (!normalized) {
      setHasSearched(false);
      setRecipes([]);
      setError(uiCopy.hero.emptyQueryError);
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const data = await searchRecipesByIngredients(normalized);
      setRecipes(data);
    } catch (searchError) {
      setRecipes([]);
      if (searchError instanceof Error) {
        setError(searchError.message);
      } else {
        setError(uiCopy.hero.fallbackError);
      }
    } finally {
      setLoading(false);
    }
  }, [ingredients]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--background)] pt-16">
        <HeroSection
          ingredients={ingredients}
          loading={loading}
          recipes={recipes}
          hasSearched={hasSearched}
          error={error}
          onIngredientsChange={setIngredients}
          onSearch={handleSearch}
        />
      </main>
    </>
  );
};

export default HomePage;
