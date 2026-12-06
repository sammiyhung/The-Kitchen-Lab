import { Eye, EyeOff, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import React, { useState } from 'react';
import { useKitchen } from '../context/KitchenContext';
import { AvailabilityStatus, MenuItem, PriceMode, ShoppingPathId } from '../types/kitchen';

export function CatalogueAdminModal() {
  const {
    categories,
    menuItems,
    contactProfile,
    isAdminOpen,
    setIsAdminOpen,
    toggleCategoryPublished,
    addCategory,
    removeCategory,
    toggleItemPublished,
    upsertMenuItem,
    removeMenuItem,
    updateContactProfile,
    resetCatalogueToDefault,
  } = useKitchen();

  const [tab, setTab] = useState<'categories' | 'items' | 'contact'>('categories');

  const [catName, setCatName] = useState('');
  const [catPath, setCatPath] = useState<ShoppingPathId>('catering');
  const [catDesc, setCatDesc] = useState('');

  const [itemName, setItemName] = useState('');
  const [itemCategoryId, setItemCategoryId] = useState(categories[0]?.id || 'traditional-soups');
  const [itemSubcategory, setItemSubcategory] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [itemPriceMode, setItemPriceMode] = useState<PriceMode>('confirmed');
  const [itemPortion, setItemPortion] = useState('');
  const [itemAvailability, setItemAvailability] = useState<AvailabilityStatus>('Available');
  const [itemLeadTime, setItemLeadTime] = useState('');

  const [contactDraft, setContactDraft] = useState(contactProfile);
  const [savedToast, setSavedToast] = useState('');

  if (!isAdminOpen) return null;

  const notify = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(''), 2500);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    addCategory({
      name: catName.trim(),
      path: catPath,
      description: catDesc.trim() || 'Custom culinary category.',
      published: true,
    });
    setCatName('');
    setCatDesc('');
    notify('Category added and published.');
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim()) return;
    const cat = categories.find((c) => c.id === itemCategoryId);
    const parsedPrice = Number(itemPrice);

    const newItem: MenuItem = {
      id: `custom-${Date.now().toString(36)}`,
      name: itemName.trim(),
      categoryId: itemCategoryId,
      subcategory: itemSubcategory.trim() || cat?.name || 'Custom Offering',
      path: cat?.path || 'everyday',
      description: itemDescription.trim() || 'Prepared fresh to order at The Kitchen Lab.',
      specimenType: 'tray',
      samplePriceNaira: !Number.isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : undefined,
      priceMode: itemPriceMode,
      portionSize: itemPortion.trim() || 'Standard Portion',
      variations: ['Standard Preparation'],
      addOns: [],
      availability: itemAvailability,
      leadTime: itemLeadTime.trim() || undefined,
      published: true,
    };

    upsertMenuItem(newItem);
    setItemName('');
    setItemSubcategory('');
    setItemDescription('');
    setItemPrice('');
    setItemPortion('');
    setItemLeadTime('');
    notify('Menu offering added.');
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    updateContactProfile(contactDraft);
    notify('Business contact details updated.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Kitchen Lab Catalogue and Business Manager"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsAdminOpen(false)}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] bg-[#FAF6EF] border border-[#D8CEBF] flex flex-col overflow-hidden text-[#161412] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5DDD0] bg-white flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C41E1E] font-semibold">
              Administrator Studio
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#161412]">
              Catalogue, Services &amp; Contact Manager
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close Studio Manager"
            onClick={() => setIsAdminOpen(false)}
            className="w-10 h-10 border border-[#D8CEBF] hover:border-[#C41E1E] flex items-center justify-center text-[#161412] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 bg-white border-b border-[#E5DDD0] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            {(
              [
                { id: 'categories', label: 'Categories & Services' },
                { id: 'items', label: 'Menu Offerings' },
                { id: 'contact', label: 'Business Contact & WhatsApp' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  if (t.id === 'contact') setContactDraft(contactProfile);
                  setTab(t.id);
                }}
                className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] border-b-2 transition-colors cursor-pointer ${
                  tab === t.id
                    ? 'border-[#C41E1E] text-[#161412]'
                    : 'border-transparent text-[#686058] hover:text-[#161412]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {savedToast && (
            <span className="text-xs font-semibold text-[#991B1B] bg-[#FEE2E2] border border-[#FCA5A5] px-3 py-1 mb-2">
              {savedToast}
            </span>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {tab === 'categories' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddCategory}
                className="p-5 bg-white border border-[#E5DDD0] space-y-4"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-[#4E4740] font-semibold">
                  Add Expandable Category or Culinary Service
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="e.g. Breakfast Packages, Smoothies..."
                    className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                  />
                  <select
                    value={catPath}
                    onChange={(e) => setCatPath(e.target.value as ShoppingPathId)}
                    className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                  >
                    <option value="everyday">Everyday Meals</option>
                    <option value="snacks">Snacks &amp; Treats</option>
                    <option value="catering">Events &amp; Catering</option>
                  </select>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Category</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Short category description..."
                  className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                />
              </form>

              <div className="divide-y divide-[#EAE2D6] border border-[#E5DDD0]">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="p-4 flex items-center justify-between gap-4 bg-white"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#161412]">
                        {cat.name}{' '}
                        <span className="text-xs font-normal text-[#686058]">
                          ·{' '}
                          {cat.path === 'everyday'
                            ? 'Everyday Meals'
                            : cat.path === 'snacks'
                              ? 'Snacks & Treats'
                              : 'Events & Catering'}
                        </span>
                      </p>
                      <p className="text-xs text-[#5E564E] mt-0.5">{cat.description}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleCategoryPublished(cat.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border cursor-pointer ${
                          cat.published
                            ? 'border-[#D8CEBF] text-[#161412] bg-[#FAF6EF] font-semibold'
                            : 'border-[#E5DDD0] text-[#8A8178] bg-white'
                        }`}
                      >
                        {cat.published ? (
                          <>
                            <Eye className="w-3.5 h-3.5 text-[#C41E1E]" />
                            <span>Published</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Hidden</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${cat.name}`}
                        onClick={() => removeCategory(cat.id)}
                        className="p-2 text-[#8A8178] hover:text-[#C41E1E] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'items' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddItem}
                className="p-5 bg-white border border-[#E5DDD0] space-y-4"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-[#4E4740] font-semibold">
                  Add New Dish, Cake, Tray, or Service Offering
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="Product / Dish name"
                    className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                  />
                  <select
                    value={itemCategoryId}
                    onChange={(e) => setItemCategoryId(e.target.value)}
                    className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={itemSubcategory}
                    onChange={(e) => setItemSubcategory(e.target.value)}
                    placeholder="Subcategory (e.g. Celebration Cakes)"
                    className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                  />
                  <input
                    type="text"
                    value={itemPortion}
                    onChange={(e) => setItemPortion(e.target.value)}
                    placeholder="Portion / Size (e.g. 2 Litre Bowl, Box of 12)"
                    className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                  />
                  <input
                    type="number"
                    min="0"
                    value={itemPrice}
                    onChange={(e) => setItemPrice(e.target.value)}
                    placeholder="Price in Naira (leave blank for Quote)"
                    className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={itemPriceMode}
                      onChange={(e) => setItemPriceMode(e.target.value as PriceMode)}
                      className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                    >
                      <option value="confirmed">Confirmed Price</option>
                      <option value="sample">Sample Estimate</option>
                      <option value="quote">Quote on Enquiry</option>
                    </select>
                    <select
                      value={itemAvailability}
                      onChange={(e) =>
                        setItemAvailability(e.target.value as AvailabilityStatus)
                      }
                      className="bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                    >
                      <option value="Available">Available</option>
                      <option value="Pre-Order">Pre-Order</option>
                      <option value="Seasonal">Seasonal</option>
                      <option value="On Request">On Request</option>
                    </select>
                  </div>
                </div>
                <input
                  type="text"
                  value={itemLeadTime}
                  onChange={(e) => setItemLeadTime(e.target.value)}
                  placeholder="Lead / Preparation time (optional, e.g. 24 hours notice)"
                  className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                />
                <textarea
                  rows={2}
                  value={itemDescription}
                  onChange={(e) => setItemDescription(e.target.value)}
                  placeholder="Appetising description..."
                  className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Offering to Menu</span>
                </button>
              </form>

              <div className="divide-y divide-[#EAE2D6] border border-[#E5DDD0]">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#161412]">{item.name}</p>
                      <p className="text-xs text-[#686058]">
                        {item.subcategory} · {item.portionSize} · {item.availability}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleItemPublished(item.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border cursor-pointer ${
                          item.published
                            ? 'border-[#D8CEBF] text-[#161412] bg-[#FAF6EF] font-semibold'
                            : 'border-[#E5DDD0] text-[#8A8178]'
                        }`}
                      >
                        {item.published ? 'Published' : 'Hidden'}
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${item.name}`}
                        onClick={() => removeMenuItem(item.id)}
                        className="p-2 text-[#8A8178] hover:text-[#C41E1E] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'contact' && (
            <form
              onSubmit={handleSaveContact}
              className="space-y-4 bg-white border border-[#E5DDD0] p-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    Business Phone Number
                  </label>
                  <input
                    type="text"
                    value={contactDraft.phone}
                    onChange={(e) =>
                      setContactDraft((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+234 ..."
                    className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3.5 py-2.5 text-sm text-[#161412]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    type="text"
                    value={contactDraft.whatsappNumber}
                    onChange={(e) =>
                      setContactDraft((p) => ({ ...p, whatsappNumber: e.target.value }))
                    }
                    placeholder="2348000000000"
                    className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3.5 py-2.5 text-sm text-[#161412]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={contactDraft.email}
                    onChange={(e) =>
                      setContactDraft((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="orders@yourdomain.com"
                    className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3.5 py-2.5 text-sm text-[#161412]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    value={contactDraft.openingHours}
                    onChange={(e) =>
                      setContactDraft((p) => ({ ...p, openingHours: e.target.value }))
                    }
                    placeholder="Mon–Sat, 9:00 AM – 8:00 PM"
                    className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3.5 py-2.5 text-sm text-[#161412]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                  Physical Address
                </label>
                <input
                  type="text"
                  value={contactDraft.address}
                  onChange={(e) =>
                    setContactDraft((p) => ({ ...p, address: e.target.value }))
                  }
                  placeholder="Street address, City, State"
                  className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3.5 py-2.5 text-sm text-[#161412]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="url"
                  value={contactDraft.instagram}
                  onChange={(e) =>
                    setContactDraft((p) => ({ ...p, instagram: e.target.value }))
                  }
                  placeholder="Instagram URL"
                  className="bg-[#FAF6EF] border border-[#D8CEBF] px-3.5 py-2.5 text-sm text-[#161412]"
                />
                <input
                  type="url"
                  value={contactDraft.tiktok}
                  onChange={(e) =>
                    setContactDraft((p) => ({ ...p, tiktok: e.target.value }))
                  }
                  placeholder="TikTok URL"
                  className="bg-[#FAF6EF] border border-[#D8CEBF] px-3.5 py-2.5 text-sm text-[#161412]"
                />
                <input
                  type="url"
                  value={contactDraft.facebook}
                  onChange={(e) =>
                    setContactDraft((p) => ({ ...p, facebook: e.target.value }))
                  }
                  placeholder="Facebook URL"
                  className="bg-[#FAF6EF] border border-[#D8CEBF] px-3.5 py-2.5 text-sm text-[#161412]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                >
                  Save Business Details
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetCatalogueToDefault();
                    notify('Reset to initial catalogue.');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#686058] hover:text-[#161412] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
