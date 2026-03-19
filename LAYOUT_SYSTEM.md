# 🎯 Global Layout System - Complete Guide

## Overview

A production-ready global layout system with **collapsible sidebar**, **minimal topbar**, and complete page structure for the alithea.AI app.

---

## 📂 Component Structure

```
src/components/layout/
├── Layout.jsx          # Main layout wrapper (sidebar + topbar + content)
├── Sidebar.jsx         # Collapsible navigation sidebar
└── TopBar.jsx          # Minimal top navigation bar
```

---

## 🏗️ Architecture

### Layout Component (`Layout.jsx`)

The main wrapper that orchestrates all layout elements:

```jsx
<Layout currentPage="Dashboard">{children}</Layout>
```

**Props:**

- `children` - Page content
- `currentPage` - Current page name (displayed in topbar)

**Features:**

- Manages sidebar open/close state
- Full-height (100vh) design
- Smooth animations and transitions
- Dark mode support

---

### Sidebar Component (`Sidebar.jsx`)

Collapsible navigation sidebar with glass effect:

**States:**

- **Expanded (240px)** - Shows logo, labels, and plan info
- **Collapsed (70px)** - Shows only icons with tooltips on hover

**Features:**

- Smooth width transition (300ms)
- Icon tooltips when collapsed
- Active page highlighting
- Plan info card (only shown when expanded)
- Mobile-friendly (fixed overlay on mobile)
- Navigation items:
  - Dashboard
  - Text Detection
  - Image Detection
  - Profile
  - Settings

**Responsive:**

- Desktop (md+): Relative position, toggleable
- Mobile: Fixed overlay, closes on navigation

---

### TopBar Component (`TopBar.jsx`)

Minimal horizontal navigation strip:

**Left Side:**

- Mobile menu toggle (hidden on desktop)
- Current page name in a glass pill

**Right Side:**

- Dark mode toggle 🌙
- Incognito/Privacy mode 🕶️
- Settings ⚙️
- User avatar

**Features:**

- Glass morphism design
- Smooth transitions
- Minimal height (64px)
- No wasted space

---

## 🔌 How It Works

### Routing Setup

```jsx
// App.jsx
<Route element={<DashboardLayout><Outlet /></DashboardLayout>}>
  <Route path="/dashboard" element={<DashboardPage />} />
  <Route path="/detect/text" element={<TextDetectionPage />} />
  <Route path="/detect/image" element={<ImageDetectionPage />} />
  <Route path="/profile" element={<ProfilePage />} />
  <Route path="/settings" element={<SettingsPage />} />
</Route>

// Landing page stays outside
<Route path="/" element={<LandingPage />} />
```

### DashboardLayout Maps Routes to Page Titles

```jsx
// DashboardLayout.jsx
const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/detect/text": "Text Detection",
  "/detect/image": "Image Detection",
  "/profile": "Profile",
  "/settings": "Settings",
};

// Automatically detects current page and passes to Layout
const currentPage = PAGE_TITLES[location.pathname];
```

---

## 📄 Page Implementation

### Basic Page Structure

```jsx
// pages/DashboardPage.jsx
export default function DashboardPage() {
  return (
    <div className="p-8">
      {/* Your page content here */}
      <div className="grid grid-cols-12 gap-6">{/* Content components */}</div>
    </div>
  );
}
```

**Key Points:**

- ✅ Remove TopBar - it's handled by Layout
- ✅ Use `<div>` wrapper with padding
- ✅ Keep content inside the Layout flow
- ✅ Content is scrollable via Layout's `overflow-y-auto`

### Example: Detection Page

```jsx
export default function TextDetectionPage() {
  const [inputText, setInputText] = useState("");
  const [results, setResults] = useState(null);

  return (
    <div className="p-8">
      <div className="grid grid-cols-12 gap-6">
        {/* Input Section */}
        <div className="col-span-12 lg:col-span-8 glass-card p-8 rounded-2xl">
          <h3 className="text-xl font-bold mb-4">Input Text</h3>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full p-4 rounded-xl bg-white/60 dark:bg-slate-800/60 backdrop-blur"
            rows="8"
            placeholder="Paste your text here..."
          />
        </div>

        {/* Results Section */}
        {results && (
          <div className="col-span-12 lg:col-span-4 glass-card p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">Analysis Results</h3>
            {/* Results content */}
          </div>
        )}
      </div>
    </div>
  );
}
```

---

## 🎨 Design System

### Glass Effect Classes

```css
.glass-card - Main card styling
.glass-panel - Panel styling
.glass-highlight - Hover shine effect
.glass-sidebar - Sidebar specific styling
```

### Colors & Spacing

- Primary color: `#1a6aff` (blue)
- Dark background: `#0f1623`
- Light background: `#f5f6f8`
- Standard gap: `24px` (gap-6)
- Padding: `32px` (p-8)

### Typography

- Font: Inter (from Tailwind)
- Display font: Inter
- Sizes: sm, base, lg, xl, 2xl

---

## 📱 Responsive Design

### Breakpoints (Tailwind)

- **Mobile (< 768px)**
  - Sidebar: Fixed overlay
  - Topbar: Full controls
  - Single column layout

- **Tablet (768px - 1024px)**
  - Sidebar: Collapsible
  - Content: Adjustable grid
  - 2-3 column layouts

- **Desktop (> 1024px)**
  - Sidebar: Always visible, toggleable
  - Content: Full grid layout
  - Multi-column dashboards

---

## 🎯 Usage Guide

### For New Pages

1. **Create new page in `src/pages/`:**

```jsx
export default function NewPage() {
  return <div className="p-8">{/* Content here */}</div>;
}
```

2. **Add route in `App.jsx`:**

```jsx
<Route
  element={
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  }
>
  <Route path="/new-page" element={<NewPage />} />
</Route>
```

3. **Add to page titles mapping in `DashboardLayout.jsx`:**

```jsx
const PAGE_TITLES = {
  "/new-page": "New Page Title",
};
```

4. **Add navigation item in `src/components/layout/Sidebar.jsx`:**

```jsx
const navItems = [{ path: "/new-page", label: "New Page", icon: "icon_name" }];
```

### Customization

**Change sidebar width when expanded:**

```jsx
// In Sidebar.jsx className
${isOpen ? 'w-60' : 'w-20'}  // Currently 240px / 80px
```

**Change topbar height:**

```jsx
// In TopBar.jsx className
h - 16; // Currently 64px
```

**Modify nav items:**

```jsx
// In Sidebar.jsx
const navItems = [
  { path: "/path", label: "Label", icon: "material_icon_name" },
];
```

---

## ✨ Features

### Sidebar Toggle

- Smooth width transition (300ms)
- Icon tooltips on collapsed state
- Active page highlighting
- Mobile overlay behavior
- Plan info card visibility

### Dark Mode

- Full support via ThemeContext
- Automatic theme detection
- Local storage persistence
- Smooth transitions

### Mobile Experience

- Sidebar as overlay/drawer
- Auto-close on navigation
- Full-width content
- Touch-friendly buttons

### Performance

- Minimal re-renders
- Optimized animations
- No layout shift
- Lazy loading ready

---

## 🛠️ Technologies Used

- **React** - Component library
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Material Symbols** - Icons

---

## 📋 File Checklist

- ✅ `Layout.jsx` - Main layout wrapper
- ✅ `Sidebar.jsx` - Collapsible sidebar
- ✅ `TopBar.jsx` - Minimal topbar
- ✅ `DashboardLayout.jsx` - Route wrapper
- ✅ `App.jsx` - Routing setup
- ✅ All pages updated (Dashboard, Text, Image, Profile, Settings)
- ✅ CSS classes in `index.css`

---

## 🚀 Next Steps

1. ✅ Deploy and test layout
2. Add page-specific navigation items
3. Customize colors/branding
4. Add animations/transitions
5. Optimize performance

---

## 📞 Support

For questions or issues, refer to component comments in:

- `Layout.jsx` - Layout architecture
- `Sidebar.jsx` - Sidebar logic
- `TopBar.jsx` - Topbar structure
