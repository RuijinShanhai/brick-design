# brick-design — engineering candidate

Author: engineering-executor / 狸力00000013, task BRICK-BOOTSTRAP-20261127-001 ENG-R1. FE-R1 directory/branch is a requested handoff label, not FE authorship or permission grant.

Empty remote bootstrap: no HEAD/base SHA, no commit, not yet a linked worktree. Local-only candidate pending FE review and independent tests. Package name @shanhaife/brick-ui is provisional. No publish/deploy.

React 19.3.1 + Ant Design 6.7.2; npm exact dependencies and lockfile. Explicit Button/Input/Select/Modal wrappers preserve props and refs (Select uses React 19 ref-as-prop). AntD Modal has no upstream ref: Brick ModalRef explicitly refers to the HTMLDivElement wrapping modalRender content, not an imperative AntD modal API. BrickProvider fixes prefixCls=brick, iconPrefixCls=brickicon. Render components under this provider; static Modal.confirm and other upstream static helpers are deliberately not exported because they bypass context. No export-star, no upstream source copy. Themes/hooks/pro-components remain out of scope.

`npm ci --ignore-scripts`, `npm run typecheck`, `npm run build`, `npm test`. Tests import built package exports, not source. jsdom is not a browser; layout, browser compatibility and visual regression are unverified. A separate packed tar consumer is used for release-input verification; no publication.
