import React from 'react';
import { Link, useLocale } from 'dumi';
import '../../../custom.less';

// Original text identity; do not import dumi's default Logo or its PNG.
export default function Logo() {
  const locale = useLocale();
  return <Link className="brick-text-logo" to={'base' in locale ? locale.base : '/'}>Brick Design</Link>;
}
