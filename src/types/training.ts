
export interface Course {
  title: string;
  provider: string;
  category: string;
  url: string;
}

export interface FutureCertification {
  title: string;
  provider: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  status: string;
}

export interface CategoryColors {
  [key: string]: string;
}

export interface PriorityColors {
  [key: string]: string;
}
