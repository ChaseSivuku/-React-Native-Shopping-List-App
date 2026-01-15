export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  isBought: boolean;
}

export interface ShoppingList {
  id: string;
  title: string;
  items: ShoppingItem[];
  createdAt: number;
}

export interface ShoppingListsState {
  lists: ShoppingList[];
  selectedListId: string | null;
}
