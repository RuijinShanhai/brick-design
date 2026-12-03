---
category: Components
title: Button
description: Trigger an operation.
group:
  title: General
  order: 1
---

Button represents an operation. Primary, default, dashed, text and link styles can be combined with danger, ghost, disabled and loading states. Documentation/demo source is adapted from Ant Design 6.7.2 under MIT; see LICENSE.upstream.

## Examples

<code src="./demo/basic.tsx">Syntactic sugar</code>
<code src="./demo/color-variant.tsx">Color and variant</code>
<code src="./demo/icon.tsx">Icon</code>
<code src="./demo/icon-placement.tsx">Icon placement</code>
<code src="./demo/size.tsx">Size</code>
<code src="./demo/disabled.tsx">Disabled</code>
<code src="./demo/loading.tsx">Loading</code>
<code src="./demo/multiple.tsx">Multiple buttons</code>
<code src="./demo/ghost.tsx">Ghost</code>
<code src="./demo/danger.tsx">Danger</code>
<code src="./demo/block.tsx">Block</code>
<code src="./demo/linear-gradient.tsx">Gradient</code>
<code src="./demo/wave.tsx">Custom wave</code>
<code src="./demo/chinese-space.tsx">Chinese spacing</code>
<code src="./demo/custom-disabled-bg.tsx">Disabled background</code>
<code src="./demo/style-class.tsx">Semantic classes and styles</code>

## API

## Additional regression examples

<code src="./demo/debug-color-variant.tsx" debug>Color specificity</code>
<code src="./demo/debug-icon.tsx" debug>Custom text icon and sizing</code>
<code src="./demo/debug-block.tsx" debug>Block regression</code>
<code src="./demo/chinese-chars-loading.tsx" debug>Chinese loading</code>
<code src="./demo/legacy-group.tsx" debug>Legacy group</code>
<code src="./demo/component-token.tsx" debug>Component token regressions</code>

## API reference

| Property | Description | Type | Default | Version | Global config |
| --- | --- | --- | --- | --- | --- |
| autoInsertSpace | Insert a space between two Chinese characters | boolean | true | 5.17.0 | 5.17.0 |
| block | Fit parent width | boolean | false | | no |
| classNames | Semantic structure classes, object or callback | Record<SemanticDOM, string> or function | - | 6.0.0 | 6.0.0 |
| color | Button color, including PresetColors | default / primary / danger / PresetColors | primary for solid; see variant | 5.21.0; presets 5.23.0; solid default 6.4.0 | 5.25.0 |
| danger | Danger status; color takes precedence | boolean | false | | no |
| disabled | Disable interactions | boolean | false | | no |
| ghost | Transparent background and inverted colors | boolean | false | | no |
| href | Link destination | string | - | | no |
| htmlType | Native button type | submit / reset / button | button | | no |
| icon | Icon content | ReactNode | - | | no |
| iconPlacement | Icon position | start / end | start | | no |
| ~~iconPosition~~ | Deprecated; use iconPlacement | start / end | start | 5.17.0 | no |
| loading | Loading state, optional delay or icon | boolean or object | false | icon 5.23.0 | no |
| loadingIcon | Global loading icon | ReactNode | LoadingOutlined | 6.3.0 | yes |
| onClick | Click callback | `(event: React.MouseEvent<HTMLElement>) => void` | - | | no |
| shape | Button shape | default / circle / round | default | 5.27.0 | no |
| size | Button size | large / medium / small | medium | | no |
| styles | Semantic CSS, object or callback | Record<SemanticDOM, CSSProperties> or function | - | 6.0.0 | 6.0.0 |
| target | Link target when href is set | string | - | | no |
| type | Syntactic sugar for color and variant | primary / dashed / link / text / default | default | | no |
| variant | Visual variant | outlined / dashed / solid / filled / text / link | - | 5.21.0 | 5.25.0 |

PresetColors: blue, purple, cyan, green, magenta, pink, red, orange, yellow, volcano, geekblue, lime, gold. All native button props are supported.

## Design Token

<ComponentTokenTable component="Button" />

## Semantic DOM

<code src="./demo/_semantic.tsx" simplify="true"></code>

The bridge preserves upstream Button props and native attributes. The table and live token values above restore the adopted API/token coverage. Debug/semantic reference pages remain separately pending; they are not removed from the product contract.

## FAQ

Type is syntactic sugar for color and variant; explicit color/variant take precedence. To disable click waves, use ConfigProvider wave={{ disabled: true }}. Unknown or pending pages remain explicitly outside this adopted slice.
