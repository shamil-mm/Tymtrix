---
paths:
  - "frontend/**"
---
# Frontend (Next.js)

## Structure
- frontend/src/app: pages and layouts.
- frontend/src/components: reusable UI components. No business logic.
- frontend/src/lib/api: the only place that calls the backend. It defines its own types for API responses and never imports backend files.
- Business rules live in the backend. The frontend displays data and collects input.

## Components
- Server Components by default. Add "use client" only when a component needs state or browser events.
- Keep "use client" components small and as low in the tree as possible.
- Every page handles three states: loading, error and empty.

## Data fetching
- Fetch data in Server Components so the browser receives ready HTML.
- Start independent requests in parallel. No waterfalls.
- Cache responses with a revalidation time that fits how often the data changes.
- Never fetch the same data twice on one page. Fetch once and pass it down.
- Debounce search and filter inputs.

## Images
- Always use the Next.js Image component, never a plain img tag.
- Always set width and height, or fill with a sized parent, to prevent layout shift.
- Set the sizes attribute so each device downloads the right size.
- Lazy load images below the first screen. Mark only the main above-the-fold image as priority.
- Lists use thumbnails. Full-size images load only on the detail page.
- Every image has meaningful alt text.

## Bundle and quality
- Load heavy components that are not needed immediately with dynamic import.
- Before adding a library, check its size and whether existing code can do the job.
- Format prices for display here only; amounts arrive from the API as integers.
- Use semantic HTML and make every interactive element usable by keyboard.
- Check new pages with Lighthouse and aim for good Core Web Vitals scores.
