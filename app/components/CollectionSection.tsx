"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon, SearchIcon } from "./Icons";
import { useInView } from "./useInView";

type FilterCategory =
  | "All"
  | "Clothing"
  | "Bag"
  | "Shoes"
  | "Accessories"
  | "Popular";

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  alt: string;
  category: Exclude<FilterCategory, "All" | "Popular">;
  popular: boolean;
}

const FILTERS: FilterCategory[] = [
  "All",
  "Clothing",
  "Bag",
  "Shoes",
  "Accessories",
  "Popular",
];

const PRODUCTS: Product[] = [
  {
    id: "frost-suit",
    name: "Frost Suit",
    price: "$1390",
    image: "/images/product-frost-suit.jpg",
    alt: "Frost Suit — pale ice-grey oversized utility jacket and trousers",
    category: "Clothing",
    popular: true,
  },
  {
    id: "shadow-wrap",
    name: "Shadow Wrap",
    price: "$1480",
    image: "/images/product-shadow-wrap.jpg",
    alt: "Shadow Wrap — draped sheer charcoal-grey sculptural outfit",
    category: "Clothing",
    popular: false,
  },
  {
    id: "stone-hoodie-set",
    name: "Stone Hoodie Set",
    price: "$1658",
    image: "/images/product-stone-hoodie-set.jpg",
    alt: "Stone Hoodie Set — taupe structured jacket and draped trousers",
    category: "Clothing",
    popular: false,
  },
  {
    id: "charcoal-puffer",
    name: "Charcoal Puffer",
    price: "$1320",
    image: "/images/product-charcoal-puffer.jpg",
    alt: "Charcoal Puffer — dark quilted utility jacket and cargo pants",
    category: "Clothing",
    popular: true,
  },
];

export function CollectionSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { ref: gridRef, isVisible } = useInView<HTMLDivElement>(0.1);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesFilter =
        activeFilter === "All"
          ? true
          : activeFilter === "Popular"
            ? product.popular
            : product.category === activeFilter;

      const matchesSearch =
        query.length === 0 || product.name.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="w-full bg-white text-[#0b0d0a]"
    >
      <div className="mx-auto w-full max-w-[1810px] px-[4.2%] py-[12%] sm:py-[8%]">
        <h2
          id="collection-heading"
          className="text-[clamp(36px,5.5vw,100px)] font-normal leading-[1] tracking-[-0.03em] text-[#0b0d0a]"
        >
          Explore Our Collection
        </h2>

        {/* Toolbar row */}
        <div className="mt-6 flex flex-col gap-4 sm:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter products"
            className="flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`velora-press rounded-full px-4 py-2 text-[13px] font-normal leading-none sm:px-5 sm:py-2.5 sm:text-[14px] ${
                    isActive
                      ? "border border-[#0b0d0a] bg-[#0b0d0a] text-white"
                      : "border border-[#b8b8b8] bg-transparent text-[#555555] hover:border-[#0b0d0a] hover:text-[#0b0d0a]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <label className="relative flex w-full items-center lg:w-[240px] xl:w-[270px]">
            <span className="sr-only">Search products</span>
            <SearchIcon className="pointer-events-none absolute left-4 h-4 w-4 text-[#0b0d0a]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search Product..."
              className="w-full rounded-full border border-[#b8b8b8] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#0b0d0a] placeholder:text-[#767676] focus:border-[#0b0d0a]"
            />
          </label>
        </div>

        {/* Product grid */}
        <div ref={gridRef} className="mt-8 sm:mt-10">
          {filteredProducts.length === 0 ? (
            <p className="py-16 text-center text-[18px] text-[#555555]">
              No products found.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-[1.8%] sm:gap-y-10 lg:grid-cols-4">
              {filteredProducts.map((product, index) => (
                <article
                  key={product.id}
                  style={{ transitionDelay: `${index * 80}ms` }}
                  className={`velora-product-card anim-collection-item ${
                    isVisible ? "is-visible" : ""
                  } group flex flex-col`}
                >
                  {/* Clipped frame with 1px inner border */}
                  <div className="velora-card-outer">
                    <div className="velora-card-inner flex items-center justify-center p-[6%]">
                      <Image
                        src={product.image}
                        alt={product.alt}
                        width={581}
                        height={1007}
                        sizes="(max-width: 1023px) 46vw, 22vw"
                        className="velora-card-img h-full w-full object-contain object-center"
                      />
                    </div>
                  </div>

                  {/* Product metadata */}
                  <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
                    <div className="min-w-0">
                      <h3 className="truncate text-[clamp(14px,1.3vw,24px)] font-medium leading-[1.2] text-[#0b0d0a]">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 text-[clamp(13px,1vw,18px)] font-normal text-[#555555]">
                        {product.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`View ${product.name}`}
                      className="velora-arrow-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#b8b8b8] bg-white text-[#555555] sm:h-10 sm:w-10 lg:h-[clamp(36px,2.8vw,48px)] lg:w-[clamp(36px,2.8vw,48px)]"
                    >
                      <ArrowUpRightIcon className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
