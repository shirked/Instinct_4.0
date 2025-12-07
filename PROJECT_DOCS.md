# SunStream MVP - Project Documentation

This document provides a comprehensive overview of the SunStream application, detailing every component, feature, and the logic behind them.

## 1. Core Architecture

### 1.1 Simulation Engine (`SimulationContext.tsx`)
*   **Purpose**: To mimic a real-world IoT environment without connecting to physical hardware. It acts as the "brain" of the application.
*   **Logic**:
    *   **Day/Night Cycle**: Uses a sine wave function to simulate day and night.
    *   **Weather System**: Randomly switches between 'Sunny', 'Cloudy', 'Rainy', and 'Clear Night'.
    *   **Solar Generation**: High during 'Sunny' days (3-8 kW), low during 'Cloudy' (1-3 kW), zero at night.
    *   **Battery Logic**: Charges during the day (if solar > 0), drains at night.
    *   **Grid Sync**: Simulates grid consumption when solar is insufficient.
    *   **DISCOM Status**: Randomly toggles 'Net-Metering' status to simulate real-world utility approval delays.
    *   **Grid Status**: Simulates rare outages ('Active' vs 'Down') to trigger alert systems.

### 1.2 State Management (`store.ts`)
*   **Purpose**: To manage global user state across the application using **Zustand**.
*   **Features**:
    *   `isSubscribed`: Boolean flag to control access to the Dashboard.
    *   `planTier`: Stores the selected plan ('Essential', 'Advanced', 'Pro').
    *   `subscribe()` / `unsubscribe()`: Actions to update the state.

### 1.3 Notification System (`NotificationContext.tsx`)
*   **Purpose**: To provide real-time alerts to the user.
*   **Logic**:
    *   **Auto-Trigger**: Listens to `SimulationContext` changes.
    *   **Red Alert**: Triggered if `gridStatus` is 'Down' or `batteryLevel` < 20%.
    *   **Green Alert**: Triggered when Day switches to Night (Daily Savings Summary).

---

## 2. Pages & Routing

### 2.1 Public Landing Page (`/`)
*   **Purpose**: Conversion. To educate visitors and convince them to subscribe.
*   **Key Sections**:
    *   **Hero**: High-impact visual and value proposition ("Zero Upfront Cost").
    *   **Savings Calculator**: Interactive tool to demonstrate value.
    *   **Features**: Highlights key benefits (Solar, Battery, Grid).
    *   **Pricing**: Clear tier comparison to drive decision-making.
    *   **About**: Company mission and vision.
    *   **Admin Access**: Discreet button in Navbar for utility providers.

### 2.2 Customer Dashboard (`/dashboard`)
*   **Purpose**: Retention & Utility. The main interface for subscribed users.
*   **Structure**:
    *   **Layout**: Sidebar navigation (Dashboard, Billing, Support) + **Notification Bell**.
    *   **Overview Page**: Real-time graphs, Weather Widget, Battery Status, Impact Stats.
    *   **Billing Page**: Invoice history and payment status.
    *   **Support Page**: Ticket submission form and interactive FAQs.

### 2.3 Admin Portal (`/admin`)
*   **Purpose**: B2B Interface. For DISCOMs (Utility Companies) to manage the grid.
*   **Structure**:
    *   **Layout**: Dedicated "Enterprise" sidebar.
    *   **Overview**: Grid load stability graph, aggregated solar export KPIs, VPP Toggle.
    *   **Approvals**: Filterable table to manage Net-Metering requests.
    *   **Grid Health**: Technical charts (Voltage, Transformer Load) and Heatmap.
    *   **Settings**: Configuration for pricing and VPP thresholds.

### 2.4 How It Works (`/how-it-works`)
*   **Purpose**: Education. Explains the "Energy-as-a-Service" model (Solar Direct -> Battery Arbitrage -> Net Metering).

---

## 3. Components & Features

### 3.1 Navigation
*   **Sticky Navbar**:
    *   **Why**: Keeps navigation accessible while scrolling.
    *   **Features**: Backdrop blur, smooth scroll links, "User" login button, "Admin" portal button.
*   **Login Modal**:
    *   **Why**: To simulate the authentication flow.
    *   **Logic**: Pre-filled credentials for demo ease. Simulates network delay before redirecting.

### 3.2 Engagement Tools
*   **Savings Calculator**:
    *   **Why**: Users need to see *their* specific benefit.
    *   **Logic**: Takes monthly bill input -> estimates 40% savings -> displays monthly/yearly projections.
*   **Payment Modal**:
    *   **Why**: To make the subscription feel "real".
    *   **Logic**: Supports multiple mock methods. Simulates processing time -> Success animation -> Redirect.

### 3.3 Dashboard Widgets (User)
*   **Notification Bell**:
    *   **Why**: To alert users of critical events without them needing to check constantly.
    *   **Features**: Red badge for unread count, dropdown list, "Mark all as read".
*   **Real-Time Energy Graph**: Visualizes Solar vs. Grid usage. Updates every 3 seconds.
*   **Weather Widget**: Dynamically updates based on simulation (Sunny/Rainy/Night).
*   **Battery Status**: Visual progress bar with "Low Battery" alert animation.
*   **Impact Stats**: Gamified counters for "Money Saved" and "CO2 Offset".

### 3.4 Admin Widgets (DISCOM)
*   **Grid Load Graph**: Area chart showing Aggregated Generation vs. City Consumption.
*   **VPP Toggle**: "Virtual Power Plant" switch to discharge connected batteries during peak load.
*   **Approvals Table**: Actionable table to Approve/Reject user applications.
*   **Health Monitor**: Voltage stability line charts and transformer load bars.

### 3.5 Design System
*   **Eco-Modern Theme**: Primary Green (`#059669`), clean white backgrounds, rounded corners (`rounded-3xl`).
*   **Responsiveness**: Mobile-first approach. Grid layouts collapse to single columns. Sidebars become sticky or hidden.

---

## 4. User Flows

### 4.1 The Subscription Flow
1.  User lands on Home.
2.  Uses Calculator -> Clicks "Subscribe".
3.  **Payment Modal** opens -> User "Pays".
4.  Redirects to **User Dashboard**.

### 4.2 The Admin Workflow
1.  Admin logs in (via Navbar button).
2.  Checks **Grid Overview** for stability.
3.  Goes to **Approvals** -> Approves pending Net-Metering requests.
4.  If Grid Load is high -> Toggles **VPP Mode** to discharge batteries.

### 4.3 The Notification Flow
1.  **Event Occurs**: Simulation triggers "Grid Down" or "Day End".
2.  **Alert**: Notification Bell shows a red badge (e.g., "1").
3.  **User Action**: Clicks Bell -> Sees "Grid Outage Detected" (Red) or "Daily Savings" (Green).
4.  **Resolution**: User clicks "Mark as Read" to clear the badge.

---

## 5. Demo Guide & Known Limitations

### 5.1 The "Refresh" Trap
*   **Behavior**: Refreshing the browser page resets all simulated data (Money Saved, CO2 Offset, Graph History) to zero.
*   **Reason**: The application uses React Context for state management, which is not persistent across reloads.
*   **Recommendation**: Use in-app navigation links during demos. Do not use the browser's Refresh button.

### 5.2 The "Night" Problem
*   **Behavior**: If the simulation starts at "Night", solar generation will be 0.
*   **Mitigation**: The simulation engine is hardcoded to initialize as `isDaytime: true`, ensuring the graph always starts with active data.

### 5.3 Admin vs. User Distinction
*   **Visual Cue**: The User Dashboard uses a White sidebar with "SunStream" branding. The Admin Portal uses a Dark Slate sidebar with "GridAdmin" branding. This helps distinguish personas during the demo.
