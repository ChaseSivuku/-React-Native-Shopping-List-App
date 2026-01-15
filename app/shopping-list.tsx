import React from "react";
import { StatusBar } from "react-native";
import ShoppingListDetail from "../src/components/ShoppingListDetail";

export default function ShoppingListScreen() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ShoppingListDetail />
    </>
  );
}

