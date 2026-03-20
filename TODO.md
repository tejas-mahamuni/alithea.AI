# Auth Flow Implementation

## Information Gathered:
- AuthContext.jsx: `useAuth()` provides user, loginWithGoogle, logout, loading
- App.jsx: Routes - Landing at `/`, DashboardLayout wraps /dashboard, /profile etc.
- LandingPage.jsx: "Start Detecting Now" and "Launch App" both `navigate("/dashboard")`
- ProfilePage.jsx: Static mock - needs auth integration (login form or profile)
- Sidebar.jsx: Always shows /profile link
- LoginPage.jsx: Exists but not in routes

## Plan:
1. Add /login route outside DashboardLayout
2. LandingPage: "Start Detecting Now" → /login
3. ProtectedRoute wrapper for DashboardLayout (auth required)
4. ProfilePage: If logged in → show profile; else → login form + signup
5. Landing "Launch App": Check user → /dashboard or /profile
6. Sidebar: Show login button or Profile/Settings based on auth

**Dependent Files:** App.jsx, LandingPage.jsx, ProfilePage.jsx, create ProtectedRoute.jsx

**Followup:** `cd frontend && npm run dev` + test flows

**Progress:**
- [x] Step 1: Added /login route & ProtectedRoute wrapper in App.jsx

**Next Steps:**
- [x] Step 2: Update LandingPage.jsx ✅
- [ ] Step 3: Update ProfilePage.jsx - show login if not auth'd, profile if auth'd
- [ ] Step 4: Test `cd frontend && npm run dev`
- [ ] Step 3: Update ProfilePage.jsx - show login if not auth'd, profile if auth'd
- [ ] Step 4: Test `cd frontend && npm run dev`



