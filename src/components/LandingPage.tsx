import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
  SafeAreaView,
  Platform,
} from "react-native";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addShoppingList, deleteShoppingList, setSelectedListId } from "../features/shoppingList/shoppingSlice";
import { ShoppingList } from "../features/shoppingList/types";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../theme/colors";
import { useRouter } from "expo-router";

const LandingPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { lists } = useAppSelector((state) => state.shoppingList);
  const [newListTitle, setNewListTitle] = useState("");
  const router = useRouter();

  const handleAddList = () => {
    if (!newListTitle.trim()) {
      Alert.alert("Error", "Please enter a list title");
      return;
    }

    dispatch(addShoppingList({ title: newListTitle.trim() }));
    setNewListTitle("");
  };

  const handleDeleteList = (listId: string, listTitle: string) => {
    Alert.alert(
      "Delete List",
      `Are you sure you want to delete "${listTitle}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            dispatch(deleteShoppingList(listId));
          },
        },
      ]
    );
  };

  const handleSelectList = (listId: string) => {
    dispatch(setSelectedListId(listId));
    router.push("/shopping-list");
  };

  const renderList = ({ item }: { item: ShoppingList }) => {
    const itemCount = item.items.length;
    const completedCount = item.items.filter((i) => i.isBought).length;

    return (
      <TouchableOpacity
        style={styles.listCard}
        onPress={() => handleSelectList(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.listCardContent}>
          <View style={styles.listIconPlaceholder}>
            {/* Placeholder for icon - user will add icons later */}
            <Ionicons name="list" size={32} color={theme.colors.gray400} />
          </View>
          <View style={styles.listInfo}>
            <Text style={styles.listTitle} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.listSubtitle}>
              {itemCount} {itemCount === 1 ? "item" : "items"}
              {completedCount > 0 && ` • ${completedCount} completed`}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDeleteList(item.id, item.title)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="trash-outline" size={20} color={theme.colors.gray300} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Shopping Lists</Text>
      </View>

      <View style={styles.addListContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter list title"
          placeholderTextColor={theme.colors.gray300}
          value={newListTitle}
          onChangeText={setNewListTitle}
          onSubmitEditing={handleAddList}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddList}>
          <Ionicons name="add" size={24} color={theme.colors.white} />
          <Text style={styles.addButtonText}>Add List</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lists}
        renderItem={renderList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={lists.length === 0 ? styles.emptyListContainer : styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="list-outline" size={64} color={theme.colors.gray200} />
            <Text style={styles.emptyText}>No shopping lists yet</Text>
            <Text style={styles.emptySubtext}>Create your first list to get started</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.sm,
    backgroundColor: theme.colors.background,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: theme.colors.gray500,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
  },
  addListContainer: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.gray100,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: 16,
    backgroundColor: theme.colors.white,
    color: theme.colors.gray500,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif",
      default: "System",
    }),
  },
  addButton: {
    flexDirection: "row",
    backgroundColor: theme.colors.gray500,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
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
  listCard: {
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.gray100,
  },
  listCardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  listIconPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.gray100,
    alignItems: "center",
    justifyContent: "center",
  },
  listInfo: {
    flex: 1,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.gray500,
    marginBottom: 4,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif-medium",
      default: "System",
    }),
    fontWeight: "600",
  },
  listSubtitle: {
    fontSize: 14,
    color: theme.colors.gray300,
    fontFamily: Platform.select({
      ios: "System",
      android: "sans-serif",
      default: "System",
    }),
  },
  deleteButton: {
    padding: theme.spacing.xs,
  },
  listContainer: {
    paddingBottom: theme.spacing.lg,
  },
  emptyListContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.xl * 2,
    paddingHorizontal: theme.spacing.lg,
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
});

export default LandingPage;


