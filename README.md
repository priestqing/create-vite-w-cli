[![npm version](https://img.shields.io/npm/v/create-vite-w-cli.svg)](https://www.npmjs.com/package/create-vite-w-cli)
[![npm downloads (monthly)](https://img.shields.io/npm/dm/create-vite-w-cli.svg)](https://www.npmjs.com/package/create-vite-w-cli)

# create-vite-w-cli

快速创建vite + vue3的项目脚手架, 内部集成axios, pinia, element-plus, tailwind, eslint, sass, typescript

## 使用
```shell
npm create vite-w-cli@latest
```
or

```shell
npm create vite-w-cli@latest --project-name my-project
```

## 本地 ESLint 规则

启用 ESLint 时，脚手架直接生成本地规则清单，不再安装或调用 `@antfu/eslint-config`、`eslint-plugin-antfu`。

- 规则基准：参考项目 `cdc_dfcms_web` 实际安装的 `@antfu/eslint-config 9.4.1`，合并该项目的自定义覆盖项。
- `utils/eslint/eslint.config.js`：展开后的完整配置，包含 47 个配置块、618 个不同规则标识（含关闭项），保留文件范围和覆盖顺序，不调用底层插件的 recommended/strict 等规则预设。
- `utils/eslint/eslint-rules/localRules.js`：从 `eslint-plugin-antfu 3.2.3` 迁入的 11 个具体规则实现，使用 `local/*` 命名空间，保留原有启用或关闭状态。
- 新项目统一生成 `eslint.config.js` 和 `eslint-rules/`；未启用 Tailwind 时，不安装或执行 Tailwind 校验插件。
- 规则采用命令行环境的固定清单，不再根据编辑器环境自动调整规则级别或禁用修复。

以后修改规则，直接维护 `utils/eslint/eslint.config.js` 中对应的 `rules`、`files`、`ignores`，重新构建脚手架后应用于新创建的项目。已有项目不会自动改动。规则实现的来源许可随 `eslint-rules/` 一起生成。

其余底层 ESLint 插件仍用于执行规则，依赖声明沿用项目的 `latest` 策略。本次固定的是本地规则清单、级别和选项；插件自身实现仍可能随升级发生变化。

## Git LFS

交互创建时可以选择是否启用 Git LFS，也可以在快速创建时传入：

```shell
npm create vite-w-cli@latest --project-name my-project --is-lfs
```

启用后，脚手架会为 `data/`、`src/**/data/` 和 `public/data/` 生成 LFS 规则，并让 Husky 的 `pre-push` 继续执行 Git LFS 上传。

生成项目后按以下顺序初始化：

```shell
git init
git lfs install
npm i
```
## FLS支持:
- `data/**`
- `src/**/data/**`
- `public/data/**`
- 这些目录会走lfs, 如果不需要lfs,不要开启或者不要把文件放到目标位置