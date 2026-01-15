import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ShoppingItem, ShoppingList, ShoppingListsState } from "./types";

const initialState: ShoppingListsState = {
  lists: [],
  selectedListId: null,
};

const shoppingListSlice = createSlice({
  name: "shoppingListSlice",
  initialState,
  reducers: {
    // Shopping Lists Management
    addShoppingList: (state, action: PayloadAction<{ title: string }>) => {
      const newList: ShoppingList = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        title: action.payload.title,
        items: [],
        createdAt: Date.now(),
      };
      state.lists.push(newList);
    },
    deleteShoppingList: (state, action: PayloadAction<string>) => {
      state.lists = state.lists.filter((list) => list.id !== action.payload);
      if (state.selectedListId === action.payload) {
        state.selectedListId = null;
      }
    },
    updateShoppingListTitle: (state, action: PayloadAction<{ id: string; title: string }>) => {
      const list = state.lists.find((l) => l.id === action.payload.id);
      if (list) {
        list.title = action.payload.title;
      }
    },
    setSelectedListId: (state, action: PayloadAction<string | null>) => {
      state.selectedListId = action.payload;
    },
    // Items Management
    addItem: (state, action: PayloadAction<{ listId: string; item: Omit<ShoppingItem, "id"> }>) => {
      const list = state.lists.find((l) => l.id === action.payload.listId);
      if (list) {
        const newItem: ShoppingItem = {
          ...action.payload.item,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        };
        list.items.push(newItem);
      }
    },
    deleteItem: (state, action: PayloadAction<{ listId: string; itemId: string }>) => {
      const list = state.lists.find((l) => l.id === action.payload.listId);
      if (list) {
        list.items = list.items.filter((item) => item.id !== action.payload.itemId);
      }
    },
    editItem: (state, action: PayloadAction<{ listId: string; item: ShoppingItem }>) => {
      const list = state.lists.find((l) => l.id === action.payload.listId);
      if (list) {
        const index = list.items.findIndex((item) => item.id === action.payload.item.id);
        if (index !== -1) {
          list.items[index] = action.payload.item;
        }
      }
    },
    toggleIsBought: (state, action: PayloadAction<{ listId: string; itemId: string }>) => {
      const list = state.lists.find((l) => l.id === action.payload.listId);
      if (list) {
        const index = list.items.findIndex((item) => item.id === action.payload.itemId);
        if (index !== -1) {
          list.items[index].isBought = !list.items[index].isBought;
        }
      }
    },
  },
});

export const {
  addShoppingList,
  deleteShoppingList,
  updateShoppingListTitle,
  setSelectedListId,
  addItem,
  deleteItem,
  editItem,
  toggleIsBought,
} = shoppingListSlice.actions;
export default shoppingListSlice.reducer;
