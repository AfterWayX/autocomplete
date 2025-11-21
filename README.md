# Auto-Complete Component Assignment

A production-ready auto-complete component built with Next.js, React, and TypeScript. This component demonstrates async data fetching, text highlighting, keyboard navigation, and proper TypeScript typing.

## Features

- **Real API Integration**: Fetches data from Playwright demo API (https://demo.playwright.dev/api-mocking) - BONUS feature implemented
- **Async Data Filtering**: Uses Next.js API routes to fetch filtered results asynchronously
- **Text Highlighting**: Highlights matching portions of search results
- **Keyboard Navigation**: Full keyboard support (Arrow keys, Enter, Escape)
- **TypeScript**: Fully typed with proper interfaces and types
- **Accessibility**: ARIA attributes and semantic HTML for screen readers
- **Error Handling**: Graceful error handling with fallback to mock data if API fails
- **Debouncing**: Optimized with 300ms debounce to reduce API calls
- **Dark Mode Support**: Automatically adapts to system color scheme

## Project Structure

```
nextjs-assignment/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── search/
│   │   │       └── route.ts          # API route for search endpoint
│   │   ├── globals.css               # Global styles including component styles
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Main page with AutoComplete component
│   ├── components/
│   │   └── AutoComplete.tsx          # Main auto-complete component
│   └── types/
│       └── index.ts                  # TypeScript type definitions
├── package.json
└── README.md
```

## Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

## Installation

1. Navigate to the project directory:
```bash
cd nextjs-assignment
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

## Running the Project

### Development Mode

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Production Build

Build the application for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

## How It Works

### Component Architecture

The `AutoComplete` component is a fully functional React component that:

1. **Manages State**: Uses React hooks (`useState`, `useRef`, `useEffect`, `useCallback`) to manage component state
2. **Debounces Input**: Waits 300ms after user stops typing before making API calls
3. **Fetches Data**: Makes async calls to `/api/search` endpoint
4. **Highlights Matches**: Uses DOM manipulation to highlight matching text portions
5. **Handles Keyboard Events**: Supports arrow keys, Enter, and Escape for navigation

### API Route

The API route (`/api/search`) fetches real data from an external API:
- Accepts a query parameter `q`
- Makes real API calls to Playwright demo API (https://demo.playwright.dev/api-mocking)
- Fetches and filters items matching the search query
- Falls back to mock data if the external API fails (production-ready error handling)
- Returns empty array if no query is provided
- Uses Next.js caching with 5-minute revalidation for better performance
- Handles various response formats (arrays, objects with data/items/results properties)

### TypeScript Types

All components and functions are properly typed:
- `SearchItem`: Interface for search result items
- `SearchResponse`: Interface for API response
- `AutoCompleteProps`: Props interface for the component

## Usage Example

```tsx
import AutoComplete from '@/components/AutoComplete';
import type { SearchItem } from '@/types';

function MyPage() {
  const handleSelect = (item: SearchItem) => {
    console.log('Selected:', item);
  };

  return (
    <AutoComplete 
      placeholder="Search..."
      onSelect={handleSelect}
    />
  );
}
```

## Keyboard Shortcuts

- **Arrow Down**: Navigate to next item
- **Arrow Up**: Navigate to previous item
- **Enter**: Select the highlighted item
- **Escape**: Close the dropdown

## Technical Decisions

1. **No External Libraries**: Pure React and DOM APIs only, as per requirements
2. **Functional Components**: All components use functional syntax with hooks
3. **Async Filtering**: API route simulates async data fetching
4. **Debouncing**: Reduces unnecessary API calls during typing
5. **Accessibility**: ARIA attributes and semantic HTML for better screen reader support
6. **Error Handling**: Try-catch blocks and user-friendly error messages

## Customization

### Changing Mock Data

Edit `src/app/api/search/route.ts` to modify the mock data array.

### Styling

Component styles are in `src/app/globals.css`. Look for classes starting with `.autocomplete-`.

### API Endpoint

The component fetches from `/api/search?q=<query>`. You can modify the endpoint in `AutoComplete.tsx` or create a new API route.

## Testing

To test the component:

1. Start the development server
2. Type in the input field
3. Observe the filtered results appearing
4. Use keyboard navigation to move through results
5. Click or press Enter to select an item
6. Notice the highlighted matching text

## Notes

- The component uses a 300ms debounce to optimize performance
- **Real API Integration**: Fetches live data from Playwright demo API (https://demo.playwright.dev/api-mocking)
- The API route includes fallback to mock data if the external API is unavailable
- The component handles empty states and error states gracefully
- All text matching is case-insensitive
- API responses are cached for 5 minutes to reduce external API calls
- The API route normalizes different response formats for consistent data structure

## License

This project was created as a test assignment.
