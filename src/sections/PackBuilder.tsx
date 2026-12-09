import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  Package,
  Plus,
  Minus,
  ShoppingCart,
  Sparkles,
  Truck,
  Check,
  Wand2,
} from 'lucide-react';
import {
  EASE_PREMIUM,
  MOTION_DURATION,
  REVEAL_OFFSET_Y,
  VIEWPORT_ONCE,
} from '@/lib/motion';
import { products, getLocalizedProductName, flavorColors } from '@/data/products';
import { useAppStore } from '@/store';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface PackPreset {
  id: 'explorer' | 'family' | 'protein';
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  badgeEs?: string;
  badgeEn?: string;
  required200: number;
  required500: number;
  defaultSelection: Record<string, number>;
}

const PACK_PRESETS: PackPreset[] = [
  {
    id: 'explorer',
    titleEs: 'Pack Explorador',
    titleEn: 'Explorer Pack',
    subtitleEs: '4 envases de 200g · Ideal para probar sabores',
    subtitleEn: '4 tubs of 200g · Ideal to sample flavors',
    required200: 4,
    required500: 0,
    defaultSelection: {
      'skyr-fresa-200': 1,
      'skyr-mora-200': 1,
      'skyr-mango-200': 1,
      'skyr-maracuya-200': 1,
    },
  },
  {
    id: 'family',
    titleEs: 'Pack Familiar Nórdico',
    titleEn: 'Nordic Family Pack',
    subtitleEs: '2 envases de 500g + 2 de 200g · Envío GRATIS',
    subtitleEn: '2 tubs of 500g + 2 of 200g · FREE Shipping',
    badgeEs: 'Más elegido',
    badgeEn: 'Most popular',
    required200: 2,
    required500: 2,
    defaultSelection: {
      'skyr-fresa-500': 1,
      'skyr-natural-500': 1,
      'skyr-mora-200': 1,
      'skyr-mango-200': 1,
    },
  },
  {
    id: 'protein',
    titleEs: 'Pack Proteína Semanal',
    titleEn: 'Weekly Protein Pack',
    subtitleEs: '3 envases de 500g · Rutina fitness y hogar',
    subtitleEn: '3 tubs of 500g · Fitness & home routine',
    badgeEs: 'Envío Gratis',
    badgeEn: 'Free Shipping',
    required200: 0,
    required500: 3,
    defaultSelection: {
      'skyr-natural-500': 1,
      'skyr-fresa-500': 1,
      'skyr-maracuya-500': 1,
    },
  },
];

export function PackBuilder() {
  const { i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  const { addToCart, applyPromoCode, setCartOpen } = useAppStore();

  const [activePresetId, setActivePresetId] = useState<PackPreset['id']>('family');
  const [selections, setSelections] = useState<Record<string, number>>(
    PACK_PRESETS[1].defaultSelection
  );
  const [justAdded, setJustAdded] = useState(false);

  const activePreset = useMemo(
    () => PACK_PRESETS.find((p) => p.id === activePresetId) || PACK_PRESETS[1],
    [activePresetId]
  );

  const products200 = useMemo(() => products.filter((p) => p.size === '200g'), []);
  const products500 = useMemo(() => products.filter((p) => p.size === '500g'), []);

  const count200 = useMemo(
    () => products200.reduce((sum, p) => sum + (selections[p.id] || 0), 0),
    [products200, selections]
  );
  const count500 = useMemo(
    () => products500.reduce((sum, p) => sum + (selections[p.id] || 0), 0),
    [products500, selections]
  );

  const totalRequired = activePreset.required200 + activePreset.required500;
  const totalSelected = count200 + count500;
  const isComplete =
    count200 === activePreset.required200 && count500 === activePreset.required500;

  const regularTotal = activePreset.required200 * 7000 + activePreset.required500 * 26000;
  const discountedTotal = Math.round(regularTotal * 0.9);
  const unlocksFreeShipping = regularTotal >= 50000;

  const formatCOP = (val: number) =>
    `$${new Intl.NumberFormat('es-CO', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val)}`;

  const handleSelectPreset = (preset: PackPreset) => {
    setActivePresetId(preset.id);
    setSelections({ ...preset.defaultSelection });
    setJustAdded(false);
  };

  const adjustItem = (productId: string, size: '200g' | '500g', delta: number) => {
    const current = selections[productId] || 0;
    const next = current + delta;
    if (next < 0) return;

    if (delta > 0) {
      if (size === '200g' && count200 >= activePreset.required200) return;
      if (size === '500g' && count500 >= activePreset.required500) return;
    }

    setSelections((prev) => {
      const updated = { ...prev, [productId]: next };
      if (next === 0) delete updated[productId];
      return updated;
    });
  };

  const handleAddPackToCart = () => {
    if (!isComplete) {
      toast.error(
        isEn
          ? 'Complete all pack slots before adding to cart.'
          : 'Completa todos los cupos del pack antes de agregarlo al carrito.',
        { duration: 1600 }
      );
      return;
    }

    Object.entries(selections).forEach(([productId, qty]) => {
      const prod = products.find((p) => p.id === productId);
      if (prod && qty > 0) {
        addToCart(prod, qty);
      }
    });

    applyPromoCode('VELMOR10');
    setJustAdded(true);
    toast.dismiss();
    const id = toast.success(
      isEn
        ? `${activePreset.titleEn} added + VELMOR10 (-10% OFF) activated!`
        : `¡${activePreset.titleEs} añadido + VELMOR10 (-10% Dto.) activado!`,
      { duration: 1400 }
    );
    setTimeout(() => toast.dismiss(id), 1450);
    setTimeout(() => {
      setJustAdded(false);
      setCartOpen(true);
    }, 450);
  };

  return (
    <section
      id="pack-builder"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: REVEAL_OFFSET_Y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: MOTION_DURATION.reveal, ease: EASE_PREMIUM }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3E9D8] text-[#8C5A16] text-xs font-extrabold uppercase tracking-[0.12em] border border-[#B47B2B]/30 mb-4">
            <Package className="w-3.5 h-3.5 text-[#B47B2B]" />
            <span>{isEn ? 'Build Your Weekly Box' : 'Arma tu Pack Semanal'}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#192434] font-serif-display leading-tight">
            {isEn ? 'Customize your Velmor Pack' : 'Personaliza tu Pack Velmor'}
          </h2>
          <p className="text-sm sm:text-base text-[#4E5E74] mt-3 leading-relaxed">
            {isEn
              ? 'Mix and match your favorite artisanal flavors in 1 click and automatically activate VELMOR10 (-10% OFF).'
              : 'Combina tus sabores artesanales favoritos en 1 clic y activa automáticamente el 10% de descuento con VELMOR10.'}
          </p>
        </motion.div>

        {/* Preset Selector Tabs */}
        <motion.div
          initial={{ opacity: 0, y: REVEAL_OFFSET_Y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: MOTION_DURATION.reveal, delay: 0.04, ease: EASE_PREMIUM }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          {PACK_PRESETS.map((preset) => {
            const isActive = preset.id === activePresetId;
            const presetRegular = preset.required200 * 7000 + preset.required500 * 26000;
            const presetDiscounted = Math.round(presetRegular * 0.9);
            const badge = isEn ? preset.badgeEn : preset.badgeEs;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`velmor-card-hover relative text-left p-5 rounded-2xl border transition-colors duration-200 ${
                  isActive
                    ? 'bg-white border-[#004B87] ring-2 ring-[#004B87]/15 shadow-md'
                    : 'bg-white/80 border-[#004B87]/12 hover:border-[#B47B2B]/45 shadow-sm'
                }`}
              >
                {badge && (
                  <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EBF4FA] text-[#004B87] border border-[#004B87]/15">
                    {badge}
                  </span>
                )}
                <h3 className="font-bold text-lg text-[#192434] font-serif-display">
                  {isEn ? preset.titleEn : preset.titleEs}
                </h3>
                <p className="text-xs text-[#4E5E74] mt-1">
                  {isEn ? preset.subtitleEn : preset.subtitleEs}
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-lg font-extrabold text-[#004B87] tabular-nums">
                    {formatCOP(presetDiscounted)}
                  </span>
                  <span className="text-xs text-[#4E5E74] line-through tabular-nums">
                    {formatCOP(presetRegular)}
                  </span>
                  <span className="text-[11px] font-bold text-[#2CA64E]">-10%</span>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Interactive Flavor Builder + Summary Panel */}
        <motion.div
          initial={{ opacity: 0, y: REVEAL_OFFSET_Y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: MOTION_DURATION.reveal, delay: 0.08, ease: EASE_PREMIUM }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left: Flavor Pickers */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-[#004B87]/12 p-5 sm:p-7 shadow-sm space-y-6">
            {/* 500g Group (if required by preset) */}
            {activePreset.required500 > 0 && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="font-bold text-sm sm:text-base text-[#192434]">
                    {isEn
                      ? `Choose ${activePreset.required500} Family 500g tub(s)`
                      : `Elige ${activePreset.required500} envase(s) Familiar de 500g`}
                  </h4>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full tabular-nums ${
                      count500 === activePreset.required500
                        ? 'bg-[#2CA64E]/15 text-[#2CA64E]'
                        : 'bg-[#EBF4FA] text-[#004B87]'
                    }`}
                  >
                    {count500} / {activePreset.required500}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {products500.map((prod) => {
                    const qty = selections[prod.id] || 0;
                    const colors = flavorColors[prod.flavor] || flavorColors.fresa;
                    return (
                      <div
                        key={prod.id}
                        className={`flex items-center gap-3 p-3 rounded-2xl border transition-colors ${
                          qty > 0
                            ? 'bg-[#FAF8F5] border-[#B47B2B]/45'
                            : 'bg-white border-[#004B87]/10'
                        }`}
                      >
                        <img
                          src={prod.image}
                          alt={getLocalizedProductName(prod, i18n.language)}
                          loading="lazy"
                          decoding="async"
                          className="w-14 h-14 object-contain rounded-xl bg-white border border-slate-100 p-1 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-bold text-[#192434] truncate">
                            {getLocalizedProductName(prod, i18n.language)}
                          </p>
                          <span
                            className={`inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}
                          >
                            500g · $26.000
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => adjustItem(prod.id, '500g', -1)}
                            disabled={qty === 0}
                            aria-label={isEn ? 'Decrease quantity' : 'Restar'}
                            className="w-7 h-7 rounded-lg border border-[#004B87]/20 flex items-center justify-center text-[#192434] hover:bg-[#EBF4FA] disabled:opacity-35"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-5 text-center text-xs font-extrabold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustItem(prod.id, '500g', 1)}
                            disabled={count500 >= activePreset.required500}
                            aria-label={isEn ? 'Increase quantity' : 'Sumar'}
                            className="w-7 h-7 rounded-lg bg-[#004B87] text-white flex items-center justify-center hover:bg-[#003865] disabled:opacity-35"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 200g Group (if required by preset) */}
            {activePreset.required200 > 0 && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="font-bold text-sm sm:text-base text-[#192434]">
                    {isEn
                      ? `Choose ${activePreset.required200} Personal 200g tub(s)`
                      : `Elige ${activePreset.required200} envase(s) Personal de 200g`}
                  </h4>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full tabular-nums ${
                      count200 === activePreset.required200
                        ? 'bg-[#2CA64E]/15 text-[#2CA64E]'
                        : 'bg-[#EBF4FA] text-[#004B87]'
                    }`}
                  >
                    {count200} / {activePreset.required200}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {products200.map((prod) => {
                    const qty = selections[prod.id] || 0;
                    const colors = flavorColors[prod.flavor] || flavorColors.fresa;
                    return (
                      <div
                        key={prod.id}
                        className={`flex items-center gap-3 p-3 rounded-2xl border transition-colors ${
                          qty > 0
                            ? 'bg-[#FAF8F5] border-[#B47B2B]/45'
                            : 'bg-white border-[#004B87]/10'
                        }`}
                      >
                        <img
                          src={prod.image}
                          alt={getLocalizedProductName(prod, i18n.language)}
                          loading="lazy"
                          decoding="async"
                          className="w-14 h-14 object-contain rounded-xl bg-white border border-slate-100 p-1 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-bold text-[#192434] truncate">
                            {getLocalizedProductName(prod, i18n.language)}
                          </p>
                          <span
                            className={`inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}
                          >
                            200g · $7.000
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => adjustItem(prod.id, '200g', -1)}
                            disabled={qty === 0}
                            aria-label={isEn ? 'Decrease quantity' : 'Restar'}
                            className="w-7 h-7 rounded-lg border border-[#004B87]/20 flex items-center justify-center text-[#192434] hover:bg-[#EBF4FA] disabled:opacity-35"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-5 text-center text-xs font-extrabold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustItem(prod.id, '200g', 1)}
                            disabled={count200 >= activePreset.required200}
                            aria-label={isEn ? 'Increase quantity' : 'Sumar'}
                            className="w-7 h-7 rounded-lg bg-[#004B87] text-white flex items-center justify-center hover:bg-[#003865] disabled:opacity-35"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Pack Summary & CTA */}
          <div className="lg:col-span-4 bg-gradient-to-br from-white via-[#FAF8F5] to-[#EBF4FA]/70 rounded-3xl border border-[#004B87]/15 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-lg text-[#192434] font-serif-display">
                {isEn ? activePreset.titleEn : activePreset.titleEs}
              </h3>
              <button
                type="button"
                onClick={() => setSelections({ ...activePreset.defaultSelection })}
                className="text-xs font-semibold text-[#004B87] hover:underline inline-flex items-center gap-1"
              >
                <Wand2 className="w-3.5 h-3.5" />
                {isEn ? 'Recommended' : 'Recomendado'}
              </button>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-[#4E5E74]">
                  {isEn ? 'Pack progress' : 'Progreso del pack'}
                </span>
                <span className="text-[#004B87] tabular-nums">
                  {totalSelected} / {totalRequired}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#EBF4FA] overflow-hidden">
                <div
                  style={{ width: `${Math.round((totalSelected / totalRequired) * 100)}%` }}
                  className="h-full bg-[#2CA64E] rounded-full transition-[width] duration-300 ease-out"
                />
              </div>
            </div>

            {/* Selected Items Recap */}
            <ul className="space-y-2 text-xs text-[#3D4C60] min-h-[76px]">
              {Object.entries(selections).length === 0 ? (
                <li className="text-[#4E5E74] italic">
                  {isEn
                    ? 'Select flavors on the left to fill your box.'
                    : 'Elige tus sabores a la izquierda para armar tu caja.'}
                </li>
              ) : (
                Object.entries(selections).map(([id, qty]) => {
                  const p = products.find((item) => item.id === id);
                  if (!p || qty <= 0) return null;
                  return (
                    <li key={id} className="flex items-center justify-between gap-2">
                      <span className="truncate font-medium">
                        {qty}× {getLocalizedProductName(p, i18n.language)}
                      </span>
                      <span className="font-bold text-[#192434] tabular-nums shrink-0">
                        {formatCOP(p.price * qty)}
                      </span>
                    </li>
                  );
                })
              )}
            </ul>

            {/* Perks */}
            <div className="space-y-1.5 pt-3 border-t border-[#004B87]/10 text-xs">
              <div className="flex items-center gap-2 text-[#B47B2B] font-bold">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isEn
                    ? 'Includes VELMOR10 (-10% OFF auto-applied)'
                    : 'Incluye VELMOR10 (-10% Dto. automático)'}
                </span>
              </div>
              {unlocksFreeShipping && (
                <div className="flex items-center gap-2 text-[#2CA64E] font-bold">
                  <Truck className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isEn
                      ? 'Unlocks FREE chilled delivery in 24h!'
                      : '¡Desbloquea envío refrigerado GRATIS en 24h!'}
                  </span>
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="pt-3 border-t border-[#004B87]/10 flex items-baseline justify-between">
              <span className="text-sm font-bold text-[#4E5E74]">
                {isEn ? 'Estimated total' : 'Total estimado'}
              </span>
              <div className="text-right">
                <span className="text-xs text-[#4E5E74] line-through mr-2 tabular-nums">
                  {formatCOP(regularTotal)}
                </span>
                <span className="text-2xl font-extrabold text-[#004B87] tabular-nums">
                  {formatCOP(discountedTotal)}
                </span>
              </div>
            </div>

            {/* Artisanal Gold CTA (#B47B2B) */}
            <Button
              type="button"
              disabled={!isComplete}
              onClick={handleAddPackToCart}
              className={`w-full font-bold py-6 rounded-xl shadow-md text-sm sm:text-base transition-colors duration-200 ${
                justAdded
                  ? 'bg-[#2CA64E] hover:bg-[#248f42] text-white'
                  : 'bg-[#B47B2B] hover:bg-[#9A6620] text-white'
              }`}
            >
              {justAdded ? (
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  {isEn ? 'Pack added to cart!' : '¡Pack añadido al carrito!'}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  {isEn ? 'Add Pack to Cart' : 'Agregar Pack al Carrito'}
                </span>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
