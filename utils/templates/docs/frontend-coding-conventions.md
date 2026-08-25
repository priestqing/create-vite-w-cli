# Frontend Coding Conventions

## 1. Scope and Formatting

These conventions apply to Vue, TypeScript, and SCSS source code.

- Use UTF-8.
- Use 4 spaces for indentation.
- Use single quotes in TypeScript and JavaScript.
- Do not terminate TypeScript or JavaScript statements with semicolons.
- Use a maximum line width of 220 characters unless a team deliberately chooses another shared value.
- Keep formatting changes limited to the files and lines involved in the task.
- Prefer `const`; use `let` only for reassignment and never use `var`.

## 2. TypeScript

- Do not use `any`. Use `unknown` and narrow it before access when a value is genuinely unknown.
- Type component props, emits, API requests, API responses, stores, and shared state explicitly.
- Reuse a single domain type instead of declaring structurally identical interfaces in multiple files.
- Keep shared request, response, and entity types next to the related API or domain module.
- Keep a type inside a component only when it represents component-only UI state.
- Move a local type to the owning domain module when it is reused by an API module, store, composable, or another component.
- Extract large type groups into a dedicated type file rather than hiding them inside a component or request module.
- When type declarations exceed 50 lines, move them into a dedicated type file owned by the related domain.

## 3. Naming and Comments

- Use PascalCase for classes, types, enums, and Vue component files.
- Prefix interface names with `I`, for example `IUserProfile`.
- Use camelCase for functions, methods, variables, and TypeScript or JavaScript application files.
- API type files use camelCase plus `.types.ts`, for example `user.types.ts`.
- A file whose primary export is a class may use PascalCase; a standalone interface file may use `I` plus PascalCase.
- Use lowercase hyphenated names for application folders and CSS or SCSS classes.
- Name components, functions, and types by domain meaning rather than visual position or implementation detail.
- Write comments only when they explain intent, constraints, trade-offs, or non-obvious behavior.
- Do not restate the code in comments, keep commented-out code, or leave comments that no longer match behavior.
- Use one consistent natural language for handwritten comments within a codebase.

## 4. Vue Components

- Use `<script setup lang="ts">` for composition-based components.
- Use this block order: `<script setup lang="ts">`, `<template>`, `<style scoped lang="scss">`.
- Use typed `defineProps` and `defineEmits`.
- Keep each component focused on one clear responsibility.
- Extract a child component or composable when ownership remains clear and the original file becomes hard to scan.
- Keep Vue, TypeScript, and JavaScript files at or below 1500 lines; split by clear ownership before a file becomes difficult to review.

### 4.1 Template Line Breaks

Keep a complete Vue element on one line when both of these conditions hold:

- The complete element stays within 220 characters.
- The opening tag has no more than 8 attributes.

Complex bindings, function calls, ternaries, and logical expressions do not require a line break by themselves when the element still satisfies both limits.

```vue
<span class="user-name">{{ user.name }}</span>
<button v-if="canCreate" type="button" @click="handleCreate">Create</button>
<UserList :users="users.filter((user) => user.enabled)" :loading="loading || refreshing" :selected-id="selectedUserId" @select="handleSelect" />
```

Use multiple lines when either of these conditions holds:

- The complete element exceeds 220 characters.
- The opening tag has more than 8 attributes.

Put one attribute on each line in a multiline opening tag.

```vue
<UserList
    :users="users.filter((user) => user.enabled)"
    :loading="loading || refreshing"
    :selected-id="selectedUserId"
    :page="page"
    :page-size="pageSize"
    :total="total"
    :selectable="true"
    empty-text="No users"
    @select="handleSelect"
/>
```

Avoid unnecessary expansion:

```vue
<!-- Avoid: a simple element is expanded without benefit. -->
<span
    class="user-name"
>
    {{ user.name }}
</span>

```

## 5. Blank Lines and Logical Groups

- Leave exactly one blank line between adjacent top-level functions, reactive state groups, computed values, watchers, and lifecycle blocks.
- Closely related constants may stay together; insert one blank line when their purpose changes.
- Inside a function, insert one blank line when moving between input preparation, validation, data access or calculation, state updates, side effects, and return handling.
- Do not insert a blank line between statements that perform one continuous operation.
- Do not use two or more consecutive blank lines.
- Do not add a blank line immediately after an opening brace or immediately before a closing brace.

```ts
const loading = ref(false)
const users = ref<IUser[]>([])

const visibleUsers = computed(() => users.value.filter((user) => user.enabled))

async function loadUsers() {
    const keyword = searchKeyword.value.trim()
    if (!keyword) {
        users.value = []
        return
    }

    loading.value = true
    try {
        const result = await getUserList({ keyword })
        users.value = result.items
    } finally {
        loading.value = false
    }
}
```

Use `finally` for unconditional cleanup so state such as `loading` is restored on both success and failure.

## 6. SCSS

- Prefer utility classes for common layout, spacing, typography, color, and responsive styling when the codebase already includes a utility CSS framework.
- Do not introduce a utility CSS framework solely to satisfy this convention.
- Use lowercase hyphenated class names.
- Avoid ID selectors for component styling.
- Keep component-specific styles scoped and place genuinely shared styles in an explicit global style entry.
- Nest selectors only when nesting expresses a direct DOM parent-child relationship and the child style depends on that context.
- Write a direct child selector as `> .child-class` inside the owning parent selector.
- Avoid an unqualified nested descendant selector when the intended relationship is direct.
- Do not wrap the complete DOM tree in SCSS merely to mirror template structure.
- Keep reusable classes, sibling classes, and selectors that do not depend on a parent flat.
- Do not exceed 3 levels of DOM selector nesting.
- Count the final parent-child selector chain, not SCSS brace count or template indentation.
- `&` may express a state, pseudo-class, or pseudo-element, but must not be used to hide deeper DOM nesting.

```scss
.user-card {
    padding: 16px;

    > .user-card__title {
        font-weight: 600;
    }

    &:hover {
        border-color: #409eff;
    }
}

.user-card__actions {
    display: flex;
}
```

Avoid copying the full DOM hierarchy into SCSS:

```scss
.page {
    .panel {
        .list {
            .list-item {
                .list-item__text {
                    color: #333;
                }
            }
        }
    }
}
```

## 7. Error Handling

Use `try/catch` only when the catching layer can do at least one of the following:

- Recover through a retry, trusted cache, or valid fallback.
- Convert a lower-level failure into an error meaningful to the caller.
- Add actionable context while preserving the original error as the cause.
- Compensate for a partial operation or clean up resources created only on the failure path.

Use `finally` for cleanup that must run on both success and failure. If the function cannot recover, convert, add context, compensate, or clean up, let the error propagate without a catch block.

If a shared request wrapper such as `request.ts` already intercepts and normalizes the failure, and the caller has no feature-specific recovery or conversion to perform, call the request directly without adding `try/catch`.

```ts
async function loadUser() {
    return getUser()
}
```

A local catch remains appropriate when the caller provides a valid fallback:

```ts
async function loadUser() {
    try {
        return await getUser()
    } catch (error: unknown) {
        if (!isNetworkError(error)) {
            throw error
        }

        return readCachedUser()
    }
}

async function submitForm() {
    try {
        return await saveForm()
    } catch (error: unknown) {
        throw new FormSubmitError('Failed to submit form', { cause: error })
    }
}
```

Avoid meaningless catches:

```ts
try {
    return await getUserList()
} catch (error: unknown) {
    console.log(error)
    return []
}

try {
    await saveForm()
} catch (error: unknown) {
    throw error
}
```

The first catch disguises a failure as real empty data. The second adds no recovery, context, conversion, or cleanup.

## 8. API Modules

- Group API modules by business domain.
- Keep request functions small, typed, and limited to request construction and response handling.
- Keep UI behavior out of API modules.
- Reuse one shared request client for base URL handling, credentials, transport errors, and response normalization.
- Keep business-specific error interpretation close to the feature that understands it, while following the error-handling rules above.

## 9. Tooling Guidance

No specific formatter, linter, or configuration package is required. When tooling is available, align it with these principles:

- Set `printWidth` or `max-len` to 220.
- Keep Vue elements with no more than 8 attributes on one line when the complete line stays within 220 characters; use one attribute per line after either limit is exceeded.
- Use a blank-line rule such as `padding-line-between-statements` for basic top-level separation, with review for logical grouping.
- Use `max-nesting-depth: 3` for SCSS and review whether each nested selector represents a real DOM dependency.
- Enable rules equivalent to `no-empty` and `no-useless-catch`.
- Treat catch variables as `unknown` and narrow them before use.

## 10. Review Checklist

- Are Vue elements kept on one line when they have no more than 8 attributes and stay within 220 characters?
- Are adjacent methods and logical groups separated by exactly one blank line?
- Is asynchronous state restored on both success and failure paths?
- Does SCSS nesting represent real DOM relationships without wrapping the full tree or exceeding 3 levels?
- Does every catch recover, convert, add context, compensate, or clean up?
- Is `try/catch` omitted when the shared request wrapper already handles the failure and no local recovery is required?
- Are API contracts and shared types defined once and reused?
- Do names express domain meaning, and do comments explain non-obvious intent rather than restating code?
