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
  SafeAreaView,
} from "react-native";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addItem, deleteItem, editItem, toggleIsBought } from "../features/shoppingList/shoppingSlice";
import { ShoppingItem } from "../features/shoppingList/types";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../theme/colors";
import { useRouter } from "expo-router";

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
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.modalOverlay}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Edit Item</Text>

          <TextInput
            style={[styles.input, error && styles.inputError]}
            placeholder="Item name"
            placeholderTextColor={theme.colors.gray300}
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError("");
            }}
          />

          <TextInput
            style={[styles.input, error && styles.inputError]}
            placeholder="Quantity"
            placeholderTextColor={theme.colors.gray300}
            value={quantity}
            onChangeText={(text) => {
              setQuantity(text);
              setError("");
            }}
            keyboardType="numeric"
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
            >
              <Text style={[styles.buttonText, { color: theme.colors.gray500 }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}
            >
              <Text style={[styles.buttonText, { color: theme.colors.white }]}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const ShoppingListDetail: React.FC = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { lists, selectedListId } = useAppSelector((state) => state.shoppingList);
  const currentList = lists.find((list) => list.id === selectedListId);

  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [error, setError] = useState("");

  if (!currentList) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No list selected</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleAddItem = () => {
    if (!itemName.trim()) {
      setError("Item name is required");
      return;
    }

    const quantityNum = parseInt(quantity, 10);
    if (isNaN(quantityNum) || quantityNum < 1) {
      setError("Quantity must be a positive number");
      return;
    }

    dispatch(
      addItem({
        listId: currentList.id,
        item: {
          name: itemName.trim(),
          quantity: quantityNum,
          isBought: false,
        },
      })
    );

    setItemName("");
    setQuantity("1");
    setError("");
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
            dispatch(deleteItem({ listId: currentList.id, itemId }));
          },
        },
      ]
    );
  };

  const handleEditItem = (item: ShoppingItem) => {
    setEditingItem(item);
  };

  const handleSaveEdit = (updatedItem: ShoppingItem) => {
    dispatch(editItem({ listId: currentList.id, item: updatedItem }));
    setEditingItem(null);
  };

  const handleToggleBought = (itemId: string) => {
    dispatch(toggleIsBought({ listId: currentList.id, itemId }));
  };

  const renderItem = ({ item }: { item: ShoppingItem }) => (
    <View
      style={[styles.itemContainer, item.isBought && styles.itemBought]}
    >
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => handleToggleBought(item.id)}
      >
        <Ionicons
          name={item.isBought ? "checkbox" : "checkbox-outline"}
          size={24}
          color={item.isBought ? theme.colors.gray400 : theme.colors.gray200}
        />
      </TouchableOpacity>

      <View style={styles.itemInfo}>
        <Text
          style={[styles.itemName, item.isBought && styles.itemNameBought]}
        >
          {item.name}
        </Text>
        <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
      </View>

      <View style={styles.itemActions}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => handleEditItem(item)}
        >
          <Ionicons name="pencil" size={20} color={theme.colors.gray400} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => handleDeleteItem(item.id, item.name)}
        >
          <Ionicons name="trash" size={20} color={theme.colors.gray300} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backIconButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={theme.colors.gray500} />
          </TouchableOpacity>
          <Text style={styles.title} numberOfLines={1}>
            {currentList.title}
          </Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.addItemContainer}>
          <TextInput
            style={[styles.input, error && styles.inputError]}
            placeholder="Enter item name"
            placeholderTextColor={theme.colors.gray300}
            value={itemName}
            onChangeText={(text) => {
              setItemName(text);
              setError("");
            }}
          />

          <TextInput
            style={[styles.input, styles.quantityInput]}
            placeholder="Qty"
            placeholderTextColor={theme.colors.gray300}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
          />

          <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
            <Ionicons name="add" size={20} color={theme.colors.white} />
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <FlatList
          data={currentList.items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={
            currentList.items.length === 0 ? styles.emptyList : styles.listContent
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="cart-outline" size={64} color={theme.colors.gray200} />
              <Text style={styles.emptyText}>Your list is empty</Text>
              <Text style={styles.emptySubtext}>Add items to get started</Text>
            </View>
          }
        />

        <EditItemModal
          visible={editingItem !== null}
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={handleSaveEdit}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray100,
  },
  backIconButton: {
    padding: theme.spacing.xs,
    marginRight: theme.spacing.xs,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.gray500,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
  },
  placeholder: {
    width: 40,
  },
  addItemContainer: {
    flexDirection: "row",
    padding: theme.spacing.md,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray100,
    gap: theme.spacing.sm,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.gray100,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.sm,
    fontSize: 16,
    backgroundColor: theme.colors.white,
    color: theme.colors.gray500,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif",
      default: "System",
    }),
  },
  inputError: {
    borderColor: theme.colors.gray300,
  },
  quantityInput: {
    flex: 0.3,
  },
  addButton: {
    flexDirection: "row",
    backgroundColor: theme.colors.gray500,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xs,
  },
  addButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "600",
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
    fontWeight: "600",
  },
  errorText: {
    color: theme.colors.gray400,
    fontSize: 14,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.xs,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif",
      default: "System",
    }),
  },
  listContent: {
    paddingBottom: theme.spacing.md,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
    marginTop: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.gray100,
  },
  itemBought: {
    opacity: 0.6,
    backgroundColor: theme.colors.gray100,
  },
  checkboxContainer: {
    marginRight: theme.spacing.sm,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.colors.gray500,
    marginBottom: 4,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
    fontWeight: "500",
  },
  itemNameBought: {
    textDecorationLine: "line-through",
    color: theme.colors.gray300,
  },
  itemQuantity: {
    fontSize: 14,
    color: theme.colors.gray300,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif",
      default: "System",
    }),
  },
  itemActions: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  iconButton: {
    padding: theme.spacing.xs,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.xl * 2,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.gray300,
    marginTop: theme.spacing.md,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
    fontWeight: "600",
  },
  emptySubtext: {
    fontSize: 14,
    color: theme.colors.gray200,
    marginTop: theme.spacing.xs,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif",
      default: "System",
    }),
  },
  backButton: {
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.gray500,
    borderRadius: theme.borderRadius.md,
  },
  backButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "600",
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    width: "85%",
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: theme.spacing.md,
    color: theme.colors.gray500,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
    fontWeight: "600",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  button: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    minWidth: 80,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: theme.colors.gray100,
  },
  saveButton: {
    backgroundColor: theme.colors.gray500,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
    fontWeight: "600",
  },
});

export default ShoppingListDetail;

