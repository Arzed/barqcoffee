import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  CATEGORY_TABS,
  MENU_ITEMS,
  type CoffeeTemp,
  type MenuCategoryId,
  type MenuItem,
} from '../data/menu';
import MenuCard from './MenuCard';

type CategoryFilter = 'all' | MenuCategoryId;
type TempFilter = 'all' | CoffeeTemp;

export default function MenuCatalog() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [coffeeTemp, setCoffeeTemp] = useState<TempFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (activeCategory === 'coffee' && coffeeTemp !== 'all' && item.temp !== coffeeTemp) {
        return false;
      }
      if (!normalizedQuery) return true;

      const haystack = [
        item.name,
        item.description,
        item.categoryLabel,
        ...(item.variants || []),
        ...(item.addons?.map((a) => a.name) || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, coffeeTemp, normalizedQuery]);

  const showGroupedAll = activeCategory === 'all' && !normalizedQuery;

  const groupedSections = useMemo(() => {
    if (!showGroupedAll) return [];
    const sections: { id: string; title: string; items: MenuItem[] }[] = [
      {
        id: 'menu-coffee-ice',
        title: 'Coffee — Ice',
        items: MENU_ITEMS.filter((m) => m.category === 'coffee' && m.temp === 'ice'),
      },
      {
        id: 'menu-coffee-hot',
        title: 'Coffee — Hot',
        items: MENU_ITEMS.filter((m) => m.category === 'coffee' && m.temp === 'hot'),
      },
      {
        id: 'menu-non-coffee',
        title: 'Non Coffee',
        items: MENU_ITEMS.filter((m) => m.category === 'non-coffee'),
      },
      {
        id: 'menu-special-sandwich',
        title: 'Special Sandwich',
        items: MENU_ITEMS.filter((m) => m.category === 'special-sandwich'),
      },
      {
        id: 'menu-roti-bakar',
        title: 'Roti Bakar',
        items: MENU_ITEMS.filter((m) => m.category === 'roti-bakar'),
      },
      {
        id: 'menu-cemilan',
        title: 'Cemilan',
        items: MENU_ITEMS.filter((m) => m.category === 'cemilan'),
      },
      {
        id: 'menu-makanan',
        title: 'Makanan',
        items: MENU_ITEMS.filter((m) => m.category === 'makanan'),
      },
    ];
    return sections;
  }, [showGroupedAll]);

  function handleSelectCategory(id: CategoryFilter) {
    setActiveCategory(id);
    if (id !== 'coffee') {
      setCoffeeTemp('all');
    }
  }

  function resetAllFilters() {
    setActiveCategory('all');
    setCoffeeTemp('all');
    setSearchQuery('');
  }

  return (
    <section id="menu" className="bg-porcelain py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-espresso-ink sm:text-4xl">
              Daftar Menu Lengkap
            </h2>
            <p className="mt-3 text-base text-roast-muted">
              Cari minuman atau makanan, pilih varian rasa, dan kumpulkan pesanan sebelum kirim ke kasir atau WhatsApp.
            </p>
          </div>
          <p className="price-num text-sm font-semibold text-roast-muted">
            Menampilkan {filteredItems.length} dari {MENU_ITEMS.length} menu
          </p>
        </div>

        {/* Sticky search & filter controls */}
        <div className="mt-8 space-y-4 rounded-2xl border border-line-soft bg-sage-mist p-4 sm:p-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-roast-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              inputMode="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Cari menu atau varian (contoh: Saraba, Seblak, Mont Blanc, Srikaya)...'
              aria-label="Cari menu BarQ Coffee"
              className="w-full rounded-xl border border-line-soft bg-porcelain py-3 pr-11 pl-11 text-sm text-espresso-ink placeholder:text-roast-muted"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus kata pencarian"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-roast-muted hover:bg-sage-mist hover:text-espresso-ink cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter kategori menu"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                    isActive
                      ? 'bg-pandan-deep text-porcelain'
                      : 'border border-line-soft bg-porcelain text-espresso-ink hover:border-pandan-deep/40'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`price-num text-[11px] ${
                      isActive ? 'text-pandan-muted' : 'text-roast-muted'
                    }`}
                  >
                    ({categoryCounts[tab.id] || 0})
                  </span>
                </button>
              );
            })}
          </div>

          {activeCategory === 'coffee' && (
            <div className="flex flex-wrap items-center gap-2 border-t border-line-soft pt-3">
              <span className="mr-1 text-xs font-semibold text-roast-muted">
                Suhu seduhan:
              </span>
              {(
                [
                  { id: 'all', label: 'Semua Coffee (16)' },
                  { id: 'ice', label: 'Ice (11)' },
                  { id: 'hot', label: 'Hot (5)' },
                ] as const
              ).map((opt) => {
                const isTempActive = coffeeTemp === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCoffeeTemp(opt.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      isTempActive
                        ? 'bg-gula-aren text-porcelain'
                        : 'border border-line-soft bg-porcelain text-espresso-ink hover:border-gula-aren'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Menu Grid */}
        {showGroupedAll ? (
          <div className="mt-12 space-y-14">
            {groupedSections.map((section) => (
              <div key={section.id} id={section.id} className="scroll-mt-24">
                <div className="flex items-baseline justify-between border-b border-line-soft pb-3">
                  <h3 className="font-display text-2xl font-extrabold text-espresso-ink">
                    {section.title}
                  </h3>
                  <span className="price-num text-xs font-bold text-roast-muted">
                    {section.items.length} menu
                  </span>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : filteredItems.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-line-soft bg-sage-mist px-6 py-12 text-center">
            <h3 className="font-display text-xl font-bold text-espresso-ink">
              Menu tidak ditemukan
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-roast-muted">
              Tidak ada menu yang cocok dengan kata &ldquo;{searchQuery}&rdquo;. Coba kata kunci lain atau tampilkan semua menu.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-pandan-deep px-5 py-2.5 text-sm font-semibold text-porcelain transition-colors hover:bg-pandan-mid cursor-pointer"
            >
              Reset Pencarian
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
