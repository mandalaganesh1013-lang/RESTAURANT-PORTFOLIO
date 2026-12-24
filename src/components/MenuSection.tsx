import {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Settings2,
  Trash2,
  X,
} from 'lucide-react';
import {
  INITIAL_MENU_ITEMS,
  KITCHEN_VISUAL_PREVIEWS,
  MENU_CATEGORIES,
  type DietaryType,
  type MenuCategoryId,
  type MenuItem,
} from '../data/restaurantData';
import {SafeImage} from './SafeImage';
import {TeluguDivider} from './TeluguOrnament';

const STORAGE_KEY = 'urban_mayabazar_menu_v1';

function loadMenu(): MenuItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_MENU_ITEMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to verified initial menu
  }
  return INITIAL_MENU_ITEMS;
}

function DietaryMark({dietary}: {dietary: DietaryType}) {
  if (dietary === 'veg') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#7FBF88] shrink-0">
        <span
          className="w-2.5 h-2.5 border border-[#7FBF88] flex items-center justify-center rounded-[2px]"
          aria-hidden="true"
        >
          <span className="w-1.5 h-1.5 bg-[#7FBF88] rounded-full" />
        </span>
        <span>Veg</span>
      </span>
    );
  }
  if (dietary === 'both') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#E2C282] shrink-0">
        <span
          className="w-2.5 h-2.5 border border-[#E2C282] flex items-center justify-center rounded-[2px]"
          aria-hidden="true"
        >
          <span className="w-1.5 h-1.5 bg-[#E2C282] rounded-full" />
        </span>
        <span>Veg / Non-Veg</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#E07A5F] shrink-0">
      <span
        className="w-2.5 h-2.5 border border-[#E07A5F] flex items-center justify-center rounded-[2px]"
        aria-hidden="true"
      >
        <span className="w-1.5 h-1.5 bg-[#E07A5F] rounded-full" />
      </span>
      <span>Non-Veg</span>
    </span>
  );
}

interface EditorFormState {
  id: string | null;
  name: string;
  price: string;
  category: MenuCategoryId;
  dietary: DietaryType;
}

const EMPTY_FORM: EditorFormState = {
  id: null,
  name: '',
  price: '',
  category: 'telugolla-non-veg-starters',
  dietary: 'non-veg',
};

export function MenuSection() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(loadMenu);
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [formState, setFormState] = useState<EditorFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(menuItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [menuItems]);

  useEffect(() => {
    if (!isManagerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsManagerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isManagerOpen]);

  const filteredBySearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return item.name.toLowerCase().includes(q);
    });
  }, [menuItems, selectedCategory, searchQuery]);

  const groupedCategories = useMemo(() => {
    return MENU_CATEGORIES.map((category) => ({
      ...category,
      items: filteredBySearch.filter((item) => item.category === category.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredBySearch]);

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = formState.name.trim();
    const cleanPrice = formState.price.trim();
    if (!cleanName || !cleanPrice) {
      setFormError('Please enter both a dish name and price.');
      return;
    }
    const formattedPrice = cleanPrice.startsWith('₹') ? cleanPrice : `₹${cleanPrice}`;

    if (formState.id) {
      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === formState.id
            ? {
                ...item,
                name: cleanName,
                price: formattedPrice,
                category: formState.category,
                dietary: formState.dietary,
              }
            : item,
        ),
      );
    } else {
      const newItem: MenuItem = {
        id: `custom-${Date.now()}`,
        name: cleanName,
        price: formattedPrice,
        category: formState.category,
        dietary: formState.dietary,
      };
      setMenuItems((prev) => [...prev, newItem]);
    }
    setFormState(EMPTY_FORM);
    setFormError('');
  };

  const handleEditClick = (item: MenuItem) => {
    setFormState({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      dietary: item.dietary,
    });
    setFormError('');
  };

  const handleDeleteClick = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
    if (formState.id === id) {
      setFormState(EMPTY_FORM);
    }
  };

  const handleResetMenu = () => {
    setMenuItems(INITIAL_MENU_ITEMS);
    setFormState(EMPTY_FORM);
    setFormError('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#0B0A09]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.12em] text-[#D4A95B] mb-3">
              Our Kitchen &amp; Bar Menu
            </p>
            <h2 className="font-display font-semibold text-[#F5EFE6] text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.06]">
              Authentic Telugu Starters, Combos &amp; Curries
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs text-[#9A8E7D]">
              Menu prices and availability may change.
            </p>
            <button
              type="button"
              onClick={() => setIsManagerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#E2C282] border border-[#D4A95B]/35 hover:bg-[#D4A95B]/10 rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>Manage Menu</span>
            </button>
          </div>
        </div>

        {/* Real Kitchen Visual Showcase Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {KITCHEN_VISUAL_PREVIEWS.map((photo) => (
            <div
              key={photo.src}
              className="group relative overflow-hidden rounded-sm bg-[#161311] aspect-[4/3]"
            >
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0B0A09]/88 to-transparent">
                <p className="text-xs font-medium text-[#F5EFE6]">{photo.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-[#D4A95B]/15 mb-10">
          {/* Interactive Category Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#C45A32] text-[#F5EFE6]'
                  : 'bg-[#171310] text-[#C8BBA8] hover:text-[#F5EFE6] border border-[#D4A95B]/15'
              }`}
            >
              All ({menuItems.length})
            </button>

            {MENU_CATEGORIES.map((category) => {
              const count = menuItems.filter((item) => item.category === category.id).length;
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C45A32] text-[#F5EFE6]'
                      : 'bg-[#171310] text-[#C8BBA8] hover:text-[#F5EFE6] border border-[#D4A95B]/15'
                  }`}
                >
                  {category.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full xl:w-80">
            <Search
              className="w-4 h-4 text-[#9A8E7D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#161311] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] placeholder:text-[#7E7365] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A8E7D] hover:text-[#F5EFE6]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Categorized Menu Items Grid */}
        {groupedCategories.length === 0 ? (
          <div className="py-16 text-center border border-[#D4A95B]/15 rounded-sm bg-[#12100E]">
            <p className="font-display text-2xl text-[#F5EFE6] mb-2">No dishes matched your search</p>
            <p className="text-sm text-[#9A8E7D] mb-5">
              Try clearing your filter or searching for another item.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-5 py-2.5 text-xs font-medium bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {groupedCategories.map((group) => (
              <motion.div
                key={group.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-6 border-b border-[#D4A95B]/25">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#E2C282] tracking-wide">
                    {group.name}
                  </h3>
                  <span className="text-xs text-[#9A8E7D] tabular-nums">
                    {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className="group flex items-baseline justify-between gap-4 py-4 border-b border-[#D4A95B]/10 hover:border-[#D4A95B]/30 transition-colors"
                    >
                      <div className="min-w-0">
                        <h4 className="font-sans text-[15px] sm:text-base font-medium text-[#F5EFE6] group-hover:text-[#E2C282] transition-colors">
                          {item.name}
                        </h4>
                        <div className="mt-1">
                          <DietaryMark dietary={item.dietary} />
                        </div>
                      </div>

                      <div className="font-sans text-[15px] sm:text-base font-semibold text-[#D4A95B] tabular-nums whitespace-nowrap shrink-0">
                        {item.price}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Menu Footer Disclaimer */}
        <div className="mt-12 pt-6 border-t border-[#D4A95B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9A8E7D]">
          <p>
            Menu prices are listed in Indian Rupees (₹). Menu prices and availability may change.
            Please ask our staff for current day specials and applicable taxes.
          </p>
          <a
            href="#reservations"
            className="text-[#E2C282] hover:text-[#F5EFE6] font-medium whitespace-nowrap transition-colors"
          >
            Reserve a table →
          </a>
        </div>

        <TeluguDivider className="mt-20 sm:mt-24" />
      </div>

      {/* Editable Menu Management Modal */}
      <AnimatePresence>
        {isManagerOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0A09]/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-manager-title"
          >
            <motion.div
              initial={{opacity: 0, scale: 0.97, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.97, y: 12}}
              transition={{duration: 0.2}}
              className="w-full max-w-3xl max-h-[88vh] flex flex-col bg-[#14110F] border border-[#D4A95B]/25 rounded-sm overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#D4A95B]/15">
                <div>
                  <h3
                    id="menu-manager-title"
                    className="font-display text-2xl font-semibold text-[#F5EFE6]"
                  >
                    Manage Digital Menu
                  </h3>
                  <p className="text-xs text-[#9A8E7D]">
                    Updates are saved locally in this browser so management can edit dishes and prices.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsManagerOpen(false)}
                  aria-label="Close menu manager"
                  className="p-2 text-[#C8BBA8] hover:text-[#F5EFE6] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Add / Edit Form */}
              <form
                onSubmit={handleSaveItem}
                className="px-6 py-5 bg-[#191512] border-b border-[#D4A95B]/15 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="lg:col-span-2">
                    <label
                      htmlFor="menu-dish-name"
                      className="block text-[11px] tracking-[0.06em] text-[#9A8E7D] mb-1"
                    >
                      Dish Name
                    </label>
                    <input
                      id="menu-dish-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({...s, name: e.target.value}))}
                      placeholder="e.g. Gunturu Karam Kodi"
                      className="w-full px-3 py-2 text-sm bg-[#0E0C0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="menu-dish-price"
                      className="block text-[11px] tracking-[0.06em] text-[#9A8E7D] mb-1"
                    >
                      Price (₹)
                    </label>
                    <input
                      id="menu-dish-price"
                      type="text"
                      value={formState.price}
                      onChange={(e) => setFormState((s) => ({...s, price: e.target.value}))}
                      placeholder="₹359"
                      className="w-full px-3 py-2 text-sm bg-[#0E0C0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] tabular-nums focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="menu-dish-diet"
                      className="block text-[11px] tracking-[0.06em] text-[#9A8E7D] mb-1"
                    >
                      Type
                    </label>
                    <select
                      id="menu-dish-diet"
                      value={formState.dietary}
                      onChange={(e) =>
                        setFormState((s) => ({...s, dietary: e.target.value as DietaryType}))
                      }
                      className="w-full px-3 py-2 text-sm bg-[#0E0C0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] focus:outline-none"
                    >
                      <option value="veg">Veg</option>
                      <option value="non-veg">Non-Veg</option>
                      <option value="both">Veg / Non-Veg</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="sm:w-72">
                    <label
                      htmlFor="menu-dish-cat"
                      className="block text-[11px] tracking-[0.06em] text-[#9A8E7D] mb-1"
                    >
                      Category
                    </label>
                    <select
                      id="menu-dish-cat"
                      value={formState.category}
                      onChange={(e) =>
                        setFormState((s) => ({...s, category: e.target.value as MenuCategoryId}))
                      }
                      className="w-full px-3 py-2 text-sm bg-[#0E0C0A] border border-[#D4A95B]/20 focus:border-[#D4A95B] rounded-sm text-[#F5EFE6] focus:outline-none"
                    >
                      {MENU_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {formState.id && (
                      <button
                        type="button"
                        onClick={() => {
                          setFormState(EMPTY_FORM);
                          setFormError('');
                        }}
                        className="px-4 py-2 text-xs font-medium text-[#C8BBA8] border border-[#D4A95B]/20 rounded-sm hover:text-[#F5EFE6]"
                      >
                        Cancel Edit
                      </button>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#C45A32] hover:bg-[#D4693F] text-[#F5EFE6] rounded-sm transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{formState.id ? 'Update Dish' : 'Add Dish'}</span>
                    </button>
                  </div>
                </div>

                {formError && <p className="text-xs text-[#E07A5F]">{formError}</p>}
              </form>

              {/* Editable Item List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#D4A95B]/10">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="text-[#F5EFE6] font-medium truncate">{item.name}</p>
                      <p className="text-xs text-[#9A8E7D]">
                        {MENU_CATEGORIES.find((c) => c.id === item.category)?.shortLabel} ·{' '}
                        <span className="tabular-nums text-[#D4A95B]">{item.price}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditClick(item)}
                        aria-label={`Edit ${item.name}`}
                        className="p-2 text-[#C8BBA8] hover:text-[#E2C282] border border-[#D4A95B]/15 rounded-sm transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(item.id)}
                        aria-label={`Delete ${item.name}`}
                        className="p-2 text-[#C8BBA8] hover:text-[#E07A5F] border border-[#D4A95B]/15 rounded-sm transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between gap-4 px-6 py-3.5 border-t border-[#D4A95B]/15 bg-[#12100E]">
                <button
                  type="button"
                  onClick={handleResetMenu}
                  className="inline-flex items-center gap-1.5 text-xs text-[#9A8E7D] hover:text-[#F5EFE6] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Default Menu</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsManagerOpen(false)}
                  className="px-4 py-2 text-xs font-medium bg-[#241E1A] hover:bg-[#322923] text-[#F5EFE6] rounded-sm transition-colors"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
