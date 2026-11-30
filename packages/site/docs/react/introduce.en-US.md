---
order: 0
title: Brick Design React preview
---

Brick exposes explicit React bridges to Ant Design 6.7.2, with fixed Brick CSS namespaces, native compound members, themes and locales. Ant Design documentation adaptations are MIT licensed; see LICENSE.upstream and THIRD_PARTY_NOTICES. This project is not endorsed by Ant UED.

```jsx
import { DatePicker } from '@shanhaife/brick-ui';
export default () => <DatePicker />;
```

The sixteen [Button examples](/components/button) form the adopted public slice. Full upstream documentation, search parity, theme editor and browser visual verification remain pending. Remote pronunciation audio, promotional images and third-party recommendation pages are not adopted in this compact introduction. No CDN scripts or fonts are loaded by this page.

## Features

- Enterprise UI interaction and visual conventions.
- React components implemented with TypeScript and upstream types.
- Internationalization, theme algorithms and semantic styling.
- Modern browsers and server-side rendering; Electron support depends on its browser engine. Internet Explorer and React 16/17 are not supported by Ant Design 6.

## Installation and modules

The current preview consumes a fixed workspace package, not a new public npm release. The upstream library can be installed with `npm install antd`; this is documentation, not an executed download. Prefer a build tool and ES modules for tree shaking rather than CDN whole-library scripts. React, ReactDOM and dayjs requirements follow the fixed package declarations. TypeScript definitions are included; do not install `@types/antd`.

## Community and contribution

Upstream source and releases: [Ant Design](https://github.com/ant-design/ant-design). Read its contribution guide before filing issues or proposing changes. Questions belong in upstream GitHub Discussions or relevant community support channels; report reproducible bugs with a minimal example. Third-party recommendations, promotional company badges, remote audio and unreviewed image assets are deliberately excluded, not missing functional site routes.
