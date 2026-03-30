# React Hooks Practice: Lifecycle and Effects Management

This repository contains a collection of tasks designed to master React hooks: `useState`, `useEffect`, `useRef`, and `useCallback`. The focus is on lifecycle management, side effects, and performance optimization.

## Implementation Details

### 1. Clicker with Performance Optimization
A counter component demonstrating state synchronization and memoization.
* **Hooks used:** `useState`, `useEffect`, `useCallback`.
* **Logic:** * `useCallback` is used for event handlers (`increment`, `changeShowTimeOut`) to maintain referential equality and prevent unnecessary re-renders of child components like `MyButton`.
    * `useEffect` synchronizes the `document.title` with the current `counter` value whenever it changes.
    * Conditional rendering is used to toggle the `CountDownTimer` component.

### 2. Timer Component (CountDownTimer)
Handling time-based side effects and component unmounting.
* **Implementation:** Using `setInterval` inside `useEffect`.
* **Cleanup:** Includes a cleanup function (`clearInterval`) to prevent memory leaks and unexpected behavior after the component unmounts.

### 3. User Search (Async Data Fetching)
Fetching user data from the JSONPlaceholder API by ID.
* **Tech Stack:** `async/await`, `fetch`, loading states.
* **Race Condition Handling:** Implemented an `isIgnore` flag pattern within `useEffect`. This ensures that if multiple requests are sent, only the result from the latest one updates the state, effectively ignoring stale responses.

### 4. Outside Click Detector (ClickContainer)
Detecting user interactions outside a specific DOM element.
* **Implementation:** Using `useRef` for direct DOM access and `window.addEventListener`.
* **Logic:** The `.contains()` method compares `event.target` with the element reference. If the click target is outside the reference boundaries, the state is updated.
* **Cleanup:** Automatic removal of the `click` event listener from the `window` object upon unmounting to ensure application stability.


## Usage

1. Install dependencies:
   ```bash
   npm install