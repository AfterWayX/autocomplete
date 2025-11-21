export interface SearchItem {
  id: string;
  name: string;
  category: string;
}

export interface SearchResponse {
  results: SearchItem[];
}

export interface AutoCompleteProps {
  placeholder?: string;
  onSelect?: (item: SearchItem) => void;
}

