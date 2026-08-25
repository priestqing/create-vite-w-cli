# Development Conventions

## Formatting

- All new, copied, migrated, and generated code must comply with the repository's current ESLint and Stylelint configuration.
- Existing code from another project must be adapted to this repository's rules before it is accepted.
- Use UTF-8.
- Use 4 spaces for indentation.
- Use single quotes.
- Do not use semicolons.
- Use a maximum line width of 220 characters, whether or not Prettier is enabled.
- Prefer `const`; use `let` only when reassignment is required.
- Do not use `var`.
- Avoid unnecessary blank lines and unrelated formatting changes.
- Keep formatting changes limited to files that are part of the requested work.

## TypeScript

- Do not use `any`.
- Use explicit types for props, emits, API responses, stores, and shared state.
- Use `unknown` and narrow it before access when a value is truly unknown.
- Keep type names meaningful and domain-oriented.
- Do not create duplicate interfaces or types with the same meaning.

## Type Ownership

- Domain entity types should live with the related API domain.
- Prefer `src/apis/*.types.ts` for shared domain, request, and response types.
- Example: user-related types should live in `src/apis/user.types.ts`.
- Component-local types are allowed only for UI-only state, display options, or local view models.
- If a component-local type is later needed by an API module, store, composable, or another component, move it to the related `src/apis/*.types.ts` file.
- Before creating a new type, search the related component, API module, store, composable, and `src/apis` for an existing equivalent type.
- After moving a type, update existing files to import the shared type instead of keeping local copies.
- Do not create `src/types` unless the user explicitly requests a cross-domain type directory.

## Naming and Comments

- Vue files use PascalCase: `UserProfile.vue`.
- TS/JS files use camelCase: `userProfile.ts`.
- API type files use camelCase plus `.types`: `user.types.ts`.
- Interface files may use `I` + PascalCase only when a standalone interface file is necessary: `IUserProfile.ts`.
- Interfaces may use `I` + PascalCase: `IUserProfile`.
- Class files may use PascalCase when they export or contain a class.
- Classes, types, and enums use PascalCase.
- Functions and class methods use camelCase.
- Folders use lowercase hyphenated names: `user-profile`.
- CSS/SCSS classes use lowercase hyphenated names: `user-card`.
- Comments should explain intent, constraints, trade-offs, or non-obvious behavior.
- Do not keep commented-out code or comments that no longer match behavior.
- Write handwritten code comments in Chinese.

## Blank Lines and Logical Groups

- Leave exactly one blank line between adjacent methods and logical groups.
- Do not insert mechanical blank lines inside one continuous operation.
- Do not use two or more consecutive blank lines.
- Do not add a blank line immediately after an opening brace or immediately before a closing brace.

## File Size

- Vue files must stay under 1500 lines.
- TS/JS files should stay focused and under 1500 lines.
- When files grow too large, extract components, composables, utilities, or type files.
- When type declarations exceed 50 lines, extract them into a dedicated type file owned by the related domain.
