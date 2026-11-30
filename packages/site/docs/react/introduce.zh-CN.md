---
order: 0
title: Brick Design React 阶段预览
---

Brick提供Ant Design 6.7.2的显式React桥接，保留复合成员、主题与语言包，固定Brick样式命名空间。文档改编遵循MIT，原版权与许可见LICENSE.upstream及THIRD_PARTY_NOTICES；不代表Ant UED背书。

```jsx
import { DatePicker } from '@shanhaife/brick-ui';
export default () => <DatePicker />;
```

十六个[按钮示例](/components/button-cn)是当前采用范围。完整上游文档、搜索一致性、主题编辑器与浏览器视觉核验仍待完成。此精简介绍不采用远端发音音频、宣传图片及第三方推荐页面，不加载CDN脚本或字体。

## 特性与兼容

- 企业级UI交互与视觉规范、React组件和TypeScript类型。
- 国际化语言包、主题算法和语义样式。
- 现代浏览器与服务端渲染；Electron取决于内置浏览器版本。Ant Design 6不支持IE及React 16/17。

## 安装、模块与类型

当前预览使用固定workspace包，不冒充新公开npm发布。上游安装示例为`npm install antd`，仅文档说明，不在页面执行。推荐构建工具与ES模块按需加载，而非CDN整包脚本。React、ReactDOM及dayjs要求以固定包声明为准。TypeScript定义已内置，不需安装`@types/antd`。

## 社区与贡献

[上游源仓与版本](https://github.com/ant-design/ant-design)提供贡献指南、问题与讨论入口。先阅读贡献规则，问题需有最小可复现示例；使用问题可在GitHub Discussions等社区交流。公司宣传徽标、第三方推荐、远端发音和未审图片明确不采用，不以空页面伪装已迁入。
