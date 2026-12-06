import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
  ShoppingBag,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useKitchen } from '../context/KitchenContext';
import { RevealBlock } from './MotionPrimitives';

interface EnquiryAndContactProps {
  preselectedMeal: string;
}

export function EnquiryAndContact({ preselectedMeal }: EnquiryAndContactProps) {
  const {
    menuItems,
    orderBag,
    contactProfile,
    setIsBagOpen,
    setIsAdminOpen,
    buildOrderSummaryText,
  } = useKitchen();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [mealSelection, setMealSelection] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [preferredDate, setPreferredDate] = useState('');
  const [fulfillment, setFulfillment] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [instructions, setInstructions] = useState('');

  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedMeal) {
      setMealSelection(preselectedMeal);
    }
  }, [preselectedMeal]);

  const publishedItems = menuItems.filter((item) => item.published);
  const sanitizedWhatsapp = contactProfile.whatsappNumber.replace(/[^\d]/g, '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Please enter your name so we can address your enquiry.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setFormError('Please provide a valid phone number for order confirmation.');
      return;
    }
    if (orderBag.length === 0 && !mealSelection.trim()) {
      setFormError('Please select a dish or add items to your Order Tray.');
      return;
    }

    const baseSummary = buildOrderSummaryText({
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      preferredDate: preferredDate || undefined,
      fulfillment,
      instructions: instructions.trim() || undefined,
    });

    const fullText =
      orderBag.length === 0 && mealSelection
        ? `${baseSummary}\n\nRequested Dish / Package:\n- ${quantity || '1'}x ${mealSelection}`
        : baseSummary;

    const code = `TKL-${Date.now().toString(36).toUpperCase().slice(-5)}`;
    setSubmittedRef(code);
    setSubmittedSummary(fullText);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const whatsappHref = sanitizedWhatsapp
    ? `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
        submittedSummary ||
          buildOrderSummaryText({
            customerName: name || undefined,
            phone: phone || undefined,
            preferredDate: preferredDate || undefined,
            fulfillment,
            instructions: instructions || undefined,
          })
      )}`
    : null;

  return (
    <section
      id="enquire"
      className="bg-[#F3ECE0] text-[#161412] py-12 sm:py-18 lg:py-28 relative"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* I. ORDERING AND ENQUIRIES FORM */}
          <RevealBlock direction="left" className="lg:col-span-7 space-y-5 sm:space-y-8">
            <div className="space-y-2">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                Orders &amp; Bespoke Enquiries
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.8vw,3.5rem)] font-bold leading-tight text-[#161412]">
                Place an Order or Make an Enquiry
              </h2>
              <p className="text-xs sm:text-base text-[#4E4740] leading-relaxed max-w-xl">
                Combine multiple dishes in your Order Tray or submit a custom request for soups,
                cakes, food boxes, trays, and event catering.
              </p>
            </div>

            {orderBag.length > 0 && (
              <div className="p-3.5 sm:p-5 bg-white border border-[#E5DDD0] flex items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-5 h-5 text-[#C41E1E] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#161412]">
                      <span className="tabular-nums">{orderBag.length}</span>{' '}
                      {orderBag.length === 1 ? 'selection' : 'selections'} in Order Tray
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#686058]">
                      Included automatically in submission.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBagOpen(true)}
                  className="text-xs font-semibold uppercase tracking-[0.1em] text-[#161412] underline underline-offset-4 hover:text-[#C41E1E] cursor-pointer shrink-0"
                >
                  Review
                </button>
              </div>
            )}

            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="p-5 sm:p-8 bg-white border border-[#D8CEBF] shadow-md space-y-5"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#EAE2D6] pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#C41E1E] font-semibold">
                      Enquiry Prepared · Ref {submittedRef}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#161412]">
                      Thank you, {name}. Your Culinary Request is Ready.
                    </h3>
                  </div>
                  <span className="w-9 h-9 bg-[#C41E1E] text-white flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#36312C] bg-[#FAF6EF] border border-[#E5DDD0] p-4 leading-relaxed">
                  {submittedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsAdminOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Configure Business WhatsApp</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#D8CEBF] hover:border-[#161412] text-[#161412] text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copied ? 'Copied Summary' : 'Copy Order Summary'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-4 py-3 text-xs text-[#686058] hover:text-[#161412] underline underline-offset-4 cursor-pointer"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 sm:space-y-5 bg-white border border-[#E5DDD0] p-4 sm:p-8 shadow-sm"
              >
                {formError && (
                  <p
                    role="alert"
                    className="p-3 text-xs sm:text-sm text-[#991B1B] bg-[#FEE2E2] border border-[#FCA5A5]"
                  >
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1">
                    <label
                      htmlFor="enq-name"
                      className="block text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#4E4740] font-semibold"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412] placeholder:text-[#8A8178] focus:outline-none focus:border-[#C41E1E]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="enq-phone"
                      className="block text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#4E4740] font-semibold"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 ..."
                      className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412] placeholder:text-[#8A8178] focus:outline-none focus:border-[#C41E1E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-5">
                  <div className="space-y-1">
                    <label
                      htmlFor="enq-email"
                      className="block text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#4E4740] font-semibold"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412] placeholder:text-[#8A8178] focus:outline-none focus:border-[#C41E1E]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="enq-date"
                      className="block text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#4E4740] font-semibold"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="enq-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412] focus:outline-none focus:border-[#C41E1E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 sm:gap-5">
                  <div className="col-span-2 space-y-1">
                    <label
                      htmlFor="enq-meal"
                      className="block text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#4E4740] font-semibold"
                    >
                      Meal / Package {orderBag.length > 0 ? '(Optional)' : '*'}
                    </label>
                    <select
                      id="enq-meal"
                      value={mealSelection}
                      onChange={(e) => setMealSelection(e.target.value)}
                      className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412] focus:outline-none focus:border-[#C41E1E]"
                    >
                      <option value="">
                        {orderBag.length > 0
                          ? 'Using items from my Order Tray'
                          : 'Select a dish, cake, or tray...'}
                      </option>
                      {publishedItems.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                      <option value="Individual Food Box Order">
                        Individual Food Box Order
                      </option>
                      <option value="Family Food Tray Order">Family Food Tray Order</option>
                      <option value="Corporate Meal Package Enquiry">
                        Corporate Meal Package Enquiry
                      </option>
                      <option value="Event & Wedding Catering Enquiry">
                        Event &amp; Wedding Catering Enquiry
                      </option>
                    </select>
                  </div>

                  <div className="col-span-1 space-y-1">
                    <label
                      htmlFor="enq-qty"
                      className="block text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#4E4740] font-semibold"
                    >
                      Qty
                    </label>
                    <input
                      id="enq-qty"
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm tabular-nums text-[#161412] focus:outline-none focus:border-[#C41E1E]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="block text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#4E4740] font-semibold">
                    Fulfillment Preference
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Delivery', 'Pickup'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFulfillment(option)}
                        className={`py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                          fulfillment === option
                            ? 'bg-[#161412] text-white border-[#161412]'
                            : 'bg-[#FAF6EF] text-[#4E4740] border-[#D8CEBF] hover:border-[#161412]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="enq-notes"
                    className="block text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#4E4740] font-semibold"
                  >
                    Additional Instructions
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={2}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="Spice level, swallow pairing, cake inscription, guest count, or delivery notes..."
                    className="w-full bg-[#FAF6EF] border border-[#D8CEBF] px-3 py-2 text-sm text-[#161412] placeholder:text-[#8A8178] focus:outline-none focus:border-[#C41E1E]"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-sm"
                  >
                    Submit Order / Enquiry
                  </button>

                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 border border-[#161412]/30 hover:border-[#C41E1E] text-xs font-semibold uppercase tracking-[0.12em] text-[#161412] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C41E1E]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </form>
            )}
          </RevealBlock>

          {/* J. CONTACT SECTION — 2-COLUMN COMPACT DIRECTORY ON MOBILE/TABLET */}
          <RevealBlock
            direction="right"
            className="lg:col-span-5 bg-white border border-[#E5DDD0] p-5 sm:p-8 shadow-sm space-y-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EAE2D6] pb-4">
              <div>
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#C41E1E] font-semibold">
                  Studio Directory
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#161412]">
                  Contact &amp; Hours
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAdminOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D8CEBF] hover:border-[#C41E1E] text-xs font-semibold text-[#161412] transition-colors cursor-pointer shrink-0 bg-[#FAF6EF]"
              >
                <Settings className="w-3.5 h-3.5 text-[#C41E1E]" aria-hidden="true" />
                <span>Edit</span>
              </button>
            </div>

            <dl className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-4 lg:gap-y-0 lg:divide-y lg:divide-[#EAE2D6] text-xs sm:text-sm">
              <div className="lg:py-3.5 flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C41E1E] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    Phone
                  </dt>
                  <dd className="mt-0.5 text-[#161412] tabular-nums">
                    {contactProfile.phone || (
                      <span className="text-[#8A8178]">Editable</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="lg:py-3.5 flex items-start gap-2.5">
                <MessageCircle
                  className="w-4 h-4 text-[#C41E1E] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    WhatsApp
                  </dt>
                  <dd className="mt-0.5 text-[#161412] tabular-nums">
                    {contactProfile.whatsappNumber ? (
                      <a
                        href={`https://wa.me/${sanitizedWhatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[#C41E1E]"
                      >
                        {contactProfile.whatsappNumber}
                      </a>
                    ) : (
                      <span className="text-[#8A8178]">Editable</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="lg:py-3.5 flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C41E1E] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    Email
                  </dt>
                  <dd className="mt-0.5 text-[#161412] break-all">
                    {contactProfile.email ? (
                      <a
                        href={`mailto:${contactProfile.email}`}
                        className="underline underline-offset-4 hover:text-[#C41E1E]"
                      >
                        {contactProfile.email}
                      </a>
                    ) : (
                      <span className="text-[#8A8178]">Editable</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="lg:py-3.5 flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C41E1E] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    Opening Hours
                  </dt>
                  <dd className="mt-0.5 text-[#161412]">
                    {contactProfile.openingHours || (
                      <span className="text-[#8A8178]">Editable</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="col-span-2 lg:col-span-1 lg:py-3.5 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C41E1E] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#686058] font-semibold">
                    Physical Address
                  </dt>
                  <dd className="mt-0.5 text-[#161412]">
                    {contactProfile.address || (
                      <span className="text-[#8A8178]">
                        Not configured yet (edit in Studio Manager)
                      </span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#EAE2D6]">
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#686058] font-semibold mb-2">
                Social Channels
              </p>
              <div className="flex flex-wrap gap-3 text-xs">
                {contactProfile.instagram ? (
                  <a
                    href={contactProfile.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 border border-[#D8CEBF] hover:border-[#C41E1E] text-[#161412] font-medium"
                  >
                    Instagram
                  </a>
                ) : (
                  <span className="text-[#8A8178]">Instagram (editable)</span>
                )}
                {contactProfile.tiktok ? (
                  <a
                    href={contactProfile.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 border border-[#D8CEBF] hover:border-[#C41E1E] text-[#161412] font-medium"
                  >
                    TikTok
                  </a>
                ) : (
                  <span className="text-[#8A8178]">TikTok (editable)</span>
                )}
                {contactProfile.facebook ? (
                  <a
                    href={contactProfile.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 border border-[#D8CEBF] hover:border-[#C41E1E] text-[#161412] font-medium"
                  >
                    Facebook
                  </a>
                ) : (
                  <span className="text-[#8A8178]">Facebook (editable)</span>
                )}
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
