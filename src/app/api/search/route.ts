import { NextResponse } from 'next/server';

interface SearchItem {
  id: string;
  name: string;
  category: string;
}

interface ApiResponseItem {
  id?: string;
  name?: string;
  title?: string;
  label?: string;
  category?: string;
  type?: string;
  [key: string]: unknown;
}

const mockData: SearchItem[] = [
  { id: '1', name: 'Apple', category: 'Fruit' },
  { id: '2', name: 'Banana', category: 'Fruit' },
  { id: '3', name: 'Orange', category: 'Fruit' },
  { id: '4', name: 'Grapes', category: 'Fruit' },
  { id: '5', name: 'Strawberry', category: 'Fruit' },
  { id: '6', name: 'Broccoli', category: 'Vegetable' },
  { id: '7', name: 'Carrot', category: 'Vegetable' },
  { id: '8', name: 'Spinach', category: 'Vegetable' },
  { id: '9', name: 'Tomato', category: 'Vegetable' },
  { id: '10', name: 'Cucumber', category: 'Vegetable' },
  { id: '11', name: 'Chicken', category: 'Meat' },
  { id: '12', name: 'Beef', category: 'Meat' },
  { id: '13', name: 'Pork', category: 'Meat' },
  { id: '14', name: 'Salmon', category: 'Fish' },
  { id: '15', name: 'Tuna', category: 'Fish' },
  { id: '16', name: 'Bread', category: 'Bakery' },
  { id: '17', name: 'Bagel', category: 'Bakery' },
  { id: '18', name: 'Croissant', category: 'Bakery' },
  { id: '19', name: 'Milk', category: 'Dairy' },
  { id: '20', name: 'Cheese', category: 'Dairy' },
  { id: '21', name: 'Yogurt', category: 'Dairy' },
  { id: '22', name: 'Butter', category: 'Dairy' },
  { id: '23', name: 'Rice', category: 'Grain' },
  { id: '24', name: 'Pasta', category: 'Grain' },
  { id: '25', name: 'Quinoa', category: 'Grain' },
];

function normalizeApiItem(item: ApiResponseItem, index: number): SearchItem {
  const name = item.name || item.title || item.label || String(item.id || index);
  const category = item.category || item.type || 'Fruits';
  const id = item.id || String(index + 1);
  
  return { id, name, category };
}

async function fetchFromPlaywrightAPI(query: string): Promise<SearchItem[]> {
  try {
    const url = query.trim() 
      ? `https://demo.playwright.dev/api-mocking/api/v1/fruits?q=${encodeURIComponent(query)}`
      : 'https://demo.playwright.dev/api-mocking/api/v1/fruits';
    
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return [];
      }
      throw new Error(`API returned ${response.status}`);
    }

    const data: ApiResponseItem[] | { data?: ApiResponseItem[]; items?: ApiResponseItem[]; results?: ApiResponseItem[] } = await response.json();
    
    let items: ApiResponseItem[] = [];
    
    if (Array.isArray(data)) {
      items = data;
    } else if (data.data && Array.isArray(data.data)) {
      items = data.data;
    } else if (data.items && Array.isArray(data.items)) {
      items = data.items;
    } else if (data.results && Array.isArray(data.results)) {
      items = data.results;
    }

    if (query.trim()) {
      const lowerQuery = query.toLowerCase();
      items = items.filter((item) => {
        const name = (item.name || item.title || item.label || '').toLowerCase();
        return name.includes(lowerQuery);
      });
    }

    return items
      .slice(0, 20)
      .map((item, index) => normalizeApiItem(item, index));
  } catch (error) {
    console.error('Error fetching from Playwright API:', error);
    throw error;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || '';

  if (!query.trim()) {
    return NextResponse.json({ results: [] });
  }

  try {
    const results = await fetchFromPlaywrightAPI(query);
    return NextResponse.json({ results });
  } catch {
    const lowerQuery = query.toLowerCase();
    const filtered = mockData.filter((item) =>
      item.name.toLowerCase().includes(lowerQuery)
    );
    return NextResponse.json({ results: filtered });
  }
}

