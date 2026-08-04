# UI Style Guide

## Vue Components

- Use `<script setup lang="ts">`.
- Vue block order:
  1. `<script setup lang="ts">`
  2. `<template>`
  3. `<style scoped lang="scss">`
- Use typed `defineProps` and `defineEmits`.
- Keep component responsibilities narrow.
- Extract child components when template logic becomes hard to scan.

## Tailwind

- Prefer Tailwind utilities for layout, spacing, typography, color, flex/grid, and responsive states.
- Use SCSS only when Tailwind is not expressive enough or when styling third-party components.
- Avoid duplicating the same long Tailwind class group repeatedly; extract a component when repetition appears.

## SCSS / Stylelint

- All new, copied, migrated, and generated Vue and style code must comply with the repository's current ESLint and Stylelint configuration. Source-project formatting is not an exception.
- Treat `eslint.config.ts` and `stylelint.config.cjs` as the authoritative rules when this document is less specific.
- Run targeted ESLint and Stylelint checks for every changed Vue or style file before considering the change complete.
- Class names must be lowercase and hyphenated.
- Do not use ID selectors.
- Do not compress multiple declarations into a single-line rule.
- Nesting depth must not exceed 3 levels.
- Avoid deep selector coupling to component internals.
- Use scoped styles for component-specific styles.
- Shared global styles should stay in the project’s global style entry.

## Component Naming

- Component files use PascalCase.
- Component names should describe domain meaning, not layout only.
- Prefer clear names like `UserTable.vue`, `OrderForm.vue`, `SearchPanel.vue`.
