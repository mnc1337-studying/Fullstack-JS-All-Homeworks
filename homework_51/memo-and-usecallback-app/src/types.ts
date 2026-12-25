export interface CardItem {
  id: number;
  title: string;
  likes: number;
}

export type CardMode = "none" | "memo" | "memo-callback";
