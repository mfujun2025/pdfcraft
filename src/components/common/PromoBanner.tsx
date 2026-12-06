import React from 'react';
import { PROMO_400 } from '@/config/promo';

/**
 * 页脚推广位（紧凑版）
 * 配置见 src/config/promo.ts，把 enabled 设为 false 即可下线。
 * SEO：不使用标题标签（h1-h6），外链带 nofollow，避免稀释首页主题相关性。
 */
export const PromoBanner: React.FC = () => {
  if (!PROMO_400.enabled) return null;

  return (
    <div className="border-t border-[hsl(var(--color-border))] py-4">
      <p className="text-xs text-[hsl(var(--color-muted-foreground))] leading-relaxed">
        <span className="mr-1.5 rounded border border-[hsl(var(--color-border))] px-1 py-px text-[10px]">
          {PROMO_400.badge}
        </span>
        <span>{PROMO_400.title}：</span>
        <span>{PROMO_400.description}</span>{' '}
        <a
          href={PROMO_400.ctaHref}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="text-[hsl(var(--color-primary))] hover:underline"
        >
          {PROMO_400.ctaLabel} → {PROMO_400.siteName}
        </a>
      </p>
    </div>
  );
};

export default PromoBanner;
