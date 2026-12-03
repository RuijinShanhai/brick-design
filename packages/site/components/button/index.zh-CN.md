---
category: Components
title: Button
subtitle: 按钮
description: 按钮用于开始一个即时操作。
group:
  title: 通用
  order: 1
---

按钮表示一个操作。主按钮、默认、虚线、文本、链接样式可配合危险、幽灵、禁用、加载状态。示例及说明改编自Ant Design 6.7.2，MIT原文见LICENSE.upstream。

## 代码演示

<code src="./demo/basic.tsx">语法糖</code>
<code src="./demo/color-variant.tsx">颜色与变体</code>
<code src="./demo/icon.tsx">图标</code>
<code src="./demo/icon-placement.tsx">图标位置</code>
<code src="./demo/size.tsx">尺寸</code>
<code src="./demo/disabled.tsx">禁用</code>
<code src="./demo/loading.tsx">加载</code>
<code src="./demo/multiple.tsx">组合</code>
<code src="./demo/ghost.tsx">幽灵</code>
<code src="./demo/danger.tsx">危险</code>
<code src="./demo/block.tsx">整行</code>
<code src="./demo/linear-gradient.tsx">渐变</code>
<code src="./demo/wave.tsx">自定义波纹</code>
<code src="./demo/chinese-space.tsx">中文间距</code>
<code src="./demo/custom-disabled-bg.tsx">禁用背景</code>
<code src="./demo/style-class.tsx">语义类名和样式</code>

## API

## 附加回归示例

<code src="./demo/debug-color-variant.tsx" debug>颜色优先级</code>
<code src="./demo/debug-icon.tsx" debug>自定义文字图标与尺寸</code>
<code src="./demo/debug-block.tsx" debug>Block回归</code>
<code src="./demo/chinese-chars-loading.tsx" debug>中文加载</code>
<code src="./demo/legacy-group.tsx" debug>旧组合接口</code>
<code src="./demo/component-token.tsx" debug>组件Token回归</code>

## API参考

| 属性 | 说明 | 类型 | 默认值 | 版本 | 全局配置 |
| --- | --- | --- | --- | --- | --- |
| autoInsertSpace | 两个中文字符间自动空格 | boolean | true | 5.17.0 | 5.17.0 |
| block | 宽度适应父元素 | boolean | false | | 否 |
| classNames | 语义结构类名，支持对象或函数 | Record<SemanticDOM, string> 或函数 | - | 6.0.0 | 6.0.0 |
| color | 颜色，含预设色 | default / primary / danger / PresetColors | solid时primary | 5.21.0；预设色5.23.0；solid默认6.4.0 | 5.25.0 |
| danger | 危险状态，color优先 | boolean | false | | 否 |
| disabled | 禁用 | boolean | false | | 否 |
| ghost | 背景透明，反转文字与边框 | boolean | false | | 否 |
| href | 链接地址 | string | - | | 否 |
| htmlType | 原生button类型 | submit / reset / button | button | | 否 |
| icon | 图标内容 | ReactNode | - | | 否 |
| iconPlacement | 图标位置 | start / end | start | | 否 |
| ~~iconPosition~~ | 已废弃，改用iconPlacement | start / end | start | 5.17.0 | 否 |
| loading | 加载状态，可配delay和icon | boolean或对象 | false | icon 5.23.0 | 否 |
| loadingIcon | 全局加载图标 | ReactNode | LoadingOutlined | 6.3.0 | 是 |
| onClick | 点击回调 | `(event: React.MouseEvent<HTMLElement>) => void` | - | | 否 |
| shape | 形状 | default / circle / round | default | 5.27.0 | 否 |
| size | 尺寸 | large / medium / small | medium | | 否 |
| styles | 语义结构样式，支持对象或函数 | Record<SemanticDOM, CSSProperties>或函数 | - | 6.0.0 | 6.0.0 |
| target | href时链接目标 | string | - | | 否 |
| type | 颜色与变体语法糖 | primary / dashed / link / text / default | default | | 否 |
| variant | 视觉变体 | outlined / dashed / solid / filled / text / link | - | 5.21.0 | 5.25.0 |

预设颜色：blue、purple、cyan、green、magenta、pink、red、orange、yellow、volcano、geekblue、lime、gold。支持所有原生button属性。

## 主题变量（Design Token）

<ComponentTokenTable component="Button" />

## Semantic DOM

<code src="./demo/_semantic.tsx" simplify="true"></code>

桥接保留上游Button属性及原生button属性，上表与实时Token表已恢复采用范围。debug/semantic参考页仍单列待接收，不宣称从产品合同删除。

## FAQ

type是颜色与变体的语法糖，显式color/variant优先。ConfigProvider的wave={{ disabled: true }}可关闭点击波纹。完整站点及未采用页面仍待迁入。
