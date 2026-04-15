import Image from "next/image";
import { RecipeCard } from "@/lib/spoonacular";
import { uiCopy } from "@/lib/ui-copy";

type RecipesGridProps = {
  recipes: RecipeCard[];
  loading: boolean;
  error: string | null;
  hasSearched: boolean;
};

export const RecipesGrid = ({
  recipes,
  loading,
  error,
  hasSearched,
}: RecipesGridProps) => {
  if (loading) {
    return (
      <p className="mt-6 text-base text-stone-600 dark:text-stone-300">
        {uiCopy.hero.loading}
      </p>
    );
  }

  if (error) {
    return (
      <p className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300">
        {error}
      </p>
    );
  }

  if (hasSearched && recipes.length === 0) {
    return (
      <p className="mt-6 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">
        {uiCopy.hero.emptyResults}
      </p>
    );
  }

  if (!recipes.length) {
    return null;
  }

  return (
    <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map((recipe) => (
        <article
          key={recipe.id}
          className="overflow-hidden rounded-xl border border-stone-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-stone-700 dark:bg-stone-900"
        >
          <div className="relative aspect-[16/9] w-full bg-stone-100 dark:bg-stone-800">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-2 p-4 text-left">
            <h3 className="line-clamp-2 text-base font-semibold text-stone-900 dark:text-stone-50">
              {recipe.title}
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-300">
              {uiCopy.hero.missingIngredientsLabel}: {recipe.missedIngredientCount}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
};
