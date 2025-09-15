
export interface Course {
  title: string;
  provider: string;
  category: string;
  url: string;
  issuedDate?: string;
  isPending?: boolean;
  isPaused?: boolean;
  description?: string;
  endDate?: string;
  progress?: number;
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
