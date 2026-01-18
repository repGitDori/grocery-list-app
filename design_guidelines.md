# Grocery List App - Design Guidelines

## Brand Identity
**Purpose**: A practical, offline-first shared grocery list that helps families and roommates coordinate shopping trips.

**Aesthetic Direction**: Clean, utilitarian, and confidence-inspiring. This is a tool people depend on weekly, so it must feel reliable and efficient. Minimal visual noise with clear hierarchy. Think "friendly efficiency" - approachable but not playful.

**Memorable Element**: Color-coded category tags for produce (greens for vegetables, warm tones for fruits) that make scanning lists instant. Visual differentiation without cuteness.

## Navigation Architecture
**Root Navigation**: Tab Navigation (3 tabs)
- **My List** (Home) - Active shopping list
- **Add Item** (Center, primary action) - Quick add with fruit/veg library
- **Settings** - List management and profile

## Screen Specifications

### 1. My List (Home)
**Purpose**: View and manage current shopping list items
**Layout**:
- Transparent header with title "My List"
- Right button: Share icon (for future sync feature)
- Scrollable list of items grouped by category (Produce, Dairy, Other)
- Top inset: headerHeight + Spacing.xl
- Bottom inset: tabBarHeight + Spacing.xl

**Components**:
- Search bar below header (filter items)
- Section headers for categories
- Item cards with:
  - Checkbox (mark bought - strikethrough text when checked)
  - Item name and quantity
  - Swipe-to-delete action
- Empty state: "Start adding items to your list" with illustration

### 2. Add Item (Modal)
**Purpose**: Quick add from produce library or custom entry
**Layout**:
- Modal presentation (slides up from bottom)
- Header with "Add Item" title, Cancel (left), Done (right)
- Tabbed interface: "Produce Library" and "Custom Item"
- Top inset: headerHeight + Spacing.xl
- Bottom inset: insets.bottom + Spacing.xl

**Components**:
**Produce Library Tab**:
- Search bar
- Grid of common fruits/vegetables (cards with name + category badge)
- Quantity picker appears on selection

**Custom Item Tab**:
- Text input for item name
- Quantity input
- Category selector (dropdown: Produce, Dairy, Meat, Pantry, Other)

### 3. Settings
**Purpose**: Manage list settings and user profile
**Layout**:
- Standard header with "Settings" title
- Scrollable form
- Top inset: headerHeight + Spacing.xl
- Bottom inset: tabBarHeight + Spacing.xl

**Components**:
- Profile section:
  - Avatar (generate 1 preset)
  - Display name field
- List settings:
  - Clear completed items
  - Archive old lists (placeholder for future)
- App preferences:
  - Notifications toggle
- Footer: Version info

## Color Palette
- **Primary**: `#2D7A3E` (Forest green - fresh, produce-focused)
- **Secondary**: `#F4A460` (Sandy brown - warm fruit accent)
- **Background**: `#FFFFFF`
- **Surface**: `#F8F9FA` (Light gray for cards)
- **Text Primary**: `#1A1A1A`
- **Text Secondary**: `#6B7280`
- **Border**: `#E5E7EB`
- **Success**: `#10B981` (Checked items)
- **Error**: `#EF4444` (Delete action)

## Typography
- **Font**: System (SF Pro for iOS, Roboto for Android)
- **Scale**:
  - Title: 28pt Bold
  - Heading: 20pt Semibold
  - Body: 16pt Regular
  - Caption: 14pt Regular
  - Label: 12pt Medium

## Visual Design
- Use Feather icons from @expo/vector-icons
- Touchable items: subtle scale feedback (0.97) + opacity (0.7)
- Floating action button (Add Item tab button): subtle shadow (shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2)
- Category badges: small rounded pills with category-specific background tints

## Assets to Generate
1. **icon.png** - App icon with shopping basket + green leaf
2. **splash-icon.png** - Simplified version for launch screen
3. **empty-list.png** - Empty shopping cart illustration (WHERE USED: My List empty state)
4. **avatar-preset.png** - Default user avatar with neutral produce icon (WHERE USED: Settings profile section)

## Data Structure (Offline-First)
- Store items locally using AsyncStorage
- Include produce library as JSON with ~50 common items
- Each item: {id, name, category, quantity, checked, dateAdded}
- Prepare data model for future Firebase sync (userId field placeholder)