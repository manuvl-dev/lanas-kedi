import type { Category } from "../data/categories";

interface CategoryCardProps {
  category: Category;
}

function CategoryCard({ category }: CategoryCardProps) {
  const categoryId = `categoria-${category.name
    .toLowerCase()
    .replaceAll(" ", "-")}`;

  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">

      {/* Placeholder */}
      <div
        className={`flex aspect-[4/3] flex-col items-center justify-center gap-3 ${category.color}`}
      >
        <span className="text-5xl">
          {category.emoji}
        </span>

        <span className="text-xs tracking-[0.2em] text-chocolate/60">
          COLECCIÓN
        </span>
      </div>

      {/* Información */}
      <div className="p-5">
        <h3 className="font-serif text-xl text-chocolate">
          {category.name}
        </h3>

        <p className="mt-2 min-h-10 text-sm leading-relaxed text-chocolate/60">
          {category.description}
        </p>

        <a
          href={`#${categoryId}`}
          className="mt-5 inline-block text-sm font-semibold text-rose transition-colors hover:text-chocolate"
        >
          Ver productos →
        </a>
      </div>

    </article>
  );
}

export default CategoryCard;