import { Search } from "lucide-react";
import { uiCopy } from "@/lib/ui-copy";

type IngredientSearchProps = {
  ingredients: string;
  loading: boolean;
  onIngredientsChange: (value: string) => void;
  onSearch: () => void;
};

export const IngredientSearch = ({
  ingredients,
  loading,
  onIngredientsChange,
  onSearch,
}: IngredientSearchProps) => (
  <div className="w-full max-w-2xl rounded-2xl border border-stone-200/80 bg-white p-2 shadow-md dark:border-stone-700 dark:bg-stone-900">
    <form
      className="flex w-full flex-col gap-2 sm:flex-row sm:items-stretch"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <label className="sr-only" htmlFor="ingredient-search">
        {uiCopy.hero.inputLabel}
      </label>
      <input
        id="ingredient-search"
        type="search"
        name="ingredients"
        value={ingredients}
        onChange={(event) => onIngredientsChange(event.target.value)}
        placeholder={uiCopy.hero.searchPlaceholder}
        autoComplete="off"
        className="min-h-[3rem] w-full flex-1 rounded-2xl border-0 bg-stone-50 px-4 py-3 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 dark:bg-stone-800 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:ring-orange-400/40"
      />
      <button
        type="button"
        onClick={onSearch}
        disabled={loading}
        className="inline-flex min-h-[3rem] shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 dark:focus:ring-offset-stone-900"
        aria-label={uiCopy.hero.searchButtonAria}
      >
        <Search className="h-5 w-5" aria-hidden />
        <span>{uiCopy.hero.searchButtonLabel}</span>
      </button>
    </form>
  </div>
);
