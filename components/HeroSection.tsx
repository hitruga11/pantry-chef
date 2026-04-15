import { uiCopy } from "@/lib/ui-copy";
import { IngredientSearch } from "@/components/IngredientSearch";
import { RecipeCard } from "@/lib/spoonacular";
import { RecipesGrid } from "@/components/RecipesGrid";

type HeroSectionProps = {
  ingredients: string;
  loading: boolean;
  recipes: RecipeCard[];
  hasSearched: boolean;
  error: string | null;
  onIngredientsChange: (value: string) => void;
  onSearch: () => void;
};

export const HeroSection = ({
  ingredients,
  loading,
  recipes,
  hasSearched,
  error,
  onIngredientsChange,
  onSearch,
}: HeroSectionProps) => (
  <section
    className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 pb-16 pt-8 text-center sm:px-6 sm:pt-12"
    aria-labelledby="hero-title"
  >
    <h1
      id="hero-title"
      className="max-w-[800px] text-balance text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50 sm:text-4xl md:text-5xl"
    >
      {uiCopy.hero.title}
    </h1>
    <p className="mt-4 max-w-xl text-pretty text-base text-stone-600 dark:text-stone-400 sm:text-lg">
      {uiCopy.hero.subtitle}
    </p>
    <div className="mt-10 flex w-full justify-center">
      <IngredientSearch
        ingredients={ingredients}
        loading={loading}
        onIngredientsChange={onIngredientsChange}
        onSearch={onSearch}
      />
    </div>
    <RecipesGrid
      recipes={recipes}
      loading={loading}
      hasSearched={hasSearched}
      error={error}
    />
  </section>
);
