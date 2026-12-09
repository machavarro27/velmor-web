import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Mail, Heart, LogOut, ShieldCheck } from 'lucide-react';
import { useAppStore } from '@/store';
import { products, getLocalizedProductName } from '@/data/products';
import { isValidEmail, sanitizePlainText } from '@/lib/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

/**
 * Local customer profile modal: saves name, email, and favorite Velmor flavors
 * locally in the browser without asking for or storing sensitive passwords.
 */
export function LoginModal() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  const { isLoginOpen, setLoginOpen, user, setUser, logout, toggleFavorite } = useAppStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const favoriteProducts = user
    ? products.filter((p) => user.favorites.includes(p.id))
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const safeName = sanitizePlainText(formData.name, 60);
    const safeEmail = formData.email.trim().toLowerCase();

    if (!isValidEmail(safeEmail)) {
      toast.error(
        isEn ? 'Please enter a valid email address' : 'Por favor ingresa un correo electrónico válido'
      );
      return;
    }

    if (safeName.length < 2) {
      toast.error(
        isEn ? 'Please enter your name (at least 2 characters)' : 'Por favor ingresa tu nombre (mínimo 2 caracteres)'
      );
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name: safeName,
      email: safeEmail,
      favorites: [],
    };

    setUser(newUser);
    setLoginOpen(false);
    toast.success(
      isEn ? `Welcome to Velmor, ${newUser.name}!` : `¡Bienvenido a Velmor, ${newUser.name}!`
    );

    setFormData({ name: '', email: '' });
  };

  const handleLogout = () => {
    logout();
    setLoginOpen(false);
    toast.success(isEn ? 'Signed out cleanly' : 'Sesión cerrada correctamente');
  };

  return (
    <Dialog open={isLoginOpen} onOpenChange={setLoginOpen}>
      <DialogContent className="w-[94vw] sm:max-w-md bg-white border-[#004B87]/15 rounded-2xl">
        <DialogHeader className="text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#EBF4FA] flex items-center justify-center mb-3 border border-[#004B87]/15">
            <img
              src="/images/mascota.png"
              alt="Velmor"
              className="w-14 h-14 object-contain"
            />
          </div>
          <DialogTitle className="text-2xl font-bold text-[#004B87]">
            {user
              ? isEn
                ? `Hi, ${user.name}`
                : `Hola, ${user.name}`
              : t('login.title')}
          </DialogTitle>
          <DialogDescription className="text-[#4E5E74]">
            {user
              ? user.email
              : isEn
              ? 'Save your favorite Skyr flavors on this device — no password needed.'
              : 'Guarda tus sabores favoritos de Skyr en este dispositivo — sin contraseñas.'}
          </DialogDescription>
        </DialogHeader>

        {user ? (
          <div className="space-y-4 mt-3">
            <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#004B87]/10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#004B87] mb-2.5">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>
                  {isEn
                    ? `Your Favorite Flavors (${favoriteProducts.length})`
                    : `Tus Sabores Favoritos (${favoriteProducts.length})`}
                </span>
              </div>
              {favoriteProducts.length === 0 ? (
                <p className="text-xs text-[#4E5E74]">
                  {isEn
                    ? 'Tap the heart icon on any product in the catalog to bookmark your favorites.'
                    : 'Toca el ícono de corazón en cualquier producto del catálogo para guardar tus favoritos.'}
                </p>
              ) : (
                <ul className="space-y-2 max-h-48 overflow-y-auto">
                  {favoriteProducts.map((product) => (
                    <li
                      key={product.id}
                      className="flex items-center justify-between gap-2 bg-white p-2 rounded-lg border border-[#004B87]/10"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={product.image}
                          alt={getLocalizedProductName(product, i18n.language)}
                          className="w-9 h-9 object-contain rounded-md bg-white shrink-0"
                        />
                        <span className="text-xs font-bold text-[#192434] truncate">
                          {getLocalizedProductName(product, i18n.language)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product.id)}
                        className="text-[11px] font-semibold text-rose-600 hover:underline shrink-0"
                      >
                        {isEn ? 'Remove' : 'Quitar'}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleLogout}
              className="w-full border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-bold py-5 rounded-xl gap-2"
            >
              <LogOut className="w-4 h-4" />
              {isEn ? 'Sign out & clear profile' : 'Cerrar sesión y salir'}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-3">
            <div className="p-3 rounded-xl bg-[#EBF4FA]/75 border border-[#004B87]/15 flex items-start gap-2.5 text-xs text-[#3D4C60]">
              <ShieldCheck className="w-4 h-4 text-[#2CA64E] shrink-0 mt-0.5" />
              <span>
                {isEn
                  ? 'Local browser profile: we never ask for a password. Your name and favorites stay private on your device.'
                  : 'Perfil local seguro: no pedimos contraseña. Tu nombre y favoritos se guardan únicamente en tu navegador.'}
              </span>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="login-name" className="text-xs font-bold text-[#192434]">
                {t('login.name')} *
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4E5E74]" />
                <Input
                  id="login-name"
                  maxLength={60}
                  required
                  placeholder={isEn ? 'e.g. María Fernanda' : 'Ej. María Fernanda'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="pl-10 bg-[#FAF8F5]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="login-email" className="text-xs font-bold text-[#192434]">
                {t('login.email')} *
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4E5E74]" />
                <Input
                  id="login-email"
                  type="email"
                  maxLength={160}
                  required
                  placeholder="correo@ejemplo.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 bg-[#FAF8F5]"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#004B87] hover:bg-[#003865] text-white font-bold py-5 rounded-xl"
            >
              {isEn ? 'Activate Velmor Profile' : 'Activar Perfil Velmor'}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
