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
- Keep a complete Vue element on one line when it remains within 220 characters and its opening tag has no more than 8 attributes.
- Complex bindings, function calls, ternaries, and logical expressions do not require a line break by themselves when both limits are satisfied.
- Use multiple lines when the complete element exceeds 220 characters or its opening tag has more than 8 attributes.
- Put one attribute on each line in a multiline opening tag.

## Tailwind

- Prefer Tailwind utilities for layout, spacing, typography, color, flex/grid, and responsive states.
- Use SCSS only when Tailwind is not expressive enough or when styling third-party components.
- Avoid duplicating the same long Tailwind class group repeatedly; extract a component when repetition appears.

## SCSS / Stylelint

- All new, copied, migrated, and generated Vue and style code must comply with the repository's current ESLint and Stylelint configuration. Source-project formatting is not an exception.
- Treat `eslint.config.js` and `stylelint.config.cjs` as the authoritative rules when this document is less specific.
- Class names must be lowercase and hyphenated.
- Do not use ID selectors.
- Do not compress multiple declarations into a single-line rule.
- Nest selectors only when they represent a direct DOM parent-child dependency.
- Write a direct child selector as `> .child-class` inside the owning parent selector.
- Avoid an unqualified nested descendant selector when the intended relationship is direct.
- Do not mirror the complete template hierarchy in SCSS.
- Keep sibling and reusable selectors flat when they do not depend on a parent.
- Nesting depth must not exceed 3 levels.
- Count the final DOM selector chain rather than template indentation.
- Do not use `&` to conceal deeper DOM nesting.
- Avoid deep selector coupling to component internals.
- Use scoped styles for component-specific styles.
- Shared global styles should stay in the project’s global style entry.

## Component Naming

- Component files use PascalCase.
- Component names should describe domain meaning, not layout only.
- Prefer clear names like `UserTable.vue`, `OrderForm.vue`, `SearchPanel.vue`.
