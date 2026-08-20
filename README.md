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