import React from 'react';
import {Link,useRouteMeta} from 'dumi';
import HeroTitle from '../HeroTitle';
// Original structural renderer: no default Hero LESS or remote background image.
export default function Hero(){const {frontmatter}=useRouteMeta();const hero=frontmatter.hero;if(!hero)return null;return <section className="brick-home"><HeroTitle>{hero.title}</HeroTitle><p>{hero.description}</p><nav>{hero.actions?.map((action:{text:string;link:string})=>/^https?:\/\//.test(action.link)?<a key={action.text} href={action.link} rel="noreferrer">{action.text}</a>:<Link key={action.text} to={action.link}>{action.text}</Link>)}</nav></section>}
