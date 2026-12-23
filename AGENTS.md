# Agent Rules & Guidelines

## 1. UI & Animations
- **Preserve User UI Design**: When requested to add, modify, or enhance animations or visual effects, **never alter the existing UI structure**, layout, or styling, and **never add, remove, or modify components** (such as icons, badges, avatars, text, chips, or containers) unless explicitly instructed by the user.
- **Strict Scope Boundaries**: Intervene only in animation and motion logic strictly within the requested scope.

## 2. Design Tokens & Styling
- **Inspect Design Tokens First**: Always read the current file and existing context to understand and adopt the project's established design tokens (`MaterialTheme.shapes`, `colorScheme`, typography, existing paddings, and dimensions).
- **No Arbitrary Style Overrides**: Never arbitrarily override existing styles or replace design tokens with hardcoded values (such as arbitrary `RoundedCornerShape`, raw dp/sp, or custom alpha/colors).

## 3. History & State Restoration
- **Rely on Chat History**: Avoid using `git` history/commands to investigate or restore state. Always reference the active conversation history, chat logs, and direct file contents to trace context and changes.

## 4. Code Comments
- **No Unnecessary Comments**: **Never add comments** (KDoc, JSDoc, inline comments, or file headers) to the code unless a specific line/block is a non-obvious **workaround** that strictly requires technical explanation.

## 5. Modules
- **Base is read-only**: Never edit or copy source from `../android-product-base`. Adapt through theme parameters, `pb_*` strings, Hilt bindings and lambdas.
- **Features stay separate**: A Keytone `feature` module never depends on another one; `:app` connects them. `feature:welcome` may use the base's `feature:onboarding`.
