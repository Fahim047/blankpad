# Blank.page Clone -- Project Task Breakdown

## 1. Project Setup (Antigravity IDE)

-   Create Next.js app
-   Install Tailwind
-   Clean boilerplate
-   Add `lib/` utilities folder

## 2. Core Editor Component

-   Implement contentEditable or textarea editor
-   Fullscreen minimal layout
-   Tailwind styling to mimic blank.page
-   Handle onInput and text behavior
-   Avoid hydration issues

## 3. LocalStorage Persistence

-   Build `useLocalStorage` hook
-   Debounce saving
-   Load saved content on mount
-   Add clear/reset feature
-   Optional: version localStorage data

## 4. Minimal UX + UI Chrome

-   Hidden menu triggered by `/` or hover
-   Options: new page, theme toggle, download, word count
-   Keyboard shortcuts support
-   Theme stored in localStorage

## 5. Word Count & Stats (Optional)

-   Word/char/read-time calculation
-   Debounced for performance
-   Show on-demand via panel or shortcut

## 6. Export / Import (Optional)

-   Export as `.txt` or `.md` using Blob
-   Import via file picker or drag/drop
-   Auto-save after importing

## 7. Shareable Links (Optional Advanced)

-   Encrypted-in-URL option
-   Or serverless slug storage
-   Copy share link feature

## 8. Performance Polish

-   Throttle expensive operations
-   Stabilize editor rendering
-   Web worker for heavy tasks (optional)
-   Remove layout shift on load

## 9. Testing

-   Refresh recovery testing
-   Large text performance testing
-   Mobile typing behavior
-   No SSR hydration issues

## 10. Deployment

-   Deploy to Vercel
-   Static export if no backend
-   Meta tags + favicon
