export type HobbyCategory = '운동형' | '지능형' | '예술형';

export type Hobby = {
  id: string;
  name: string;
  category: HobbyCategory;
  summary: string;
  description: string;
  difficulty: '입문' | '보통' | '도전';
  cost: string;
  supplies: string[];
  image: string;
  duration: string;
};

export const HOBBY_CATEGORIES: HobbyCategory[] = ['운동형', '지능형', '예술형'];