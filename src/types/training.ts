
export interface Course {
  title: string;
  provider: string;
  category: string;
  url: string;
  issuedDate?: string;
}

export interface CategoryColors {
  [key: string]: string;
}
