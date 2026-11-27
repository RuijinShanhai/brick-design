import React, { useState } from 'react';
import { BrickProvider, Button, Input, Select, Modal } from '@shanhaife/brick-ui';
import './style.css';

export function Showcase() {
  const [name,setName]=useState('');
  const [choice,setChoice]=useState<string | undefined>('button');
  const [count,setCount]=useState(0);
  const [open,setOpen]=useState(false);
  return <BrickProvider theme={{token:{colorPrimary:'#6351d8',borderRadius:10}}}>
    <header><a className="brand" href="/" aria-label="Brick Design 首页"><span className="mark">B</span> Brick Design</a><span className="badge">React 19 · Ant Design 6</span></header>
    <main><section className="hero"><p className="eyebrow">SMALL BUILDING BLOCKS</p><h1>从一块 Brick，<br/>构建清晰的界面。</h1><p>四个真实 React 组件的最小交互展示。保留 Ant Design 原生契约，以统一主题与命名空间连接你的界面。</p><a className="jump" href="#components">体验组件 ↓</a></section>
      <section id="components" className="grid" aria-label="组件演示">
        <article><span className="number">01 / ACTION</span><h2>Button</h2><p>原生点击事件与按钮引用，不额外接管交互。</p><div className="demo"><Button type="primary" onClick={()=>setCount(n=>n+1)}>点击体验 · {count}</Button><Button onClick={()=>setCount(0)}>重置</Button></div><output aria-label="点击次数">已点击 {count} 次</output></article>
        <article><span className="number">02 / TEXT</span><h2>Input</h2><p>受控输入，所见即状态。请输入任意演示文本。</p><div className="demo"><Input aria-label="演示文本" placeholder="输入你的想法" allowClear value={name} onChange={e=>setName(e.target.value)}/></div><output aria-label="输入回显">{name || '等待输入…'}</output></article>
        <article><span className="number">03 / CHOICE</span><h2>Select</h2><p>打开浮层、选择或清空。下拉菜单挂载到 body。</p><div className="demo"><Select<string> aria-label="选择组件" style={{width:'100%'}} allowClear placeholder="请选择组件" value={choice} onChange={setChoice} options={[{value:'button',label:'Button'},{value:'input',label:'Input'},{value:'modal',label:'Modal'}]}/></div><output aria-label="选择结果">当前选择：{choice ?? '已清空'}</output></article>
        <article><span className="number">04 / DIALOG</span><h2>Modal</h2><p>保持上游弹窗契约，不注入 Ref 或自定义渲染容器。</p><div className="demo"><Button onClick={()=>setOpen(true)}>打开对话框</Button></div><p className="hint">主题、关闭图标与 Portal 使用同一前缀。</p></article>
      </section><aside><strong>一个主题，一套命名空间。</strong><code>prefixCls="brick" · iconPrefixCls="brickicon"</code><p>本页仅组件交互示例，无后端、账号、支付或伪造业务数据。布局与交互以实际浏览器核验为准。</p></aside>
    </main><footer>Brick Design · Engineering preview <span>Ant Design / React · MIT notices preserved</span></footer>
    <Modal open={open} title="你好，Brick" onCancel={()=>setOpen(false)} onOk={()=>setOpen(false)} okText="知道了" cancelText="关闭"><p>这是一个原生契约的 Modal，使用 brick 样式及 brickicon 图标前缀。</p><p>你可以关闭它并继续体验其他组件。</p></Modal>
  </BrickProvider>;
}
