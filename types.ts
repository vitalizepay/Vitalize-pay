export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  image: string;
  source: string;
  timeAgo: string;
  category?: string;
  url?: string;
}

export interface WeatherInfo {
  city: string;
  temp: string;
  condition: 'Sunny' | 'Rainy' | 'Cloudy';
}

export interface Category {
  id: string;
  label: string;
}