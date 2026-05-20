import type { FC } from 'react';

interface CategoryFiltersProps {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export const CategoryFilters: FC<CategoryFiltersProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {/* Botão Todos */}
      <button 
        onClick={() => setSelectedCategory('Todos')}
        className={`px-5 py-2 rounded-xl border transition-all text-body-md font-semibold cursor-pointer ${
          selectedCategory === 'Todos'
            ? 'bg-orange-600 border-orange-600 text-white shadow-sm'
            : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
        }`}
      >
        Todos
      </button>

      {/* Categorias Dinâmicas */}
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`px-5 py-2 rounded-xl border transition-all text-body-md font-semibold uppercase text-[11px] tracking-wider cursor-pointer ${
            selectedCategory === cat
              ? 'bg-orange-600 border-orange-600 text-white shadow-sm'
              : 'border-gray-200 bg-white text-gray-750 hover:border-gray-400'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};
