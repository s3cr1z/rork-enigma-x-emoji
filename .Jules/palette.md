## 2025-03-29 - [Missing Disabled States in Forms]
**Learning:** React Native forms in this app rely on `onPress` validation that fails silently (doing nothing) when fields are empty, confusing users. In addition, interactive icon-only elements often lack accessibility labels for screen readers.
**Action:** Always bind the `disabled` prop to form validity state and append a visual style (like `opacity: 0.5`) so the user visually understands the form needs more input. Add `accessibilityRole` and `accessibilityLabel` to icon-only buttons.
