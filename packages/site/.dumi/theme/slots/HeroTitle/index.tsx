import React from 'react';
import type { ReactNode } from 'react';
import '../../../custom.less';

// Original heading; no default HeroTitle module, LESS, or bundled font.
export default function HeroTitle({ children }: { children: ReactNode }) {
  return <h1 className="brick-hero-title">{children}</h1>;
}
