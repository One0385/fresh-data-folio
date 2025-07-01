
export interface Course {
  title: string;
  provider: string;
  category: string;
  url: string;
  issuedDate?: string;
}

export interface FutureCertification {
  title: string;
  provider: string;
  category: string;
  priority: "High" | "Medium" | "Low";
}

export interface CategoryColors {
  [key: string]: string;
}
