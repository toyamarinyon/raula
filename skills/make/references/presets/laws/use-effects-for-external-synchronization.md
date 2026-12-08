---
scope: Creating or modifying React code where an Effect is being considered, or studying whether a React Effect is needed.
---

# Use Effects for External Synchronization

React describes Effects as a way to “synchronize your components with some external system.” Consider an Effect when a system outside React must stay in step with a rendered component or its changing state. Each Effect adds a synchronization lifecycle to understand and verify. [React, You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)

## Decide what owns the work

- **Rendering.** If props or state already contain the inputs, derive the value during rendering. For example, compute a filtered list from the current search term and items.
- **User action.** If a specific action causes the work, use its event handler. For example, send a chat message when the user submits the form.
- **External synchronization.** If the rendered component needs to stay in sync with an external system, check whether an existing integration, a callback ref, or a framework API can own the connection. For example, a UI SDK scroll behavior may need to connect to a mounted conversation log and disconnect when the log goes away.

## Ask before adopting an Effect

Before adding an Effect or extending an existing Effect to take on a new synchronization responsibility, explain what external system needs to stay in sync, when synchronization starts, changes, and stops, and why available alternatives do not fit. Propose the smallest Effect that would do the job and ask the user whether to proceed. Wait for their decision before making that change.

When approved, keep each Effect focused on one synchronization process. Declare its reactive dependencies and clean up subscriptions, timers, or connections established during setup. Verify setup and cleanup when dependencies change and when the component unmounts. [React, Lifecycle of Reactive Effects](https://react.dev/learn/lifecycle-of-reactive-effects) · [React, useEffect](https://react.dev/reference/react/useEffect)
