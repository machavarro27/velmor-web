import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  Dumbbell,
  ShieldCheck,
  Clock,
  Sparkles,
  Utensils,
  ShoppingCart,
  CheckCircle2,
} from 'lucide-react';
import {
  EASE_PREMIUM,
  MOTION_DURATION,
  REVEAL_OFFSET_Y,
  VIEWPORT_ONCE,
  getStaggerDelay,
} from '@/lib/motion';
import { products, getLocalizedProductName } from '@/data/products';
import { useAppStore } from '@/store';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface RecipeItem {
  id: string;
  productId: string;
  titleEs: string;
  titleEn: string;
  prepTime: string;
  proteinLabel: string;
  ingredientsEs: string[];
  ingredientsEn: string[];
  tipEs: string;
  tipEn: string;
}

const RECIPES: RecipeItem[] = [
  {
    id: 'nordic-berry-bowl',
    productId: 'skyr-fresa-500',
    titleEs: 'Bowl Nórdico de Fresa & Granola',
    titleEn: 'Nordic Strawberry & Granola Bowl',
    prepTime: '3 min',
    proteinLabel: '18g Proteína',
    ingredientsEs: ['200g de Skyr Fresa Velmor', '3 cdas de granola artesanal', 'Fresas frescas y semillas de chía'],
    ingredientsEn: ['200g Velmor Strawberry Skyr', '3 tbsp artisanal granola', 'Fresh strawberries & chia seeds'],
    tipEs: 'Desayuno saciante con energía limpia para toda la mañana.',
    tipEn: 'Satiating breakfast with clean energy for the entire morning.',
  },
  {
    id: 'mango-post-workout',
    productId: 'skyr-mango-200',
    titleEs: 'Batido Proteico Post-Entreno de Mango',
    titleEn: 'Post-Workout Mango Protein Smoothie',
    prepTime: '2 min',
    proteinLabel: '20g Proteína',
    ingredientsEs: ['1 envase de Skyr Mango 200g', '½ banano congelado + hielo', '1 chorrito de leche o bebida vegetal'],
    ingredientsEn: ['1 tub Velmor Mango Skyr 200g', '½ frozen banana + ice', 'Splash of milk or plant milk'],
    tipEs: 'Recuperación muscular sin proteína en polvo artificial.',
    tipEn: 'Clean muscle recovery with zero artificial protein powder.',
  },
  {
    id: 'herbed-skyr-dip',
    productId: 'skyr-natural-500',
    titleEs: 'Dip Artesanal de Skyr con Hierbas',
    titleEn: 'Artisanal Herbed Skyr Dip',
    prepTime: '4 min',
    proteinLabel: '16g Proteína',
    ingredientsEs: ['200g de Skyr Natural Clásico', 'Aceite de oliva, limón y cebollín', 'Pizca de sal marina y pimienta'],
    ingredientsEn: ['200g Classic Natural Skyr', 'Olive oil, fresh lemon & chives', 'Pinch of sea salt & pepper'],
    tipEs: 'Reemplaza cremas pesadas con 85% menos grasa y textura cremosa.',
    tipEn: 'Replaces heavy dips with 85% less fat and velvety Nordic texture.',
  },
];

export function NutritionRecipes() {
  const { i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  const { addToCart } = useAppStore();

  const comparisonMetrics = [
    {
      labelEs: 'Proteína por porción (200g)',
      labelEn: 'Protein per serving (200g)',
      velmor: '15–16g',
      traditional: '4g',
      velmorPct: 92,
      tradPct: 26,
      icon: Dumbbell,
    },
    {
      labelEs: 'Fermentación artesanal lenta',
      labelEn: 'Slow artisanal fermentation',
      velmor: isEn ? '12 hours' : '12 horas',
      traditional: isEn ? '2–3 hours' : '2–3 horas',
      velmorPct: 95,
      tradPct: 25,
      icon: Clock,
    },
    {
      labelEs: 'Pureza (sin conservantes ni espesantes)',
      labelEn: 'Purity (zero preservatives or thickeners)',
      velmor: '100%',
      traditional: isEn ? 'Additives' : 'Con aditivos',
      velmorPct: 100,
      tradPct: 35,
      icon: ShieldCheck,
    },
  ];

  const handleQuickAddRecipeProduct = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    addToCart(product, 1);
    toast.dismiss();
    const id = toast.success(
      `${getLocalizedProductName(product, i18n.language)} — ${
        isEn ? 'Added to cart!' : '¡Añadido al carrito!'
      }`,
      { duration: 1200 }
    );
    setTimeout(() => toast.dismiss(id), 1250);
  };

  return (
    <section
      id="nutrition-recipes"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#F3EFEA]/65 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: Nutritional Comparison (Velmor Skyr vs Traditional Yogurt) */}
        <motion.div
          initial={{ opacity: 0, y: REVEAL_OFFSET_Y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: MOTION_DURATION.reveal, ease: EASE_PREMIUM }}
          className="bg-white rounded-3xl border border-[#004B87]/12 p-6 sm:p-10 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF4FA] text-[#004B87] text-xs font-extrabold uppercase tracking-wider border border-[#004B87]/15">
                <Sparkles className="w-3.5 h-3.5 text-[#B47B2B]" />
                <span>{isEn ? 'Real Nutrition' : 'Nutrición Real'}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#192434] font-serif-display leading-tight">
                {isEn
                  ? 'Why Velmor Skyr beats ordinary yogurt'
                  : 'Por qué el Skyr Velmor supera al yogur tradicional'}
              </h2>
              <p className="text-sm text-[#4E5E74] leading-relaxed">
                {isEn
                  ? 'We use up to 3.5× more fresh Coffee Region milk per tub to concentrate protein naturally — with zero artificial thickeners or refined sugar.'
                  : 'Usamos hasta 3,5× más leche fresca del Eje Cafetero por envase para concentrar proteína naturalmente, sin espesantes artificiales ni azúcares añadidos.'}
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-[#004B87]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#004B87]" />
                  Velmor Skyr
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  {isEn ? 'Commercial Yogurt' : 'Yogur Comercial'}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {comparisonMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={metric.labelEs}
                    className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#004B87]/10 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#192434]">
                      <span className="inline-flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#004B87] shrink-0" />
                        {isEn ? metric.labelEn : metric.labelEs}
                      </span>
                      <span className="text-[#2CA64E] font-extrabold tabular-nums">
                        {metric.velmor}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2.5 rounded-full bg-[#EBF4FA] overflow-hidden">
                        <div
                          style={{ width: `${metric.velmorPct}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#004B87] to-[#33A6D8]"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 rounded-full bg-slate-200/70 overflow-hidden">
                          <div
                            style={{ width: `${metric.tradPct}%` }}
                            className="h-full rounded-full bg-slate-400/75"
                          />
                        </div>
                        <span className="text-[11px] font-semibold text-[#64748B] shrink-0 tabular-nums">
                          {metric.traditional}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Part 2: 3 Artisanal Quick Recipes */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: REVEAL_OFFSET_Y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: MOTION_DURATION.reveal, ease: EASE_PREMIUM }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#8C5A16] text-xs font-extrabold uppercase tracking-wider border border-[#B47B2B]/30 mb-3">
              <Utensils className="w-3.5 h-3.5 text-[#B47B2B]" />
              <span>{isEn ? 'Ready in 3 Minutes' : 'Listas en 3 Minutos'}</span>
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#192434] font-serif-display">
              {isEn ? 'Ideas to enjoy your Skyr daily' : 'Ideas para disfrutar tu Skyr cada día'}
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RECIPES.map((recipe, idx) => {
              const product = products.find((p) => p.id === recipe.productId);
              if (!product) return null;
              return (
                <motion.article
                  key={recipe.id}
                  initial={{ opacity: 0, y: REVEAL_OFFSET_Y }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: MOTION_DURATION.reveal,
                    delay: getStaggerDelay(idx, 2, 0.05),
                    ease: EASE_PREMIUM,
                  }}
                  className="velmor-card-hover bg-white rounded-3xl border border-[#004B87]/12 hover:border-[#B47B2B]/45 p-5 sm:p-6 shadow-sm flex flex-col"
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#FAF8F5] border border-[#004B87]/10 p-1.5 shrink-0 flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={getLocalizedProductName(product, i18n.language)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#004B87] mb-1">
                        <span className="px-2 py-0.5 rounded-full bg-[#EBF4FA]">
                          {recipe.prepTime}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#2CA64E]/15 text-[#2CA64E]">
                          {recipe.proteinLabel}
                        </span>
                      </div>
                      <h4 className="font-bold text-base text-[#192434] font-serif-display leading-snug">
                        {isEn ? recipe.titleEn : recipe.titleEs}
                      </h4>
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#4E5E74] mb-4 flex-1">
                    {(isEn ? recipe.ingredientsEn : recipe.ingredientsEs).map((ing) => (
                      <li key={ing} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2CA64E] shrink-0 mt-0.5" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs italic text-[#4E5E74] bg-[#FAF8F5] p-3 rounded-xl border border-[#004B87]/10 mb-4">
                    {isEn ? recipe.tipEn : recipe.tipEs}
                  </p>

                  {/* Mandatory Artisanal Gold (#B47B2B) Add to Cart button */}
                  <Button
                    type="button"
                    onClick={() => handleQuickAddRecipeProduct(product.id)}
                    className="w-full bg-[#B47B2B] hover:bg-[#9A6620] text-white font-bold py-5 rounded-xl gap-2 text-xs sm:text-sm"
                  >
                    <ShoppingCart className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {isEn
                        ? `Add ${product.size} Skyr ($${product.price.toLocaleString('es-CO')})`
                        : `Agregar Skyr ${product.size} ($${product.price.toLocaleString('es-CO')})`}
                    </span>
                  </Button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
