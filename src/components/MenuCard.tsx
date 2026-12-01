import { Plus, SlidersHorizontal } from 'lucide-react';
import type { MenuItem } from '../data/menu';
import { formatPrice } from '../data/menu';
import { addItemToCart, openOrderDrawer, openVariantModal } from '../stores/orderStore';
import MenuImage from './MenuImage';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const hasVariants = Boolean(item.variants && item.variants.length > 0);
  const hasAddons = Boolean(item.addons && item.addons.length > 0);
  const needsModal = hasVariants || hasAddons;

  function handleAction() {
    if (needsModal) {
      openVariantModal(item);
    } else {
      addItemToCart(item);
      openOrderDrawer();
    }
  }

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line-soft bg-porcelain transition-colors hover:border-pandan-deep/35">
      <div>
        <div className="relative">
          <MenuImage
            src={item.imageUrl}
            alt={item.imageAlt}
            itemName={item.name}
            categoryLabel={item.categoryLabel}
            aspectClass="aspect-[4/3]"
          />
          <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
            {item.temp && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                  item.temp === 'ice'
                    ? 'bg-pandan-deep text-porcelain'
                    : 'bg-gula-aren text-porcelain'
                }`}
              >
                {item.temp === 'ice' ? 'Ice' : 'Hot'}
              </span>
            )}
            {item.isSignature && (
              <span className="rounded-full bg-porcelain/95 px-2.5 py-0.5 text-[11px] font-bold text-pandan-deep">
                Signature
              </span>
            )}
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-display text-lg font-bold leading-snug text-espresso-ink">
              {item.name}
            </h4>
            <span className="price-num shrink-0 font-display text-lg font-extrabold text-gula-aren">
              {formatPrice(item.price)}
            </span>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-roast-muted">
            {item.description}
          </p>

          {hasVariants && item.variants && (
            <p className="mt-3 text-xs font-medium text-pandan-deep">
              Varian: <span className="text-roast-muted">{item.variants.join(' · ')}</span>
            </p>
          )}

          {hasAddons && item.addons && (
            <p className="mt-3 text-xs font-medium text-pandan-deep">
              Ekstra:{' '}
              <span className="text-roast-muted">
                {item.addons.map((a) => `${a.name} +${formatPrice(a.price)}`).join(' · ')}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line-soft px-4 py-3 sm:px-5">
        <span className="text-xs font-medium text-roast-muted">{item.categoryLabel}</span>
        <button
          type="button"
          onClick={handleAction}
          className="inline-flex items-center gap-1.5 rounded-full bg-pandan-deep px-3.5 py-1.5 text-xs font-semibold text-porcelain transition-colors hover:bg-pandan-mid cursor-pointer"
        >
          {needsModal ? (
            <>
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hasVariants ? 'Pilih Varian' : 'Atur Ekstra'}</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tambah</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
