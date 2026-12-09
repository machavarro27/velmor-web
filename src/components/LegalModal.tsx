import { useTranslation } from 'react-i18next';
import { ShieldCheck, FileText, Snowflake, MapPin, Mail, Phone } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

export type LegalModalType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  openType: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ openType, onClose }: LegalModalProps) {
  const { i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');

  const isPrivacy = openType === 'privacy';

  return (
    <Dialog open={openType !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[94vw] sm:max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-2xl border border-[#004B87]/15 p-5 sm:p-7">
        <DialogHeader>
          <div className="flex items-center gap-2.5 text-[#004B87] mb-1">
            {isPrivacy ? (
              <ShieldCheck className="w-5 h-5 text-[#2CA64E] shrink-0" />
            ) : (
              <FileText className="w-5 h-5 text-[#B47B2B] shrink-0" />
            )}
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#4E5E74]">
              Velmor · Dosquebradas, Risaralda
            </span>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-[#192434] font-serif-display">
            {isPrivacy
              ? isEn
                ? 'Privacy & Personal Data Protection Policy'
                : 'Política de Privacidad y Tratamiento de Datos'
              : isEn
              ? 'Terms, Conditions & Refrigerated Delivery Policy'
              : 'Términos, Condiciones y Política de Envíos Refrigerados'}
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-[#4E5E74]">
            {isPrivacy
              ? isEn
                ? 'Aligned with Colombian Law 1581 of 2012 (Habeas Data).'
                : 'En cumplimiento de la Ley 1581 de 2012 (Habeas Data en Colombia).'
              : isEn
              ? 'Clear artisanal ordering, cold-chain delivery, and quality guarantee rules.'
              : 'Condiciones claras para pedidos artesanales, cadena de frío y garantía de frescura.'}
          </DialogDescription>
        </DialogHeader>

        {isPrivacy ? (
          <div className="space-y-4 mt-3 text-xs sm:text-sm text-[#3D4C60] leading-relaxed">
            <section className="p-4 rounded-xl bg-[#FAF8F5] border border-[#004B87]/10 space-y-1.5">
              <h4 className="font-bold text-[#004B87]">
                {isEn ? '1. Data We Collect' : '1. Datos que recopilamos'}
              </h4>
              <p>
                {isEn
                  ? 'Velmor only requests the minimum delivery information you choose to enter (name, phone/WhatsApp, delivery address, neighborhood, city, and delivery notes) strictly to prepare and dispatch your artisanal Skyr order.'
                  : 'Velmor únicamente solicita los datos mínimos de entrega que decides ingresar (nombre, teléfono/WhatsApp, dirección, barrio, municipio y notas) con el fin exclusivo de preparar y coordinar tu pedido de Skyr artesanal.'}
              </p>
            </section>

            <section className="p-4 rounded-xl bg-[#FAF8F5] border border-[#004B87]/10 space-y-1.5">
              <h4 className="font-bold text-[#004B87]">
                {isEn ? '2. Local Storage & User Control' : '2. Almacenamiento local y control del usuario'}
              </h4>
              <p>
                {isEn
                  ? 'Your shopping cart, language preference, favorite flavors, and draft delivery details are stored locally in your browser so you do not have to retype them. You can clear your saved delivery data or sign out of your local profile at any time.'
                  : 'Tu carrito, preferencia de idioma, sabores favoritos y borrador de datos de entrega se almacenan únicamente de forma local en tu navegador para agilizar tu compra. Puedes borrar tus datos de entrega guardados o cerrar tu perfil local en cualquier momento.'}
              </p>
            </section>

            <section className="p-4 rounded-xl bg-[#FAF8F5] border border-[#004B87]/10 space-y-1.5">
              <h4 className="font-bold text-[#004B87]">
                {isEn ? '3. No Third-Party Sale & Your Rights' : '3. No comercialización y derechos del titular'}
              </h4>
              <p>
                {isEn
                  ? 'We never sell, rent, or share your personal data with third parties. You may request access, correction, or deletion of any inquiry or WhatsApp order history at any time via pedidos@velmor.co or WhatsApp +57 317 568 7206.'
                  : 'Nunca vendemos, alquilamos ni cedemos tus datos personales a terceros. Puedes solicitar consulta, corrección o supresión de tu información en cualquier momento escribiendo a pedidos@velmor.co o a nuestra línea oficial +57 317 568 7206.'}
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-4 mt-3 text-xs sm:text-sm text-[#3D4C60] leading-relaxed">
            <section className="p-4 rounded-xl bg-[#FAF8F5] border border-[#004B87]/10 space-y-1.5">
              <h4 className="font-bold text-[#004B87] flex items-center gap-1.5">
                <Snowflake className="w-4 h-4 text-[#33A6D8]" />
                {isEn ? '1. Cold-Chain Refrigerated Delivery (24h)' : '1. Entregas refrigeradas en 24 horas'}
              </h4>
              <p>
                {isEn
                  ? 'Orders are handcrafted in small batches in Dosquebradas and delivered chilled (2°C – 4°C) within 24 hours across Dosquebradas, Pereira, and the Coffee Region. Shipping is $5.000 COP and FREE on orders of $50.000 COP or more.'
                  : 'Nuestros lotes se elaboran de forma artesanal en Dosquebradas y se entregan refrigerados (2°C – 4°C) en menos de 24 horas en Dosquebradas, Pereira y el Eje Cafetero. El envío cuesta $5.000 COP y es GRATIS en pedidos desde $50.000 COP.'}
              </p>
            </section>

            <section className="p-4 rounded-xl bg-[#FAF8F5] border border-[#004B87]/10 space-y-1.5">
              <h4 className="font-bold text-[#004B87]">
                {isEn ? '2. Presentations, Pricing & Promotions' : '2. Presentaciones, precios y promociones'}
              </h4>
              <p>
                {isEn
                  ? 'Official catalog presentations are 200g ($7.000 COP) and 500g ($26.000 COP). Promotional codes such as VELMOR10 (10% OFF) are validated upon order confirmation via our official WhatsApp line.'
                  : 'Nuestras presentaciones oficiales son 200g ($7.000 COP) y 500g ($26.000 COP). Los códigos promocionales como VELMOR10 (10% de descuento) se confirman directamente al concretar tu pedido en nuestra línea oficial de WhatsApp.'}
              </p>
            </section>

            <section className="p-4 rounded-xl bg-[#FAF8F5] border border-[#004B87]/10 space-y-1.5">
              <h4 className="font-bold text-[#004B87]">
                {isEn ? '3. Freshness Guarantee & Conservation' : '3. Garantía de frescura y conservación'}
              </h4>
              <p>
                {isEn
                  ? 'Keep your Velmor Skyr refrigerated at 2°C – 4°C and consume within 15 days. If your order arrives with any seal or temperature issue, contact us within 24 hours with a photo for an immediate replacement.'
                  : 'Conserva tu Skyr Velmor refrigerado entre 2°C y 4°C y consúmelo dentro de los 15 días posteriores a su elaboración. Si tu pedido presenta cualquier novedad en el sello o la cadena de frío, contáctanos dentro de las primeras 24 horas para reposición inmediata.'}
              </p>
            </section>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-[#004B87]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4E5E74]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#004B87]" />
            Dosquebradas, Risaralda · Colombia
          </span>
          <div className="flex items-center gap-3">
            <a
              href="mailto:pedidos@velmor.co"
              className="inline-flex items-center gap-1 hover:text-[#004B87] font-semibold"
            >
              <Mail className="w-3.5 h-3.5" />
              pedidos@velmor.co
            </a>
            <a
              href="https://wa.me/573175687206"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#2CA64E] font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              +57 317 568 7206
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
