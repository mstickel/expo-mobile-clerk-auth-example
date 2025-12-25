# Design Guidelines: Clerk Authentication Demo App

## Architecture Decisions

### Authentication
**Required** - The app explicitly requires user authentication via Clerk.

**Implementation:**
- Use Clerk's native SDKs for SSO authentication
- Login flow uses Clerk's pre-built UI components (WebView or native modal)
- No custom email/password forms needed
- Session persistence handled by Clerk
- Logout requires confirmation alert: "Are you sure you want to log out?"

### Navigation
**Stack-Only Navigation** - This is a minimal single-purpose app.

**Structure:**
- Unauthenticated: Auth flow (handled by Clerk)
- Authenticated: Main screen only

## Screen Specifications

### Main Screen
**Purpose:** Display personalized greeting with current date from backend

**Layout:**
- **Header:** Default navigation header
  - Title: App name or "Home"
  - Right button: Settings/Menu icon (three dots) for logout
  - Transparent background
  
- **Main Content:**
  - Vertically and horizontally centered content
  - Not scrollable (single static view)
  - Display greeting text: "Hello, {name}."
  - Display date below: "Today is {date}"
  - Loading states for both name and date
  - Error state if backend call fails
  
- **Safe Area Insets:**
  - Top: headerHeight + Spacing.xl
  - Bottom: insets.bottom + Spacing.xl
  - Horizontal: Spacing.xl

**Components:**
- Centered text display
- Loading spinner (during date fetch)
- Error message component (if API fails)
- Action sheet/menu for logout option

**States:**
- Loading: Show skeleton/spinner for date
- Success: Display full greeting
- Error: Show error message with retry option

---

### Authentication Flow (Clerk-Managed)
**Purpose:** Register or log in users

**Implementation:**
- Use Clerk's pre-built authentication UI
- Present as modal/WebView
- Clerk handles all auth UI patterns
- No custom design needed

---

## Design System

### Color Palette
**Primary:**
- Primary: #007AFF (iOS blue) or brand color
- Primary Dark: #0051D5
- Background: #FFFFFF
- Secondary Background: #F2F2F7

**Text:**
- Primary Text: #000000
- Secondary Text: #8E8E93
- Error: #FF3B30

**Borders:**
- Light Border: #C6C6C8
- Separator: #E5E5EA

### Typography
- **Greeting Name:** System font, Bold, 32pt
- **Date Text:** System font, Regular, 20pt
- **Error Messages:** System font, Regular, 16pt
- **Menu Items:** System font, Regular, 17pt

### Spacing
- xl: 24px
- lg: 20px
- md: 16px
- sm: 12px
- xs: 8px

### Interactive Elements
- **Menu/Settings Button:** 
  - Feather icon "more-vertical"
  - Size: 24px
  - Color: Primary Text
  - Press feedback: opacity 0.6
  
- **Logout Action:**
  - Appears in action sheet
  - Destructive style (red text)
  - Confirmation alert required

- **Retry Button (error state):**
  - Rounded corners: 8px
  - Padding: md vertical, lg horizontal
  - Background: Primary color
  - Text: White, Medium weight
  - Press feedback: opacity 0.8

### Visual Design
- **No custom images needed** - This is a text-focused utility app
- Use system icons only (Feather icons for menu)
- Clean, minimal interface
- Ample white space around greeting text
- Subtle animations for loading states (fade in/out)

### Loading States
- Date loading: Small activity indicator below name
- Don't block entire UI during date fetch
- Name should appear immediately (from Clerk session)

### Error Handling
- Backend failure: "Unable to load today's date" + Retry button
- Clear, friendly error messages
- Allow app to function without date (show error, keep greeting)

### Accessibility
- All text meets WCAG AA contrast standards (4.5:1 minimum)
- Logout option clearly labeled
- Error messages announced by screen reader
- Retry button has clear tap target (minimum 44x44pt)
- Support Dynamic Type for all text elements