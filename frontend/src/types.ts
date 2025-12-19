export type Theme = 'light' | 'dark';

export interface NavItem {
  label: string;
  path?: string;
  children?: NavItem[];
}

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  iconName: string; // Mapping to Lucide icons
  image: string;
}

export interface FeatureData {
  id: string;
  title: string;
  description: string;
  points: string[];
  image: string;
}

export interface PageContent {
  title: string;
  subtitle: string;
  heroImage: string;
  sections: Array<{
    title: string;
    content: string;
    image?: string;
    listItems?: string[];
    reverse?: boolean; // image left or right
    type?: 'standard' | 'timeline' | 'grid' | 'cards';
  }>;
}

export type ContentMap = Record<string, PageContent>;