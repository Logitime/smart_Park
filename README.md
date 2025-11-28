# Smart Park - نظام إدارة المواقف الذكي

Welcome to Smart Park, a comprehensive and intelligent parking management system built with Next.js, Genkit for AI features, and ShadCN for a modern user interface. This application provides a full suite of tools for managing parking facilities, from real-time monitoring to automated gate control and customer management.

## Table of Contents

1.  [Technology Stack](#technology-stack)
2.  [Application Structure](#application-structure)
3.  [Core Features](#core-features)
    - [Dashboard](#dashboard)
    - [Cashier Kiosk](#cashier-kiosk)
    - [Operator Kiosk](#operator-kiosk)
    - [Parker Management](#parker-management)
    - [Transactions & Reporting](#transactions--reporting)
    - [Parker-Facing Kiosk](#parker-facing-kiosk)
    - [System Settings](#system-settings)
4.  [AI Capabilities](#ai-capabilities)

---

## Technology Stack

-   **Framework**: Next.js 15 (App Router)
-   **AI Integration**: Google's Genkit for AI flows and predictions.
-   **UI**: React, ShadCN UI, Tailwind CSS
-   **Icons**: Lucide React
-   **Charts**: Recharts
-   **Styling**: Tailwind CSS with CSS Variables for theming.
-   **Language**: TypeScript

---

## Application Structure

The project is organized into several key directories:

-   `src/app/(dashboard)`: Contains all the main authenticated pages of the application, such as the dashboard, cashier, operator, etc. It uses a shared layout (`src/app/(dashboard)/layout.tsx`).
-   `src/app/kiosk`: The public-facing, self-service kiosk page for parkers.
-   `src/components`: Reusable React components are organized here, categorized by feature (e.g., `dashboard`, `parkers`, `settings`) and UI elements (`ui`).
-   `src/ai/flows`: Server-side Genkit flows that power the application's AI features, such as occupancy prediction and email generation.
-   `src/lib`: Contains utility functions (`utils.ts`) and mock data (`mock-data.ts`) that simulate a backend database.
-   `src/app/actions.ts`: Server Actions that connect the frontend components to the backend logic and AI flows.

---

## Core Features

### Dashboard

The central hub for a real-time overview of the parking facility.
-   **Revenue Cards**: At-a-glance summaries of total revenue, active subscribers, daily sales, and current occupancy.
-   **Occupancy Chart**: A visual representation of parking occupancy over the last 24 hours.
-   **Gate Control**: Manual control to open/close parking gates.
-   **Recent Transactions**: A live feed of the last 5 transactions processed.
-   **AI Occupancy Prediction**: An AI-powered tool to forecast occupancy rates and suggest optimal pricing.

### Cashier Kiosk

A dedicated interface for cashiers to process payments and manage vehicle exits.
-   **Multi-Method Lookup**: Find parking sessions via Ticket ID, License Plate Recognition (LPR), or Face Recognition.
-   **Visual Verification**: Displays entry and exit images for LPR and Face Recognition to verify vehicle identity.
-   **Fee Calculation**: Automatically calculates duration and amount due.
-   **Payment Processing**: Supports both cash and credit card payment methods.

### Operator Kiosk

A specialized view for gate operators to monitor and control facility access.
-   **Automated LPR Detection**: The system automatically detects when a vehicle arrives at a gate sensor, triggers an LPR scan, and displays the vehicle's details.
-   **Manual Override**: Operators can manually open or close gates as needed, overriding the automated system.
-   **Real-time Status**: Monitors the connection status of gates and the status of gate sensors (clear/blocked).

### Parker Management

A complete CRM for managing long-term subscribers.
-   **Add/Edit Parkers**: A dialog-based interface to add new subscribers or update the information of existing ones.
-   **Status Tracking**: View the status of each parker (active, inactive, pending).
-   **AI Email Generation**: An AI-powered tool to instantly generate professional, context-aware emails to parkers regarding account status, payments, and more.

### Transactions & Reporting

Powerful tools for financial analysis and operational oversight.
-   **Transactions Page**: A comprehensive, filterable log of all financial transactions that have occurred.
-   **Reports Page**:
    -   **Financial Report**: Detailed breakdown of revenue by payment type.
    -   **Cashier Shifts Report**: Summarizes the performance of each cashier during their shifts, including total transactions and amounts collected.

### Parker-Facing Kiosk

A sleek, modern, and user-friendly self-service kiosk for parkers.
-   **Dual Mode**: Supports both **Entry** and **Exit** workflows.
-   **Configurable Method**: The kiosk's primary interaction method (Ticket/QR, LPR, or Face Recognition) is determined by the system settings.
-   **Guided Experience**: Clear, on-screen instructions guide the parker through the process of getting a ticket, having their vehicle recognized, and making payments.

### System Settings

A centralized control panel to configure every aspect of the application.
-   **Tabbed Interface**: Organized into sections: General, Fees, Users, Gates, Shifts, and Zones.
-   **Recognition Method**: Globally set the default entry/exit method for the entire system.
-   **Dynamic Configuration**: Manage fee structures, user accounts and roles, gate hardware, staff shifts, and parking zones.

---

## AI Capabilities

This application leverages **Google's Genkit** to provide intelligent features:

1.  **Predictive Occupancy**: Utilizes historical data, weather conditions, and local events to forecast parking occupancy rates, suggest dynamic pricing, and recommend resource allocation strategies.
2.  **Generative Email**: Automatically composes professional emails to subscribers based on their account data, saving significant administrative time and ensuring consistent communication.
3.  **Future-Ready**: The AI architecture is built to be easily extendable for future capabilities like anomaly detection (e.g., identifying a vehicle that has overstayed) or customer support chatbots.