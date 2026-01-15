# Shopping List App - React Native

A modern shopping list application built with React Native, Expo, and Redux for state management. This app allows users to create, manage, and track their shopping lists with full persistence across app sessions.

## Features

- ✅ **Add Items**: Add new items to your shopping list with name and quantity
- ✅ **Edit Items**: Modify item names and quantities
- ✅ **Delete Items**: Remove items from your shopping list with confirmation
- ✅ **Mark as Purchased**: Check off items as you shop with visual feedback
- ✅ **Persistent Storage**: Your shopping list is automatically saved and restored when you reopen the app
- ✅ **User Feedback**: Visual alerts and error messages for all actions
- ✅ **Accessibility**: Full support for screen readers and accessibility features
- ✅ **Modern UI**: Clean, intuitive interface with smooth animations

## Technical Stack

- **React Native** 0.81.5
- **Expo** ~54.0.31
- **Redux Toolkit** 2.11.2
- **Redux Persist** (for data persistence)
- **MMKV** (fast, efficient local storage)
- **TypeScript** 5.9.2
- **Node.js** 25.0.0

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 25.0.0 or compatible)
- **npm** (comes with Node.js)
- **Expo CLI** (will be installed globally or via npx)
- **Expo Go** app on your mobile device (for testing) OR
- **Android Studio** (for Android emulator) OR
- **Xcode** (for iOS simulator - macOS only)

## Installation & Setup

### 1. Clone or Navigate to the Project

```bash
cd ShoppingListApp-react-native
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React Native and Expo dependencies
- Redux Toolkit and Redux Persist
- MMKV for storage
- TypeScript and development tools

### 3. Start the Development Server

```bash
npm start
```

or

```bash
npx expo start
```

This will start the Expo development server and display a QR code in your terminal.

### 4. Run on Your Device/Emulator

You have several options:

#### Option A: Using Expo Go (Recommended for Quick Testing)
1. Install **Expo Go** on your iOS or Android device from the App Store or Google Play
2. Scan the QR code displayed in the terminal with:
   - **iOS**: Use the Camera app
   - **Android**: Use the Expo Go app

#### Option B: Using Android Emulator
```bash
npm run android
```

#### Option C: Using iOS Simulator (macOS only)
```bash
npm run ios
```

#### Option D: Using Web Browser
```bash
npm run web
```

## Project Structure

```
ShoppingListApp-react-native/
├── app/                    # Expo Router pages
│   ├── _layout.tsx        # Root layout with Redux Provider
│   └── index.tsx          # Main shopping list screen
├── src/
│   ├── components/        # React components
│   │   └── ShoppingList.tsx  # Main shopping list component
│   ├── features/          # Redux features
│   │   └── shoppingList/
│   │       ├── shoppingSlice.ts  # Redux slice with actions/reducers
│   │       └── types.ts          # TypeScript type definitions
│   └── store/            # Redux store configuration
│       ├── store.ts      # Store setup with persistence
│       ├── storage.ts    # MMKV storage adapter
│       └── hooks.ts      # Typed Redux hooks
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## User Guide

### Adding Items to Your Shopping List

1. **Enter Item Name**: Type the name of the item in the "Enter item name" field
2. **Set Quantity**: Enter the desired quantity (default is 1)
3. **Add Item**: Tap the green "Add" button or press Enter
4. The item will appear in your list with a success message

### Editing Items

1. **Open Edit Modal**: Tap the blue pencil icon next to the item you want to edit
2. **Modify Details**: Update the item name and/or quantity in the modal
3. **Save Changes**: Tap "Save" to confirm your changes
4. **Cancel**: Tap "Cancel" to close without saving

### Marking Items as Purchased

1. **Toggle Checkbox**: Tap the checkbox icon next to any item
2. **Visual Feedback**: Purchased items will appear grayed out with a strikethrough
3. **Toggle Again**: Tap the checkbox again to mark as unpurchased

### Deleting Items

1. **Delete Button**: Tap the red trash icon next to the item
2. **Confirm**: A confirmation dialog will appear
3. **Confirm Deletion**: Tap "Delete" to remove the item, or "Cancel" to keep it

### Data Persistence

- Your shopping list is **automatically saved** whenever you make changes
- When you close and reopen the app, your list will be **automatically restored**
- No need to manually save - everything is handled automatically

## Development

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator (macOS only)
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint to check code quality

### Redux State Management

The app uses Redux Toolkit for state management with the following structure:

**State Shape:**
```typescript
{
  shoppingList: {
    id: string | null,
    title: string | null,
    items: ShoppingItem[]
  }
}
```

**Available Actions:**
- `addItem(item)` - Add a new item to the list
- `editItem(item)` - Update an existing item
- `deleteItem(itemId)` - Remove an item from the list
- `toggleIsBought(itemId)` - Toggle purchased status
- `setShoppingList(list)` - Replace the entire list
- `setTitle(title)` - Update the list title

### Persistence

Data persistence is handled by **Redux Persist** with **MMKV** as the storage engine:
- Fast, synchronous storage operations
- Automatic serialization/deserialization
- Data survives app restarts and updates

### Accessibility Features

The app includes comprehensive accessibility support:
- **Screen Reader Support**: All interactive elements have proper labels
- **Accessibility Labels**: Descriptive labels for all buttons and inputs
- **Accessibility Hints**: Helpful hints explaining what actions do
- **Accessibility Roles**: Proper roles for lists, buttons, checkboxes, etc.
- **Keyboard Navigation**: Full keyboard support for all features

## Testing

### Manual Testing Checklist

- [ ] Add new items with various names and quantities
- [ ] Edit existing items and verify changes are saved
- [ ] Delete items and confirm removal
- [ ] Mark items as purchased/unpurchased
- [ ] Close and reopen the app to verify persistence
- [ ] Test with screen reader enabled
- [ ] Test error handling (empty names, invalid quantities)

### Integration Testing

The Redux actions and reducers can be tested using Redux testing utilities:

```typescript
import { configureStore } from '@reduxjs/toolkit';
import shoppingListReducer from './shoppingSlice';

// Example test structure
const store = configureStore({
  reducer: { shoppingList: shoppingListReducer }
});

// Test actions
store.dispatch(addItem({ name: 'Test Item', quantity: 1, isBought: false }));
expect(store.getState().shoppingList.items).toHaveLength(1);
```

## Troubleshooting

### Common Issues

**Issue**: App won't start
- **Solution**: Ensure Node.js version 25.0.0 is installed. Check with `node --version`
- **Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

**Issue**: Redux state not persisting
- **Solution**: Check that `redux-persist` is properly installed
- **Solution**: Verify MMKV storage is working on your platform

**Issue**: Build errors
- **Solution**: Clear Expo cache: `npx expo start -c`
- **Solution**: Reset Metro bundler cache

**Issue**: TypeScript errors
- **Solution**: Run `npm install` to ensure all type definitions are installed
- **Solution**: Check that TypeScript version matches project requirements

## Contributing

This is a project submission. For modifications:
1. Make your changes
2. Test thoroughly
3. Ensure all features work as expected
4. Verify accessibility features
5. Test persistence across app restarts

## License

This project is created for educational purposes as part of a React Native assignment.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Expo documentation: https://docs.expo.dev
3. Review Redux Toolkit documentation: https://redux-toolkit.js.org

---

**Built with ❤️ using React Native, Expo, and Redux**
