import { defineConfig } from 'dumi';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
export default defineConfig({
  title: 'Brick Design', outputPath: '../../dist/site', hash: true,
  resolve: { docDirs: [{type:'doc',dir:'docs'}], atomDirs: [{type:'component',dir:'components'}] },
  locales: [{ id: 'en-US', name: 'English', suffix: '' }, { id: 'zh-CN', name: '中文', suffix: '-cn' }],
  themeConfig: { name: 'Brick Design', logo: false, nav: {
    'en-US': [{title:'Design',link:'/docs/react/introduce'},{title:'Components',link:'/components/overview'},{title:'Coverage',link:'/docs/coverage'}],
    'zh-CN': [{title:'设计',link:'/docs/react/introduce-cn'},{title:'组件',link:'/components/overview-cn'},{title:'覆盖进度',link:'/docs/coverage-cn'}]
  } },
  mfsu: false,
  extraBabelPlugins: [],
  chainWebpack(memo) {
    memo.resolve.alias.set(`${resolve(process.cwd(), '../../node_modules/dumi/dist/client/theme-api/openCodeSandbox.js')}$`, resolve(process.cwd(), '.dumi/local-only-sandbox.ts'));
    memo.plugin('brick-module-evidence').use(class {
      apply(compiler: any) {
        compiler.hooks.done.tap('BrickModuleEvidence', (stats: any) => {
          const directory = resolve(process.cwd(), '../../artifacts');
          mkdirSync(directory, { recursive: true });
          writeFileSync(resolve(directory, 'webpack-modules.json'), JSON.stringify(stats.toJson({all:false,modules:true,nestedModules:true,chunks:true,chunkModules:true,assets:true,errors:true}), null, 2));
        });
      }
    });
  },
});
