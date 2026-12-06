import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useKitchen } from '../context/KitchenContext';

export function OrderBagDrawer() {
  const {
    orderBag,
    isBagOpen,
    setIsBagOpen,
    updateBagQty,
    removeFromBag,
    clearBag,
    contactProfile,
    buildOrderSummaryText,
  } = useKitchen();

  if (!isBagOpen) return null;

  const sampleEstimatedSubtotal = orderBag.reduce((sum, entry) => {
    if (entry.priceMode === 'quote' || !entry.unitPriceNaira) return sum;
    return sum + entry.unitPriceNaira * entry.quantity;
  }, 0);

  const hasQuoteItems = orderBag.some(
    (entry) => entry.priceMode === 'quote' || !entry.unitPriceNaira
  );

  const sanitizedWhatsapp = contactProfile.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappUrl = sanitizedWhatsapp
    ? `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
        buildOrderSummaryText()
      )}`
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order Tray"
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={() => setIsBagOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[#FAF6EF] border-l border-[#E5DDD0] h-full flex flex-col justify-between text-[#161412]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5DDD0] bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#C41E1E]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#161412]">
                Your Order Tray
              </h2>
              <p className="text-xs text-[#686058]">
                Combine multiple dishes, cakes, or trays in one enquiry
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close Order Tray"
            onClick={() => setIsBagOpen(false)}
            className="w-9 h-9 border border-[#D8CEBF] hover:border-[#C41E1E] flex items-center justify-center text-[#161412] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Itemized List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {orderBag.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display text-2xl font-bold text-[#161412]">
                Your tray is empty.
              </p>
              <p className="text-sm text-[#5E564E]">
                Explore Everyday Meals, Snacks &amp; Treats, or Events &amp; Catering to add
                selections here.
              </p>
              <a
                href="#menu"
                onClick={() => setIsBagOpen(false)}
                className="inline-block mt-2 px-5 py-2.5 bg-[#C41E1E] text-white text-xs font-semibold uppercase tracking-[0.12em]"
              >
                Browse Menu
              </a>
            </div>
          ) : (
            orderBag.map((entry) => (
              <div
                key={entry.key}
                className="p-4 bg-white border border-[#E5DDD0] space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#C41E1E] font-semibold">
                      {entry.categoryName}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#161412]">
                      {entry.name}
                    </h3>
                    <p className="text-xs text-[#686058] mt-0.5">
                      {entry.selectedVariation || entry.portionSize}
                    </p>
                    {entry.selectedAddOns.length > 0 && (
                      <p className="text-xs text-[#4E4740] mt-1">
                        Add-ons: {entry.selectedAddOns.join(', ')}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${entry.name}`}
                    onClick={() => removeFromBag(entry.key)}
                    className="text-[#8A8178] hover:text-[#C41E1E] transition-colors cursor-pointer p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#EAE2D6]">
                  <div className="inline-flex items-center border border-[#D8CEBF] bg-[#FAF6EF]">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${entry.name}`}
                      onClick={() => updateBagQty(entry.key, -1)}
                      className="w-8 h-8 flex items-center justify-center text-[#161412] hover:text-[#C41E1E] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold tabular-nums text-[#161412]">
                      {entry.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${entry.name}`}
                      onClick={() => updateBagQty(entry.key, 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#161412] hover:text-[#C41E1E] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-xs font-bold tabular-nums text-[#161412]">
                    {entry.priceMode === 'quote' || !entry.unitPriceNaira
                      ? 'Quote on Enquiry'
                      : `₦${(entry.unitPriceNaira * entry.quantity).toLocaleString('en-NG')}${
                          entry.priceMode === 'sample' ? ' (Sample)' : ''
                        }`}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {orderBag.length > 0 && (
          <div className="p-6 border-t border-[#E5DDD0] bg-white space-y-4">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-[#686058]">
                {hasQuoteItems ? 'Estimated Base (Sample)' : 'Sample Estimate'}
              </span>
              <span className="font-bold tabular-nums text-base text-[#161412]">
                {sampleEstimatedSubtotal > 0
                  ? `₦${sampleEstimatedSubtotal.toLocaleString('en-NG')}`
                  : 'Confirmed on Enquiry'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <a
                href="#enquire"
                onClick={() => setIsBagOpen(false)}
                className="w-full py-3 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-center text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Complete Enquiry Form
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 border border-[#161412]/30 hover:border-[#C41E1E] text-[#161412] text-center text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C41E1E]" aria-hidden="true" />
                  <span>Send Tray via WhatsApp</span>
                </a>
              )}

              <button
                type="button"
                onClick={clearBag}
                className="text-xs text-[#686058] hover:text-[#161412] py-1 cursor-pointer"
              >
                Clear Order Tray
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
