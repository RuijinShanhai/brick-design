import React from 'react';
import {SearchOutlined} from '@ant-design/icons';
import {Button,ConfigProvider,Flex} from '@shanhaife/brick-ui';
import type {ThemeConfig} from '@shanhaife/brick-ui';
// Same adopted token-regression groups as upstream, factored into a typed matrix.
const groups:{name:string;token:NonNullable<NonNullable<ThemeConfig['components']>['Button']>}[]=[
 {name:'Font and spacing',token:{fontWeight:'900',contentFontSizeSM:20,contentFontSize:30,contentFontSizeLG:40,paddingInlineSM:20,paddingInline:30,paddingInlineLG:40}},
 {name:'Danger',token:{dangerColor:'green',dangerShadow:'yellow'}},
 {name:'Disabled dashed',token:{dashedBgDisabled:'red'}},
 {name:'Default states',token:{defaultColor:'red',defaultBg:'blue',defaultBorderColor:'green',defaultShadow:'yellow',defaultBgDisabled:'pink',defaultHoverColor:'brown',defaultHoverBg:'orange',defaultHoverBorderColor:'purple',defaultActiveColor:'fuchsia',defaultActiveBg:'aqua',defaultActiveBorderColor:'lime'}},
 {name:'Ghost',token:{ghostBg:'red',defaultGhostColor:'yellow',defaultGhostBorderColor:'green'}},
 {name:'Icon gap',token:{iconGap:40}},
 {name:'Link hover',token:{linkHoverBg:'red'}},
 {name:'Icon sizes',token:{onlyIconSizeSM:20,onlyIconSize:30,onlyIconSizeLG:40}},
 {name:'Primary',token:{primaryColor:'red',primaryShadow:'yellow'}},
 {name:'Solid',token:{solidTextColor:'red'}},
 {name:'Text states',token:{textTextColor:'red',textHoverBg:'yellow',textTextHoverColor:'blue',textTextActiveColor:'green'}},
 {name:'Global algorithm',token:{algorithm:true,colorPrimary:'#1976d2',controlHeight:36,primaryShadow:'0 3px 1px -2px rgba(0,0,0,0.2), 0 2px 2px 0 rgba(0,0,0,0.14), 0 1px 5px 0 rgba(0,0,0,0.12)',fontWeight:500,defaultBorderColor:'rgba(25, 118, 210, 0.5)',colorText:'#1976d2',defaultColor:'#1976d2',borderRadius:4,colorTextDisabled:'rgba(0, 0, 0, 0.26)',colorBgContainerDisabled:'rgba(0, 0, 0, 0.12)',contentFontSizeSM:12}},
 {name:'Disabled border',token:{colorBorderDisabled:'red'}},
 {name:'Legacy disabled border',token:{borderColorDisabled:'blue'}}
];
export default function Demo(){return <Flex gap="small" vertical>{groups.map(group=><ConfigProvider key={group.name} theme={{components:{Button:group.token}}}><h4>{group.name}</h4><Flex wrap gap="small"><Button size="small">Small</Button><Button>Default</Button><Button size="large">Large</Button><Button danger type="primary">Danger</Button><Button danger type="dashed">Dashed danger</Button><Button danger type="text">Text danger</Button><Button danger type="link">Link danger</Button><Button ghost>Ghost</Button><Button type="primary" ghost>Primary ghost</Button><Button type="dashed" disabled>Dashed disabled</Button><Button disabled>Disabled</Button><Button type="text">Text</Button><Button variant="text" color="primary">Primary text</Button><Button variant="text" color="danger">Danger text</Button><Button type="link" href="https://ant.design">Link</Button><Button type="link" href="https://ant.design" disabled>Link(disabled)</Button><Button size="small" icon={<SearchOutlined/>}/><Button icon={<SearchOutlined/>}>Icon gap</Button><Button size="large" icon={<SearchOutlined/>}/><Button variant="solid" color="default">Solid</Button></Flex></ConfigProvider>)}<ConfigProvider theme={{token:{colorPrimary:'#FF0000'}}}><Flex gap="small"><Button type="text">Text</Button><Button type="link">Link</Button><Button color="primary" variant="text">Primary Text</Button><Button color="primary" variant="link">Primary Link</Button></Flex></ConfigProvider></Flex>}
