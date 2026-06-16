export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  problem: string;
  stack: string[];
  outcome: string;
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
  portrait?: boolean;
  imageMode?: "cover" | "contain";
  images?: string[];
}

export interface StackItem {
  name: string;
  category: "web" | "ml" | "tools";
  iconName: string;
}
