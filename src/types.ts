export interface Scene {
  id: number;
  title: string;
  subtitle?: string;
  text: string;
  defaultImage: string;
  customImage?: string;
  prompt: string;
  alternativeImages?: string[];
  alternativeLabels?: string[];
}

export interface FamilyMember {
  id: string;
  role: string;
  name: string;
  desc: string;
  gender: 'male' | 'female';
  relationship: string;
}

export interface Soundtrack {
  id: string;
  title: string;
  url: string;
  author: string;
}
