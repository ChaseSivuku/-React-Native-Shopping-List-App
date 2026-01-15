import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addItem, deleteItem, editItem, toggleIsBought } from "../features/shoppingList/shoppingSlice";
import { ShoppingItem } from "../features/shoppingList/types";
import { Ionicons } from "@expo/vector-icons";

interface EditItemModalProps {
  visible: boolean;
  item: ShoppingItem | null;
  onClose: () => void;
  onSave: (item: ShoppingItem) => void;
}

const EditItemModal: React.FC<EditItemModalProps> = ({ visible, item, onClose, onSave }) => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [error, setError] = useState("");

  React.useEffect(() => {
    if (item) {
      setName(item.name);
      setQuantity(item.quantity.toString());
      setError("");
    }
  }, [item]);

  const handleSave = () => {
    if (!name.trim()) {
      setError("Item name is required");
      return;
    }

    const quantityNum = parseInt(quantity, 10);
    if (isNaN(quantityNum) || quantityNum < 1) {
      setError("Quantity must be a positive number");
      return;
    }

    if (item) {
      onSave({
        ...item,
        name: name.trim(),
        quantity: quantityNum,
      });
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
      accessibilityViewIsModal={true}
      accessibilityLabel="Edit item modal"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.modalOverlay}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle} accessibilityRole="header">
            Edit Item
          </Text>

          <TextInput
            style={[styles.input, error && styles.inputError]}
            placeholder="Item name"
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError("");
            }}
            accessibilityLabel="Item name input"
            accessibilityHint="Enter the name of the shopping item"
          />

          <TextInput
            style={[styles.input, error && styles.inputError]}
            placeholder="Quantity"
            value={quantity}
            onChangeText={(text) => {
              setQuantity(text);
              setError("");
            }}
            keyboardType="numeric"
            accessibilityLabel="Quantity input"
            accessibilityHint="Enter the quantity of the item"
          />

          {error ? (
            <Text style={styles.errorText} accessibilityRole="alert">
              {error}
            </Text>
          ) : null}

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              accessibilityLabel="Cancel editing"
              accessibilityRole="button"
            >
              <Text style={[styles.buttonText, { color: "#212121" }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}
              accessibilityLabel="Save changes"
              accessibilityRole="button"
            >
              <Text style={[styles.buttonText, { color: "#FFFFFF" }]}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const ShoppingList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, title } = useAppSelector((state) => state.shoppingList);
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [error, setError] = useState("");

  const handleAddItem = () => {
    if (!itemName.trim()) {
      setError("Item name is required");
      Alert.alert("Error", "Please enter an item name");
      return;
    }

    const quantityNum = parseInt(quantity, 10);
    if (isNaN(quantityNum) || quantityNum < 1) {
      setError("Quantity must be a positive number");
      Alert.alert("Error", "Please enter a valid quantity");
      return;
    }

    dispatch(
      addItem({
        name: itemName.trim(),
        quantity: quantityNum,
        isBought: false,
      })
    );

    setItemName("");
    setQuantity("1");
    setError("");
    Alert.alert("Success", "Item added to shopping list");
  };

  const handleDeleteItem = (itemId: string, itemName: string) => {
    Alert.alert(
      "Delete Item",
      `Are you sure you want to delete "${itemName}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            dispatch(deleteItem(itemId));
            Alert.alert("Success", "Item deleted from shopping list");
          },
        },
      ]
    );
  };

  const handleEditItem = (item: ShoppingItem) => {
    setEditingItem(item);
  };

  const handleSaveEdit = (updatedItem: ShoppingItem) => {
    dispatch(editItem(updatedItem));
    setEditingItem(null);
    Alert.alert("Success", "Item updated successfully");
  };

  const handleToggleBought = (itemId: string) => {
    dispatch(toggleIsBought(itemId));
  };

  const renderItem = ({ item }: { item: ShoppingItem }) => (
    <View
      style={[styles.itemContainer, item.isBought && styles.itemBought]}
      accessibilityLabel={`${item.name}, quantity ${item.quantity}, ${item.isBought ? "purchased" : "not purchased"}`}
      accessibilityRole="listitem"
    >
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => handleToggleBought(item.id)}
        accessibilityLabel={item.isBought ? "Mark as not purchased" : "Mark as purchased"}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.isBought }}
      >
        <Ionicons
          name={item.isBought ? "checkbox" : "checkbox-outline"}
          size={24}
          color={item.isBought ? "#4CAF50" : "#757575"}
        />
      </TouchableOpacity>

      <View style={styles.itemInfo}>
        <Text
          style={[styles.itemName, item.isBought && styles.itemNameBought]}
          accessibilityLabel={`Item name: ${item.name}`}
        >
          {item.name}
        </Text>
        <Text
          style={styles.itemQuantity}
          accessibilityLabel={`Quantity: ${item.quantity}`}
        >
          Qty: {item.quantity}
        </Text>
      </View>

      <View style={styles.itemActions}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => handleEditItem(item)}
          accessibilityLabel={`Edit ${item.name}`}
          accessibilityRole="button"
        >
          <Ionicons name="pencil" size={20} color="#2196F3" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => handleDeleteItem(item.id, item.name)}
          accessibilityLabel={`Delete ${item.name}`}
          accessibilityRole="button"
        >
          <Ionicons name="trash" size={20} color="#F44336" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          {title || "Shopping List"}
        </Text>
        <Text style={styles.subtitle} accessibilityLabel={`Total items: ${items.length}`}>
          {items.length} {items.length === 1 ? "item" : "items"}
        </Text>
      </View>

      <View style={styles.addItemContainer}>
        <TextInput
          style={[styles.input, error && styles.inputError]}
          placeholder="Enter item name"
          value={itemName}
          onChangeText={(text) => {
            setItemName(text);
            setError("");
          }}
          accessibilityLabel="Item name input"
          accessibilityHint="Enter the name of the item you want to add to your shopping list"
        />

        <TextInput
          style={[styles.input, styles.quantityInput]}
          placeholder="Qty"
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
          accessibilityLabel="Quantity input"
          accessibilityHint="Enter the quantity of the item"
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddItem}
          accessibilityLabel="Add item to shopping list"
          accessibilityRole="button"
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {error ? (
        <Text style={styles.errorText} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={64} color="#BDBDBD" />
            <Text style={styles.emptyText} accessibilityLabel="No items in shopping list">
              Your shopping list is empty
            </Text>
            <Text style={styles.emptySubtext}>
              Add items to get started
            </Text>
          </View>
        }
        contentContainerStyle={items.length === 0 ? styles.emptyList : undefined}
        accessibilityLabel="Shopping list items"
        accessibilityRole="list"
      />

      <EditItemModal
        visible={editingItem !== null}
        item={editingItem}
        onClose={() => setEditingItem(null)}
        onSave={handleSaveEdit}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#2196F3",
    padding: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#E3F2FD",
  },
  addItemContainer: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
  },
  inputError: {
    borderColor: "#F44336",
  },
  quantityInput: {
    flex: 0.3,
  },
  addButton: {
    flexDirection: "row",
    backgroundColor: "#4CAF50",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  errorText: {
    color: "#F44336",
    fontSize: 14,
    paddingHorizontal: 15,
    paddingTop: 5,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemBought: {
    opacity: 0.6,
    backgroundColor: "#F5F5F5",
  },
  checkboxContainer: {
    marginRight: 15,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "500",
    color: "#212121",
    marginBottom: 4,
  },
  itemNameBought: {
    textDecorationLine: "line-through",
    color: "#757575",
  },
  itemQuantity: {
    fontSize: 14,
    color: "#757575",
  },
  itemActions: {
    flexDirection: "row",
    gap: 10,
  },
  iconButton: {
    padding: 8,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyText: {
    fontSize: 18,
    color: "#757575",
    marginTop: 20,
    fontWeight: "500",
  },
  emptySubtext: {
    fontSize: 14,
    color: "#BDBDBD",
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    width: "85%",
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#212121",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 20,
    gap: 10,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 80,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#E0E0E0",
  },
  saveButton: {
    backgroundColor: "#2196F3",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ShoppingList;

