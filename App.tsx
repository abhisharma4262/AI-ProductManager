import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  LayoutDashboard,
  FolderOpen,
  Settings,
  Plus,
  FileText,
  Upload,
  Sparkles,
  ChevronRight,
  MoreVertical,
  Search,
  Bell,
  CheckCircle2,
  Clock,
  File,
  ArrowLeft,
  Save,
  Download,
  Bot,
  X,
  User,
  LogOut,
  Castle,
  BookOpen,
  Trello,
  CheckSquare,
  AlertCircle,
  Eye,
  Maximize2,
  Minimize2,
  Check,
  Zap,
  AlertTriangle,
  UserPlus,
  Lightbulb,
  RotateCcw,
  RotateCw,
  Link,
  MessageSquare,
  Share,
  Globe,
  Calendar,
  Tag,
  CornerDownRight,
  ChevronDown,
  ChevronUp,
  Database,
  MoreHorizontal,
  Pencil,
  Copy,
  Trash,
  Shield,
  Key,
  Sliders,
  Cpu,
  Layers,
  CreditCard,
  Lock,
  RefreshCw,
  ToggleLeft,
  ToggleRight,
  Layout,
  Target,
  ZoomIn,
  BarChart2
} from 'lucide-react';
import { Project, ArtifactType, ProjectStatus, Artifact, ContextDocument } from './types';
import { generateArtifact, chatWithPM } from './services/geminiService';
import { PrototypeGenerationModal, PrototypeCanvas, ScreenNode } from './components/PrototypeFeatures';

// --- MOCK DATA ---
const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'HealthGuard - Smart Vitals Monitor',
    description: 'Real-time patient monitoring dashboard integrating IoT capabilities with mobile alerts for clinicians. Focus on latency reduction and data accuracy.',
    status: ProjectStatus.REVIEW,
    updatedAt: '2 hours ago',
    members: ['https://picsum.photos/32/32?random=1', 'https://picsum.photos/32/32?random=2', 'https://picsum.photos/32/32?random=3'],
    documents: [
      { id: 'd1', name: 'Hue_Integration_Specs_v2.pdf', type: 'pdf', source: 'Upload', content: 'Latency must be under 200ms.', uploadedAt: 'Yesterday', size: '2.4 MB', relevanceScore: 98, isSelected: true },
      {
        id: 'd2',
        name: 'Living Room Experience Strategy 2025',
        type: 'confluence',
        source: 'Confluence',
        content: `# Living Room Experience Strategy 2025

**Author:** Sarah Jenkins
**Last Updated:** Oct 24, 2024
**Status:** Approved

## 1. Executive Summary
The "Living Room" is no longer just a passive viewing environment. With the rise of smart home devices (IoT), we have an opportunity to extend the storytelling canvas beyond the bezel of the TV. "Immersive Mode" is our first step into Ambient Computing.

## 2. Strategic Pillars
*   **Reliability:** Ensure 99.99% uptime for critical alert delivery.
*   **Integration:** Seamlessly connect with existing hospital EHR systems (Epic, Cerner).
*   **Compliance:** Strict adherence to HIPAA and GDPR standards for patient data.

## 3. Key Success Metrics
| Metric | Target | Notes |
| :--- | :--- | :--- |
| Alert Latency | < 200ms | Critical for intensive care units |
| Feature Adoption | 5% of DAU by Q4 | Aggressive but achievable |
| NPS | >70 | For "Immersive Mode" users |

## 4. Risks & Mitigations
*   **Risk:** Latency ruining the effect.
*   **Mitigation:** Local network discovery protocol (Matter support) instead of Cloud polling.
*   **Risk:** Distraction from the plot.
*   **Mitigation:** "Subtle Mode" default setting (30% brightness cap).
`,
        uploadedAt: 'Updated 2d ago',
        relevanceScore: 95,
        isSelected: true
      },
      {
        id: 'd3',
        name: 'TECH-1249: Hue API Latency Investigation',
        type: 'jira',
        source: 'Jira',
        content: `**[TECH-1249] Hue API Latency Investigation**

**Status:** IN PROGRESS
**Priority:** High
**Assignee:** Marcus Chen
**Sprint:** Core-Platform-24.12
**Reporter:** Sarah Jenkins

## Description
During stress testing of the WebSocket layer (Build 4.2.0), we observed a latency spike of ~500ms when concurrent users exceeded 500. This exceeds our product requirement of < 200ms.

## Technical Analysis
The bottleneck appears to be in the message queue partitioning key.
*   Current Path: IoT Device -> MQTT Broker -> Event Bus -> Clinician App
*   Proposed Optimization: Implement localized edge caching for immediate vitals display.

## Acceptance Criteria
*   [ ] Benchmark Cloud API latency (Avg: 450ms)
*   [ ] Benchmark Local API latency (Target: <50ms)
*   [ ] Prototype local discovery implementation using mDNS
*   [ ] Security Review of local network access permissions (Android/iOS)

## Activity
**Marcus Chen** commented yesterday:
Local discovery is tricky because of browser mixed content security policies (HTTPS calling HTTP local IP). We might need the mobile app to act as a bridge for the TV app.

**Sarah Jenkins** commented today:
Agreed. Let's pivot to mobile-first for the alert logic. The desktop dashboard can accept slight delays, but the mobile pager must be instant.
`,
        uploadedAt: 'Created 5d ago',
        relevanceScore: 88,
        isSelected: true
      },
      { id: 'd4', name: 'User_Research_Clinicians.txt', type: 'txt', source: 'Upload', content: 'Clinicians complain about alarm fatigue. 80% want customizable thresholds.', uploadedAt: '2h ago', size: '14 KB', relevanceScore: 82, isSelected: true },
      {
        id: 'd5', name: 'DES-402: UI Mockups for Alert Settings', type: 'jira', source: 'Jira', content: `**[DES-402] UI Mockups for Alert Settings**

**Status:** DONE
**Priority:** Medium
**Assignee:** Lisa Wong
**Sprint:** Design-24.11

## Description
Need final redlines for the user settings menu where they connect their Hue Bridge.
Key states to cover:
1.  Scanning for Bridge
2.  Push button on Bridge to pair
3.  Success/Connected
4.  Error: No Bridge Found

## Deliverables
*   Figma Link: \`figma.com/file/xyz/immersive-settings\`
*   Design System for "Critical Alerts" vs "Informational Toasts"

## Activity
**Lisa Wong** commented 1 week ago:
I've added a "Test Lights" button so users can verify the connection without starting a movie.
`, uploadedAt: 'Created 1w ago', relevanceScore: 75, isSelected: false
      },
    ],
    artifacts: [
      {
        id: 'a1', title: 'PRD: Real-time Alerts V1', type: ArtifactType.PRD, content: `# PRD: HealthGuard Alerts
Created by Sarah Jenkins, last updated by Evoq AI on Dec 18, 2025 • 5 minute read

## Goal
Design and launch the "Critical Alerting System" to instantly notify on-call staff of patient vitals deterioration.

## Requirements
*   Create a "Threshold Settings" menu in the clinician mobile app.
*   Support "Quiet Mode" (haptic only) and "Loud Mode" (audible alarm).
*   Escalation logic must trigger if primary nurse does not acknowledge within 30s.

## Future Enhancements
*   **Predictive AI**: Integrate with ML models to predict crash 5 mins before it happens.
*   **Wearables**: Apple Watch sync for haptic taps on waiting room, etc.

## Update on Progress
*   Link to Latency Prototype: http://prototypes.healthguard.io/vitals-v0.4
*   Tech Debt: Bluetooth permission handling on Android 14 is pending review.`, createdAt: 'Today', lastModified: 'Today'
      },
      {
        id: 'a2', title: 'Stories: Critical Alerting', type: ArtifactType.USER_STORY, content: `### Story 1: Vitals Threshold Alert
**As a** Clinician,
**I want** to receive an immediate alert when a patient's vitals cross a critical threshold,
**So that** I can intervene quickly.

\`\`\`
Scenario: Critical Vitals Event
  Given the patient's heart rate exceeds 120 bpm
  And the clinician is on-call
  When the threshold is breached for 5 seconds
  Then the clinician's mobile device should receive a push notification
  And the alert should display the patient's room number and current heart rate
\`\`\`

### Story 2: Escalation Logic
**As a** Charge Nurse,
**I want** alerts to escalate to the next available clinician if not acknowledged,
**So that** no critical alert goes unaddressed.

\`\`\`
Scenario: Unacknowledged Alert Escalation
  Given a critical alert has been sent to Clinician A
  And Clinician A does not acknowledge the alert within 30 seconds
  When the escalation timer expires
  Then the alert should be automatically re-routed to Clinician B
  And Clinician A should receive a "Missed Alert" notification
\`\`\`

### Story 3: Customizable Alert Profiles
**As a** Clinician,
**I want** to customize my alert sound and vibration patterns,
**So that** I can distinguish critical alerts from routine notifications.

\`\`\`
Scenario: Custom Alert Sound Selection
  Given the clinician is in "Settings > Alert Preferences"
  When the clinician selects "Critical Alert Sound"
  Then a list of available sounds (e.g., "Siren", "Chime", "Haptic Pulse") should be displayed
  And the clinician should be able to preview each sound
\`\`\`

### Story 4: Patient Monitoring Dashboard
**As a** Clinician,
**I want** to view a real-time dashboard of all my assigned patients' vitals,
**So that** I can proactively monitor their status.

\`\`\`
Scenario: Dashboard Overview
  Given the clinician logs into the HealthGuard app
  When the dashboard loads
  Then a list of assigned patients should be displayed
  And each patient entry should show their current heart rate, blood pressure, and oxygen saturation
\`\`\`

### Story 5: Historical Vitals Review
**As a** Clinician,
**I want** to review a patient's historical vital trends,
**So that** I can identify patterns and make informed decisions.

\`\`\`
Scenario: Viewing Historical Data
  Given the clinician is viewing a patient's profile
  When the clinician taps on "Vitals History"
  Then a graph displaying the patient's heart rate over the last 24 hours should appear
  And the clinician should be able to zoom and pan the graph
\`\`\`

### Story 6: Integration with EHR
**As a** System Administrator,
**I want** HealthGuard to seamlessly integrate with our existing EHR system,
**So that** patient data is automatically synchronized and accessible.

\`\`\`
Scenario: EHR Data Sync
  Given a new patient is admitted to the hospital and registered in the EHR
  When the HealthGuard system performs its hourly data sync
  Then the new patient's demographic information should be imported into HealthGuard
  And their vitals data should be exported to the EHR in real-time
\`\`\``, createdAt: '2d ago', lastModified: '1d ago'
      }
    ]
  },
  {
    id: '2',
    name: 'ShopFlow - Enterprise Inventory AI',
    description: 'Optimization of the warehouse inventory tracking system. Adding new handheld scanner support and AI checkpoints.',
    status: ProjectStatus.IN_PROGRESS,
    updatedAt: '1 day ago',
    members: ['https://picsum.photos/32/32?random=4'],
    documents: [
      {
        id: 'd1',
        name: 'Warehouse Safety & Compliance',
        type: 'confluence',
        source: 'Confluence',
        content: `# Warehouse Safety & Compliance
**Author:** Ops Safety Team
**Last Updated:** Sep 12, 2024
**Confidentiality:** Internal Only

## Core Principles
1.  **Safety First:** No distracting UI elements while operating forklifts. AR overlay must be transparent.
2.  **The Scanner:** The handheld device is referred to as the "W-200 Unit".
3.  **Aurebesh:** All text overlays in AR must be in Aurebesh (translatable on tap).

## Timeline Placement
*   **Era:** The Sequel Trilogy (Between Ep 8 and 9).
*   **Conflict:** The First Order has occupied Batuu. The Resistance has a secret base in the forest.
`,
        uploadedAt: 'Updated 1w ago',
        relevanceScore: 99,
        isSelected: true
      },
      {
        id: 'd2', name: 'OPS-992: BLE Beacon Upgrade for Zone 2', type: 'jira', source: 'Jira', content: `**[OPS-992] BLE Beacon Upgrade for Zone 2**

**Status:** TODO
**Priority:** Critical
**Assignee:** Facilities Ops
**Sprint:** Infra-24.10

## Description
To support the new "Bounty Hunter" quest, we need higher triangulation accuracy in the Marketplace area. Guests are reporting "Target Lost" errors when near the Droid Depot.

## Requirements
*   Install 50 new BLE beacons (Model X-200).
*   Focus density on the "Black Spire" central courtyard.
*   Calibrate signal strength to account for crowd absorption.

## Installation Schedule
*   Must be performed during 3rd Shift (02:00 - 06:00).
*   Requires cherry picker for roof access.
`, uploadedAt: 'Created 3d ago', relevanceScore: 94, isSelected: true
      },
      { id: 'd3', name: 'Tech_Spec_AR_Haptics_v3.pdf', type: 'pdf', source: 'Upload', content: 'Haptic feedback patterns for bounty proximity.', uploadedAt: 'Yesterday', size: '3.1 MB', relevanceScore: 92, isSelected: true },
      { id: 'd4', name: 'User_Flow_Zone_B.txt', type: 'txt', source: 'Upload', content: 'Crowd bottlenecks observed near Loading Dock B during peak hours.', uploadedAt: '4h ago', size: '12 KB', relevanceScore: 85, isSelected: true },
      { id: 'd5', name: 'TIC-505: Scanner Assets', type: 'jira', source: 'Jira', content: '**[TIC-505] UI Assets for Scanner**\n\n**Status:** REVIEW\n**Priority:** High\n\nNeed final signoff on the high-contrast mode.', uploadedAt: 'Created 2d ago', relevanceScore: 89, isSelected: true },
    ],
    artifacts: [
      {
        id: 'a3',
        title: 'PRD: Inventory AI 2.0',
        type: ArtifactType.PRD,
        content: `# PRD with AI
Created by Alex Morgan, last updated by Evoq AI on Dec 18, 2025 • 6 minute read

## Goal
Refresh the "ShopFlow" logistics platform by introducing dynamic "Smart Stocking" and utilizing handheld haptics to increase worker efficiency and reduce errors.

## Key results
*   Increase items picked per hour by 10% (Target: 120/hr).
*   Reduce "Item Not Found" reports by 15%.
*   Improve "Worker Satisfaction" score by simplifying the scan workflow.
*   Achieve ≥4.5/5 safety score for the notification mechanic.

## MVP
### Input
*   Receive BLE Beacon signals from "Zone 2" (Marketplace).
*   Capture camera feed for AR overlay.
*   Read MagicBand+ orientation (accelerometer).

### Processing
*   Determine proximity to the "Roaming Bounty" based on signal strength (RSSI).
*   Apply "Thermal Vision" filter to the camera feed if a marker is detected.
*   Generate "Heartbeat" haptic pattern commands.

### Output
*   Trigger "Beskar Pulse" vibration on MagicBand+ (Pattern: Boom-Boom... Boom-Boom).
*   Render 3D Grogu asset in AR View.
*   Award "Bounty Credits" to guest profile upon successful scan.

## Requirements
*   **Haptics**: Implement custom vibration patterns distinguishable from standard notifications.
*   **AR**: Thermal vision effect must work in low light conditions (Simulated).
*   **Dynamic Spawning**: The target must rotate locations every 60 minutes.
*   **Offline Mode**: App must cache character assets to avoid heavy downloads in the park.

## Future Enhancements
*   **Co-op Mode**: Allow "Guilds" to hunt bounties together for shared rewards.
## Future Enhancements
*   **Co-op Mode**: Allow "Teams" to fulfill large orders together for efficiency bonuses.
*   **Drones**: Add autonomous drone support for high-shelf retrieval.

## Update on Progress
*   Link to Asset Library: http://assets.shopflow.io/scanner-ui
*   Risk: Battery drain optimization needed for "Always-on" scanning.`,
        createdAt: 'Today',
        lastModified: 'Just now'
      },
      {
        id: 'mb2',
        title: 'Epic: Automated Restock',
        type: ArtifactType.EPIC,
        content: `# Epic: Smart Restock Workflow for ShopFlow
Created by Evoq AI

## Executive Summary
This Epic covers the end-to-end implementation of the new AI-driven restocking mechanics within the *ShopFlow* handheld app. The goal is to reduce "Out of Stock" events by predicting shortages.

## Goals
*   **Efficiency:** Reduce time-to-restock by 30%.
*   **Revenue:** Prevent lost sales due to empty shelves.

## Key Features
### Feature A: Guided Routing
*   **Story:** As a Stocker, I want the app to sort my pick list by aisle location, so I don't walk back and forth.
*   **Story:** As a System, I need to calculate the optimal path using A* pathfinding on the warehouse map.

### Feature B: Haptic Confirmation
*   **Story:** As a Stocker, I want the scanner to vibrate when I scan the correct SKU, so I know I'm right without looking at the screen.
*   **Story:** As a Stocker, I want a "Error Buzz" if I put an item in the wrong bin.

## Metrics
*   Average Pick Time per Item
*   Daily Steps Taken (Pedometer)
`,
        createdAt: 'Today',
        lastModified: 'Just now'
      }
    ]
  },
  {
    id: '3',
    name: 'GridSmart - Energy Yield Optimization',
    description: 'Enhancing the load balancing algorithm for the Downtown Grid to better distribute power during Peak Summer usage.',
    status: ProjectStatus.DRAFT,
    updatedAt: '3 days ago',
    members: ['https://picsum.photos/32/32?random=1', 'https://picsum.photos/32/32?random=5'],
    documents: [
      { id: 'd1', name: 'Downtown_Grid_Load_Analysis_2025', type: 'confluence', source: 'Confluence', content: '# Grid Load Analysis\n\n## Findings\nSector 7 creates a bottleneck at 5pm.', uploadedAt: 'Updated 1w ago', relevanceScore: 96, isSelected: true },
      { id: 'd2', name: 'Algorithm_Efficiency_Report_Q3.pdf', type: 'pdf', source: 'Upload', content: 'Yield management algorithm improved throughput by 12%.', uploadedAt: '3 days ago', relevanceScore: 94, isSelected: true },
      { id: 'd3', name: 'TECH-2001: Substation Load Balancer', type: 'jira', source: 'Jira', content: '**[TECH-2001] Substation Load Balancer**\n\n**Status:** DONE\n**Priority:** Critical\n\nImplemented new sharding logic for high-traffic vectors.', uploadedAt: 'Created 1w ago', relevanceScore: 90, isSelected: true },
      { id: 'd4', name: 'Customer_Efficiency_Survey_Fall2025.txt', type: 'txt', source: 'Upload', content: 'Customers perceive energy savings as less than actual by 20%.', uploadedAt: 'Yesterday', relevanceScore: 85, isSelected: false },
    ],
    artifacts: []
  },
  {
    id: '4',
    name: 'FinStream - Real-time Market Overlay',
    description: 'Real-time stock market data visualization overlay for trader workstations.',
    status: ProjectStatus.DONE,
    updatedAt: '1 week ago',
    members: ['https://picsum.photos/32/32?random=6'],
    documents: [
      { id: 'd1', name: 'Architecture_Diagram_Realtime_Ticks.png', type: 'pdf', source: 'Upload', content: '', uploadedAt: '2 days ago', relevanceScore: 98, isSelected: true },
      { id: 'd2', name: 'NYSE_API_Integration_Spec_2025.pdf', type: 'pdf', source: 'Upload', content: 'API schema for realtime ticker stats and halt reports.', uploadedAt: '1 week ago', relevanceScore: 95, isSelected: true },
      { id: 'd3', name: 'PRD_Market_Overlay_MVP', type: 'confluence', source: 'Confluence', content: '# Market Overlay MVP\n\n## Goal\nDisplay ticker symbols in real-time on live video.', uploadedAt: 'Updated 3d ago', relevanceScore: 92, isSelected: true },
      { id: 'd4', name: 'UX-303: Live Trader HUD Mockups', type: 'jira', source: 'Jira', content: '**[UX-303] HUD Mockups**\n\n**Status:** REVIEW\n**Assignee:** Designer X\n\nMockups for desktop and multi-monitor layouts.', uploadedAt: 'Created 4d ago', relevanceScore: 88, isSelected: true },
      { id: 'd5', name: 'Backend_Latency_Tests_Oct24.txt', type: 'txt', source: 'Upload', content: 'Average latency from exchange to screen is 150ms.', uploadedAt: 'Yesterday', relevanceScore: 82, isSelected: true },
    ],
    artifacts: [
      {
        id: 'a1',
        title: 'BRD: Market Overlay Expansion',
        type: ArtifactType.BRD,
        content: `# Business Requirements Document (BRD) - Market Data Overlay

## 1. Executive Summary
The FinStream Market Overlay initiative aims to integrate real-time stock performance data directly into live financial news streams. Currently, traders must switch between the broadcast and their terminals to track performance, leading to information gaps. This feature will overlay critical market data directly onto the video feed.

## 2. Problem Statement
*   **User Friction:** 45% of surveyed traders admit to pausing or minimizing the stream to check stock prices.
*   **Engagement Loss:** "Second screening" often leads to distraction.
*   **Disconnect:** We treat the Viewing experience and the Trading experience as separate products.

## 3. Business Goals & Objectives
*   **Goal 1: Increase Engagement:** Improve Average Minute Audience (AMA) by keeping users on the primary screen. Target: +15% lift in session duration.
*   **Goal 2: Cross-Promotion:** Drive adoption of FinStream Pro. Target: 5% conversion rate.

## 4. Scope
### In Scope
*   Real-time price overlay for user's watchlist.
*   "Price Spike" notifications for stocks on the user's alert list.
*   Toggle visibility (On/Off/Compact).

### Out of Scope
*   Trading execution (Buy/Sell) from the overlay (slated for Phase 2).
*   Chat functionality.

## 5. Key Stakeholders
*   **Product:** Sarah Jenkins (Lead), Marcus Chen (Technical PM)
*   **Engineering:** Video Player Team, Market Data API Team
*   **Design:** Lisa Wong (UI/UX)
*   **Legal:** Compliance review for financial advice disclaimers.

## 6. Risks & Mitigations
*   **Risk:** Values blocking news ticker visibility. 
    *   **Mitigation:** Transparency controls and "Safe Zone" compliance logic.
*   **Risk:** Latency between video stream and data stream.
    *   **Mitigation:** Implement "Sync" delay on data stream.`,
        createdAt: 'Yesterday',
        lastModified: '5 hours ago'
      },
      {
        id: 'a2',
        title: 'Stories: Live Ticker Tracking',
        type: ArtifactType.USER_STORY,
        content: `### Story 1: Viewing Active Watchlist
**As a** Trader watching market news,
**I want** to see my live watchlist overlay,
**So that** I don't have to look away from the news.

\`\`\`
Scenario: Viewing Active Watchlist
  Given the user is logged into FinStream
  And a live market report is streaming
  When the user toggles the "Market Mode" switch to ON
  Then a collapsible sidebar should appear on the right side
  And the sidebar should display the user best performing stocks
\`\`\`

### Story 2: Price Spike Notification
**As a** User with a stock in active watchlist,
**I want** to be notified when it spikes >5%,
**So that** I can act immediately.

\`\`\`
Scenario: Price Spike Notification
  Given the user has a stock (e.g., AAPL) in their watchlist
  When that stock jumps 5% in the real-time market
  Then a "Price Spike Alert" toast should appear in the overlay top-right corner
  And the toast should utilize the "Green" up-arrow animation
\`\`\`

### Story 3: Compliance Disclaimer
**As a** Viewer,
**I want** clear disclaimers,
**So that** I know this is not financial advice.

\`\`\`
Scenario: Disclaimer Display
  Given the overlay is active
  When the user first enables it
  Then a disclaimer must appear for 5 seconds
\`\`\``,
        createdAt: '2 days ago',
        lastModified: 'Yesterday'
      },
      {
        id: 'a3',
        title: 'AC: Latency & Performance',
        type: ArtifactType.ACCEPTANCE_CRITERIA,
        content: `# Acceptance Criteria: Market Overlay Performance & UI

## Feature: Data Synchronization & Latency

### 1. Data-to-Video Sync
*   **Requirement:** The price update must not precede the video event.
*   **Metric:** The delta between the visual news and the data tick must be < 500ms.
*   **Implementation:** Client must buffer API pushes and release them based on timestamps.

### 2. Loading Performance
*   **Requirement:** The overlay must initialize without stalling the video player.
*   **Metric:** Time to First Paint (TTFP) for the overlay < 500ms.

### 3. Error Handling
*   **Scenario:** API connection lost.
*   **Behavior:** Display a "Syncing..." spinner in the sidebar footer. Do NOT obscure the video.
*   **Timeout:** If connection is lost for > 30s, collapse the overlay and show a discreet "Data Unavailable" toast.`,
        createdAt: '3 days ago',
        lastModified: '3 days ago'
      }
    ]
  }
];

// --- TEMPLATE DATA ---
const TEMPLATE_DATA = [
  {
    title: 'BRD (Business Requirements Document)',
    desc: 'Define the high-level business goals and scope.',
    content: `# Business Requirements Document (BRD)

## 1. Executive Summary
Briefly describe the project and the business problem it solves.

## 2. Business Goals & Objectives
*   **Goal 1:** [Description]
*   **Goal 2:** [Description]

## 3. Scope
### In Scope
*   Feature A
*   Feature B

### Out of Scope
*   Feature X

## 4. Key Stakeholders
*   Product:
*   Engineering:
*   Design:

## 5. Success Metrics (KPIs)
*   Metric 1:
*   Metric 2:`
  },
  {
    title: 'PRD (Product Requirements Document)',
    desc: 'Detailed functional and non-functional requirements.',
    content: `# Product Requirements Document (PRD)

## 1. Problem Statement
What specific Guest or Cast Member problem are we solving?

## 2. User Personas
*   **Persona A:** [Description]

## 3. User Stories & Requirements
| ID | Requirement | Priority |
|----|-------------|----------|
| P1 | The system shall... | High |

## 4. Functional Requirements
*   API Integration:
*   UI/UX:

## 5. Non-Functional Requirements
*   Performance:
*   Security:
*   Accessibility:

## 6. Go-to-Market Strategy`
  },
  {
    title: 'Epic',
    desc: 'High-level body of work that can be broken down into stories.',
    content: `# Epic: [Epic Name]

## Description
A high-level description of the feature set.

## Business Value
Why are we doing this?

## Child Stories
*   [Story 1]
*   [Story 2]

## Dependencies
*   [Dependency 1]`
  },
  {
    title: 'Feature Spec',
    desc: 'Specific details for a single feature implementation.',
    content: `# Feature Specification: [Feature Name]

## Overview
Detailed description of the feature functionality.

## UI/UX Design
*   Link to Figma:

## Logic & Algorithms
Describe the backend logic or algorithms required.

## Analytics Events
*   Event Name: [name], Properties: [props]`
  },
  {
    title: 'User Story (Gherkin)',
    desc: 'Agile user story format with Gherkin acceptance criteria.',
    content: `**Title:** [User Story Title]

**Narrative:**
As a **[Persona]**,
I want to **[Action]**,
So that **[Benefit]**.

**Acceptance Criteria (Gherkin):**

**Scenario 1:** [Happy Path]
*   **Given** [Precondition]
*   **And** [Another Precondition]
*   **When** [Action]
*   **Then** [Result]
*   **And** [Another Result]

**Scenario 2:** [Edge Case]
*   **Given** [Precondition]
*   **When** [Action]
*   **Then** [Result]`
  },
  {
    title: 'Acceptance Criteria',
    desc: 'Detailed conditions that a software product must satisfy.',
    content: `# Acceptance Criteria

## Feature: [Feature Name]

### Scenario: Successful Login
*   **Given** the user is on the login page
*   **When** they enter valid credentials
*   **Then** they should be redirected to the dashboard

### Scenario: Invalid Password
*   **Given** the user is on the login page
*   **When** they enter an invalid password
*   **Then** they should see an error message "Invalid credentials"`
  },
  {
    title: 'Journey Map',
    desc: 'Visual or text representation of the guest experience.',
    content: `# Guest Journey Map

## Persona: [Name]

| Stage | Actions | Thinking | Feeling | Opportunities |
|-------|---------|----------|---------|---------------|
| **Awareness** | Sees ad for MagicBand+ | "Does this work at home?" | Curious | Clarify home vs park use |
| **Consideration** | Reads reviews | "Is it worth $40?" | Hesitant | Show value add |
| **Purchase** | Buys on ShopDisney | "Hope it arrives in time." | Excited | Fast shipping |
| **Usage** | Pairs with TV | "Wow, it lights up!" | Delighted | More compatible movies |`
  }
];

// --- HELPER COMPONENTS ---

// 1. Simple Markdown Renderer
const MarkdownRenderer = ({ content }: { content: string }) => {
  if (!content) return null;
  const lines = content.split('\n');
  return (
    <div className="space-y-3 text-slate-800">
      {lines.map((line, i) => {
        // Headers
        if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-slate-900 mt-6 mb-3 pb-2 border-b border-slate-200">{line.replace('# ', '')}</h1>;
        if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-slate-800 mt-5 mb-2">{line.replace('## ', '')}</h2>;
        if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold text-slate-800 mt-4 mb-2">{line.replace('### ', '')}</h3>;

        // Lists
        if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
          return (
            <div key={i} className="flex items-start ml-4 mb-1">
              <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-slate-400 rounded-full flex-shrink-0"></span>
              <span className="text-slate-700 leading-relaxed">{parseBold(line.replace(/^[\*\-]\s/, ''))}</span>
            </div>
          );
        }

        // Checklist (Jira style)
        if (line.trim().startsWith('[ ] ')) {
          return (
            <div key={i} className="flex items-center ml-4 mb-1 gap-2">
              <div className="w-4 h-4 border border-slate-300 rounded bg-white"></div>
              <span className="text-slate-700">{parseBold(line.replace('[ ] ', ''))}</span>
            </div>
          );
        }

        // Tables (Very basic detection)
        if (line.startsWith('|')) {
          return <div key={i} className="font-mono text-xs bg-slate-50 p-2 rounded overflow-x-auto whitespace-pre border border-slate-100">{line}</div>
        }

        // Empty lines
        if (line.trim() === '') return <div key={i} className="h-2"></div>;

        // Paragraphs
        return <p key={i} className="leading-relaxed">{parseBold(line)}</p>;
      })}
    </div>
  );
};

const parseBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    // Simple code highlight
    if (part.includes('`')) {
      const codeParts = part.split(/(`.*?`)/);
      return codeParts.map((cp, j) => {
        if (cp.startsWith('`') && cp.endsWith('`')) {
          return <code key={`${i}-${j}`} className="bg-slate-100 px-1 py-0.5 rounded text-sm font-mono text-pink-600">{cp.slice(1, -1)}</code>;
        }
        return cp;
      })
    }
    return part;
  });
};

// 2. Jira Ticket Viewer
const JiraTicketView = ({ doc }: { doc: ContextDocument }) => {
  // Simple extraction logic for demo purposes
  const getField = (key: string) => {
    const line = doc.content.split('\n').find(l => l.startsWith(`**${key}:**`));
    return line ? line.split('**')[2].trim() : 'Unknown';
  };

  // Extract ID from title usually [KEY-123]
  const ticketIdMatch = doc.content.match(/\[(.*?)\]/);
  const ticketId = ticketIdMatch ? ticketIdMatch[1] : 'TICKET-001';
  const title = doc.content.split('\n')[0].replace(/\[.*?\]/, '').replace(/\*\*/g, '').trim();

  // Remove metadata lines from content body for display
  const bodyContent = doc.content.split('\n').filter(l => !l.startsWith('**') && !l.startsWith('# [')).join('\n');

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Jira Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-start bg-white">
        <div className="flex items-start gap-3">
          <div className="mt-1">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span className="font-medium hover:underline cursor-pointer">Projects</span>
              <span>/</span>
              <span className="font-medium hover:underline cursor-pointer">{ticketId.split('-')[0]}</span>
              <span>/</span>
              <span className="font-medium hover:underline cursor-pointer">{ticketId}</span>
            </div>
            <h1 className="text-xl font-medium text-slate-900">{title}</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium text-slate-700 transition-colors">
            <Share className="w-4 h-4" /> Share
          </button>
        </div>
      </div>

      {/* Jira Body */}
      <div className="flex-1 overflow-hidden flex">
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-8 pr-12">
          <div className="mb-6">
            <h3 className="text-sm font-bold text-slate-900 mb-2">Description</h3>
            <div className="text-sm text-slate-800">
              <MarkdownRenderer content={bodyContent} />
            </div>
          </div>
        </div>

        {/* Sidebar Metadata */}
        <div className="w-80 border-l border-slate-200 p-6 bg-slate-50 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-2">Status</span>
              <div className="inline-flex items-center px-3 py-1 rounded bg-blue-100 text-blue-700 text-xs font-bold uppercase">
                {getField('Status') || 'OPEN'} <ChevronRight className="w-3 h-3 ml-1" />
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-200 pt-4">
              <div className="grid grid-cols-3 gap-2 items-center">
                <span className="text-sm text-slate-500">Assignee</span>
                <div className="col-span-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700">
                    {getField('Assignee')?.charAt(0) || 'U'}
                  </div>
                  <span className="text-sm text-slate-700 hover:text-blue-600 cursor-pointer">{getField('Assignee')}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 items-center">
                <span className="text-sm text-slate-500">Reporter</span>
                <div className="col-span-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-700">
                    {getField('Reporter')?.charAt(0) || 'S'}
                  </div>
                  <span className="text-sm text-slate-700 hover:text-blue-600 cursor-pointer">{getField('Reporter') || 'Sarah Jenkins'}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 items-center">
                <span className="text-sm text-slate-500">Priority</span>
                <div className="col-span-2">
                  <span className="text-sm font-medium text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {getField('Priority')}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 items-center">
                <span className="text-sm text-slate-500">Sprint</span>
                <div className="col-span-2">
                  <span className="text-sm text-blue-600 hover:underline cursor-pointer">{getField('Sprint')}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-2">Dates</span>
              <div className="text-xs text-slate-500 space-y-1">
                <div className="flex justify-between"><span>Created:</span> <span>{doc.uploadedAt}</span></div>
                <div className="flex justify-between"><span>Updated:</span> <span>Just now</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. Confluence Page Viewer
const ConfluencePageView = ({ doc }: { doc: ContextDocument }) => {
  // Remove metadata lines that look like "**Key:** Value" from the top for the main view
  const bodyContent = doc.content.split('\n').filter(l => !l.startsWith('**')).join('\n');
  const authorLine = doc.content.split('\n').find(l => l.startsWith('**Author:**'));
  const author = authorLine ? authorLine.split('**')[2].trim() : 'Unknown Author';

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Confluence Header */}
      <div className="px-8 py-6 border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span className="hover:underline cursor-pointer">Product Space</span>
          <ChevronRight className="w-3 h-3" />
          <span className="hover:underline cursor-pointer">Strategy</span>
          <ChevronRight className="w-3 h-3" />
          <span>2025 Roadmap</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">{doc.name}</h1>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs text-slate-600 font-bold">
              {author.charAt(0)}
            </div>
            <span className="text-slate-600">Created by <span className="font-medium text-slate-900">{author}</span></span>
          </div>
          <span className="text-slate-400">|</span>
          <div className="flex items-center gap-1 text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span className="text-xs">Last updated: {doc.uploadedAt}</span>
          </div>
          <span className="text-slate-400">|</span>
          <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-0.5 rounded text-xs font-medium uppercase">
            <CheckCircle2 className="w-3 h-3" /> Approved
          </div>
        </div>
      </div>

      {/* Confluence Body */}
      <div className="flex-1 overflow-y-auto p-12 max-w-5xl mx-auto w-full">
        <div className="prose prose-slate max-w-none">
          <MarkdownRenderer content={bodyContent} />
        </div>

        {/* Mock Page Comments */}
        <div className="mt-16 pt-8 border-t border-slate-200">
          <h3 className="font-bold text-slate-700 flex items-center gap-2 mb-6">
            <MessageSquare className="w-4 h-4" /> Comments (2)
          </h3>
          <div className="space-y-6">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-xs">M</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-sm text-slate-900">Mike Ross</span>
                  <span className="text-xs text-slate-500">2 days ago</span>
                </div>
                <p className="text-sm text-slate-700">Great alignment on the strategic pillars. Can we make sure the 'Subtle Mode' is default for accessibility?</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 font-medium">
                  <button className="hover:text-blue-600">Reply</button>
                  <button className="hover:text-blue-600">Like</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- COMPONENTS ---

// 1. Sidebar
const Sidebar = ({
  activeView,
  setView,
  projects,
  selectedSegment,
  onSelectSegment
}: {
  activeView: string,
  setView: (v: string) => void,
  projects: Project[],
  selectedSegment: string | null,
  onSelectSegment: (segment: string | null) => void
}) => {
  // Helper to calculate counts
  const getCount = (segmentName: string) => {
    if (!projects) return 0;
    if (segmentName === 'Health') return projects.filter(p => p.name.includes('Health') || p.name.includes('Nurse')).length;
    if (segmentName === 'Energy') return projects.filter(p => p.name.includes('Grid') || p.name.includes('Energy')).length;
    if (segmentName === 'Fintech') return projects.filter(p => p.name.includes('Fin') || p.name.includes('Market')).length;
    if (segmentName === 'Logistics') return projects.filter(p => p.name.includes('Shop') || p.name.includes('Inventory')).length;
    return 0;
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0 z-10 hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-slate-100 bg-[#000033]">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
          <Sparkles className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl text-white tracking-tight">EVOQ Requirements AI</span>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <button
          onClick={() => setView('dashboard')}
          className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeView === 'dashboard' || activeView === 'project' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <FolderOpen className="w-5 h-5 mr-3" />
          Projects
        </button>
        <button
          onClick={() => setView('templates')}
          className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeView === 'templates' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <LayoutDashboard className="w-5 h-5 mr-3" />
          Templates
        </button>
        <button
          onClick={() => setView('settings')}
          className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeView === 'settings' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <Settings className="w-5 h-5 mr-3" />
          Settings
        </button>

        <div className="pt-6 mt-6 border-t border-slate-100">
          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Segments</p>

          <button
            onClick={() => onSelectSegment(null)}
            className={`w-full flex items-center justify-between px-4 py-2 text-sm rounded-lg transition-colors ${selectedSegment === null ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-slate-400 mr-3"></div>
              All Projects
            </span>
            <span className="text-xs text-slate-400 font-medium">{projects.length}</span>
          </button>

          <button
            onClick={() => onSelectSegment('Health')}
            className={`w-full flex items-center justify-between px-4 py-2 text-sm rounded-lg transition-colors ${selectedSegment === 'Health' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-indigo-500 mr-3"></div>
              HealthTech Div
            </span>
            <span className="text-xs text-slate-400 font-medium">{getCount('Health')}</span>
          </button>

          <button
            onClick={() => onSelectSegment('Logistics')}
            className={`w-full flex items-center justify-between px-4 py-2 text-sm rounded-lg transition-colors ${selectedSegment === 'Logistics' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mr-3"></div>
              Logistics Div
            </span>
            <span className="text-xs text-slate-400 font-medium">{getCount('Logistics')}</span>
          </button>

          <button
            onClick={() => onSelectSegment('Energy')}
            className={`w-full flex items-center justify-between px-4 py-2 text-sm rounded-lg transition-colors ${selectedSegment === 'Energy' ? 'bg-cyan-50 text-cyan-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-cyan-500 mr-3"></div>
              Energy & Infra
            </span>
            <span className="text-xs text-slate-400 font-medium">{getCount('Energy')}</span>
          </button>

          <button
            onClick={() => onSelectSegment('Fintech')}
            className={`w-full flex items-center justify-between px-4 py-2 text-sm rounded-lg transition-colors ${selectedSegment === 'Fintech' ? 'bg-amber-50 text-amber-900 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-amber-500 mr-3"></div>
              Fintech Div
            </span>
            <span className="text-xs text-slate-400 font-medium">{getCount('Fintech')}</span>
          </button>
        </div>
      </nav>
      {/* User Logic Removed from Visual Block (it was in original render but simplifying refactor) - Re-adding below */}
      <div className="p-4 border-t border-slate-100 mt-auto">
        <div className="flex items-center">
          <img src="https://picsum.photos/40/40" alt="Profile" className="w-9 h-9 rounded-full border border-slate-200" />
          <div className="ml-3">
            <p className="text-sm font-medium text-slate-700">Alex Morgan</p>
            <p className="text-xs text-slate-500">Principal Product Lead</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

// 2. Dashboard View
const Dashboard = ({
  projects,
  onProjectClick,
  onNewProject,
  selectedSegment
}: {
  projects: Project[],
  onProjectClick: (id: string) => void,
  onNewProject: () => void,
  selectedSegment: string | null
}) => {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {selectedSegment ? `${selectedSegment} Projects` : 'Active Projects'}
          </h1>
          <p className="text-slate-500 mt-1">Manage product innovations across the Enterprise ecosystem.</p>
        </div>
        <button
          onClick={onNewProject}
          className="bg-[#0033cc] hover:bg-[#002299] text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center shadow-sm transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          // Determine Segment Tag based on project
          let segment = { label: '● General', style: 'text-slate-600 border-slate-200 bg-slate-50' };
          if (project.name.includes('Health') || project.name.includes('Nurse')) {
            segment = { label: '● HealthTech Div', style: 'text-indigo-600 border-indigo-200 bg-indigo-50' };
          } else if (project.name.includes('Shop') || project.name.includes('Inventory')) {
            segment = { label: '● Logistics Div', style: 'text-emerald-600 border-emerald-200 bg-emerald-50' };
          } else if (project.name.includes('Fin') || project.name.includes('Market')) {
            segment = { label: '● Fintech Div', style: 'text-amber-600 border-amber-200 bg-amber-50' };
          } else if (project.name.includes('Grid') || project.name.includes('Energy')) {
            segment = { label: '● Energy & Infra', style: 'text-cyan-600 border-cyan-200 bg-cyan-50' };
          }

          return (
            <div
              key={project.id}
              onClick={() => onProjectClick(project.id)}
              className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${project.status === ProjectStatus.IN_PROGRESS ? 'bg-blue-50 text-blue-700' :
                  project.status === ProjectStatus.DONE ? 'bg-emerald-50 text-emerald-700' :
                    project.status === ProjectStatus.REVIEW ? 'bg-amber-50 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                  }`}>
                  {project.status}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${segment.style}`}>
                  {segment.label}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {project.name}
              </h3>
              <p className="text-sm text-slate-500 mb-6 line-clamp-2 leading-relaxed">
                {project.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex -space-x-2">
                  {project.members.map((m, i) => (
                    <img key={i} src={m} className="w-7 h-7 rounded-full border-2 border-white" alt="Member" />
                  ))}
                </div>
                <div className="flex items-center text-xs text-slate-500">
                  <Bot className="w-3 h-3 mr-1 text-purple-500" />
                  <span className="font-medium text-purple-600">{project.documents.filter(d => d.relevanceScore > 80).length} High Relevance Files</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Empty State / Add New Card */}
        <button
          onClick={onNewProject}
          className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 transition-all min-h-[200px] group"
        >
          <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-3 group-hover:bg-white group-hover:shadow-sm">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-bold text-sm">Create New Project</span>
        </button>
      </div>
    </div>
  );
};

// 3. Project Detail View
const ProjectDetail = ({
  project,
  onBack,
  onGenerate,
  onToggleDocument,
  onAddContext,
  onAddMember,
  onPreviewDocument,
  onViewArtifact,
  onOpenMarketIntel,
  onInitPrototype
}: {
  project: Project,
  onBack: () => void,
  onGenerate: () => void,
  onToggleDocument: (docId: string) => void,
  onAddContext: () => void,
  onAddMember: () => void,
  onPreviewDocument: (doc: ContextDocument) => void,
  onViewArtifact: (artifact: Artifact) => void,
  onOpenMarketIntel: () => void,
  onInitPrototype: () => void
}) => {

  const getRelevanceColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    if (score >= 70) return 'text-blue-600 bg-blue-50 border-blue-100';
    if (score >= 50) return 'text-amber-600 bg-amber-50 border-amber-100';
    return 'text-slate-500 bg-slate-100 border-slate-200';
  };

  const sortedDocuments = [...project.documents].sort((a, b) => b.relevanceScore - a.relevanceScore);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center">
          <button onClick={onBack} className="mr-4 text-slate-400 hover:text-slate-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <nav className="flex items-center text-sm font-medium text-slate-500">
            <span>Projects</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-slate-900 bg-slate-100 px-2 py-1 rounded-md">{project.name}</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-slate-500 hover:text-blue-600 p-2 rounded-full hover:bg-blue-50 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="h-8 w-px bg-slate-200"></div>
          <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            Share with Team
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          {/* Project Header */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm mb-8">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-slate-900">{project.name}</h1>
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                    {project.status}
                  </span>
                </div>
                <p className="text-slate-600 max-w-2xl">{project.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {project.members.map((m, i) => (
                    <img key={i} src={m} className="w-10 h-10 rounded-full border-2 border-white ring-1 ring-slate-100" alt="Member" />
                  ))}
                </div>
                <button
                  onClick={onAddMember}
                  className="w-10 h-10 rounded-full bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-colors"
                  title="Add Colleague"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Context Files Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-900 flex items-center">
                  <Bot className="w-5 h-5 text-purple-600 mr-2" />
                  AI Suggested Context
                </h2>
                <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-md border border-purple-200">
                  {project.documents.filter(d => d.isSelected).length} selected
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                Our AI has analyzed Confluence & Jira to find documents relevant to this project. Select the ones you want to use for generation.
              </p>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {sortedDocuments.map(doc => (
                    <div
                      key={doc.id}
                      className={`p-4 transition-all flex items-start gap-3 group hover:bg-slate-50 ${doc.isSelected ? 'bg-blue-50/30' : ''}`}
                    >
                      <div className="pt-1">
                        <input
                          type="checkbox"
                          checked={doc.isSelected}
                          onChange={() => onToggleDocument(doc.id)}
                          className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide border ${doc.source === 'Jira' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                            doc.source === 'Confluence' ? 'bg-cyan-100 text-cyan-700 border-cyan-200' :
                              doc.source === 'Slack' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                                doc.source === 'SharePoint' ? 'bg-teal-100 text-teal-700 border-teal-200' :
                                  'bg-slate-100 text-slate-700 border-slate-200'
                            }`}>
                            {doc.source}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${getRelevanceColor(doc.relevanceScore)}`}>
                            <Sparkles className="w-3 h-3" />
                            {doc.relevanceScore}% Match
                          </span>
                        </div>

                        <div
                          className="cursor-pointer group-hover:text-blue-700"
                          onClick={() => onPreviewDocument(doc)}
                        >
                          <p className={`text-sm font-semibold truncate ${doc.isSelected ? 'text-blue-900' : 'text-slate-700'}`}>
                            {doc.name}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 mt-1">
                          {doc.source === 'Jira' && <Trello className="w-3 h-3 text-slate-400" />}
                          {doc.source === 'Confluence' && <BookOpen className="w-3 h-3 text-slate-400" />}
                          {doc.source === 'Slack' && <MessageSquare className="w-3 h-3 text-slate-400" />}
                          {doc.source === 'SharePoint' && <Share className="w-3 h-3 text-slate-400" />}
                          {doc.source === 'Upload' && <FileText className="w-3 h-3 text-slate-400" />}

                          <span className="text-xs text-slate-500">{doc.uploadedAt}</span>
                          {doc.size && <span className="text-xs text-slate-400">• {doc.size}</span>}

                          <button onClick={() => onPreviewDocument(doc)} className="ml-auto text-xs text-blue-600 hover:text-blue-800 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Eye className="w-3 h-3 mr-1" /> Preview
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-slate-50 border-t border-slate-200">
                  <button
                    onClick={onAddContext}
                    className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-sm font-medium hover:bg-white hover:border-blue-400 hover:text-blue-600 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Context Source
                  </button>
                </div>
              </div>

              {/* Activity Board */}
              <ProjectActivityBoard project={project} />
            </div>

            {/* Artifacts Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-900 flex items-center">
                  <Sparkles className="w-5 h-5 text-purple-600 mr-2" />
                  Generated Artifacts
                </h2>
                <div className="flex gap-3">
                  <button
                    onClick={onOpenMarketIntel}
                    className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-600 px-4 py-2 rounded-full text-sm font-bold shadow-sm flex items-center transition-all"
                  >
                    <Globe className="w-4 h-4 mr-1.5" />
                    Market Intel
                  </button>
                  <button
                    onClick={onGenerate}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-bold shadow-md shadow-blue-200 flex items-center transition-all"
                  >
                    <Plus className="w-4 h-4 mr-1.5" />
                    New Artifact
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {project.artifacts.filter(a => a.type !== ArtifactType.UI_PROTOTYPE).map(artifact => (
                  <div
                    key={artifact.id}
                    onClick={() => onViewArtifact(artifact)}
                    className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${artifact.type === ArtifactType.PRD ? 'bg-purple-100 text-purple-600' :
                          artifact.type === ArtifactType.USER_STORY ? 'bg-amber-100 text-amber-600' :
                            'bg-blue-100 text-blue-600'
                          }`}>
                          {artifact.type === ArtifactType.PRD ? <FileText className="w-4 h-4" /> :
                            artifact.type === ArtifactType.USER_STORY ? <Target className="w-4 h-4" /> :
                              <CheckSquare className="w-4 h-4" />}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{artifact.title}</h3>
                          <span className="text-xs text-slate-500 capitalize">{artifact.type}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full border border-slate-100">
                        {artifact.lastModified}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-3">
                      {artifact.content.substring(0, 150).replace(/[#*_]/g, '')}...
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Created {artifact.createdAt}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" /> Evoq AI
                      </div>
                    </div>
                  </div>
                ))}


              </div>

              {/* PROTOTYPE TILE - Below Grid */}
              <div className="mt-8">
                {(() => {
                  const proto = project.artifacts.find(a => a.type === ArtifactType.UI_PROTOTYPE);

                  if (!proto) {
                    // 1. EMPTY / ACTION STATE
                    return (
                      <div
                        className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center group transition-all"
                      >
                        <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Layout className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">UI Prototype</h3>
                        <p className="text-sm text-slate-500 mb-6 max-w-sm">
                          Generate high-fidelity UI screens directly from your requirements.
                          The AI will analyze your PRD and create an interactive wireframe.
                        </p>
                        <button
                          onClick={onInitPrototype}
                          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-lg shadow-md shadow-blue-200 hover:bg-blue-700 transition-colors flex items-center"
                        >
                          <Sparkles className="w-4 h-4 inline mr-2" /> Generate Prototype
                        </button>
                      </div>
                    );
                  } else if (proto.content === 'PROCESSING') {
                    // 2. PROCESSING STATE
                    return (
                      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden h-[240px]">
                        <div className="absolute inset-0 bg-blue-50/50"></div>
                        <div className="relative z-10 flex flex-col items-center">
                          <Sparkles className="w-8 h-8 text-blue-600 animate-pulse mb-4" />
                          <h3 className="text-lg font-bold text-slate-900">Generating Prototype...</h3>
                        </div>
                      </div>
                    );
                  } else {
                    // 3. COMPLETED STATE - Rich View (Image 2 style)
                    return (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <Layout className="w-5 h-5 text-purple-600" />
                          <h2 className="text-lg font-bold text-slate-900">Prototype UI</h2>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Card 1: Mobile */}
                          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col group">
                            <div className="flex-1 bg-slate-50 rounded-xl mb-5 flex items-center justify-center py-8 relative overflow-hidden">
                              {/* Phone Frame */}
                              <div className="w-[180px] h-[360px] bg-slate-900 rounded-[2.5rem] p-2 shadow-2xl relative">
                                {/* Notch */}
                                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-slate-900 rounded-b-xl z-20"></div>
                                {/* Screen */}
                                <div className="w-full h-full bg-slate-100 rounded-[2rem] overflow-hidden relative">
                                  {/* Status Bar */}
                                  <div className="h-6 bg-slate-100 flex justify-between items-center px-6 text-[8px] font-medium text-slate-600">
                                    <span>9:41</span>
                                    <div className="flex gap-1 items-center">
                                      <div className="w-3 h-2 border border-slate-500 rounded-sm"><div className="w-2 h-1 bg-slate-500 ml-auto mt-0.5 mr-0.5 rounded-sm"></div></div>
                                    </div>
                                  </div>
                                  {/* Content */}
                                  <div className="p-3 space-y-3">
                                    {/* Header */}
                                    <div className="flex items-center gap-2">
                                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-300 to-orange-500"></div>
                                      <div>
                                        <div className="text-[7px] text-slate-400">Welcome back,</div>
                                        <div className="text-[9px] font-bold text-slate-800">Alex Morgan</div>
                                      </div>
                                      <div className="ml-auto w-5 h-5 bg-slate-200 rounded-full flex items-center justify-center">
                                        <Bell className="w-2.5 h-2.5 text-slate-500" />
                                      </div>
                                    </div>
                                    {/* Action Buttons */}
                                    <div className="flex gap-2">
                                      <div className="flex-1 bg-blue-800 rounded-xl p-2 text-center">
                                        <div className="w-4 h-4 bg-blue-700/50 rounded mx-auto mb-1"></div>
                                        <div className="text-[7px] font-bold text-white">Scan Item</div>
                                      </div>
                                      <div className="flex-1 bg-white border border-slate-200 rounded-xl p-2 text-center">
                                        <div className="w-4 h-4 bg-slate-100 rounded mx-auto mb-1"></div>
                                        <div className="text-[7px] font-bold text-slate-700">Report Issue</div>
                                      </div>
                                    </div>
                                    {/* Stats */}
                                    <div>
                                      <div className="text-[8px] font-bold text-slate-800 mb-1">Inventory Overview</div>
                                      <div className="flex gap-2">
                                        <div className="flex-1 bg-white border border-slate-100 rounded-lg p-2">
                                          <div className="text-[7px] text-slate-400">Total Stock</div>
                                          <div className="text-[10px] font-bold text-slate-800">14.2k</div>
                                        </div>
                                        <div className="flex-1 bg-white border border-slate-100 rounded-lg p-2">
                                          <div className="text-[7px] text-slate-400">Pending</div>
                                          <div className="text-[10px] font-bold text-slate-800">48</div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* AI Card */}
                                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-2">
                                      <div className="text-[7px] font-bold text-blue-800 mb-1">AI Recommendation</div>
                                      <div className="text-[6px] text-blue-700 leading-tight mb-2">Restock "Zone-B Haptics" predicted to run out in 3 days.</div>
                                      <div className="bg-indigo-600 text-white text-[7px] font-bold py-1.5 rounded-lg text-center">Apply Suggestion</div>
                                    </div>
                                  </div>
                                  {/* Bottom Nav */}
                                  <div className="absolute bottom-0 inset-x-0 h-10 bg-white border-t border-slate-100 flex justify-around items-center px-4">
                                    <div className="text-blue-600"><LayoutDashboard className="w-3 h-3" /></div>
                                    <div className="text-slate-400"><FileText className="w-3 h-3" /></div>
                                    <div className="text-slate-400"><BarChart2 className="w-3 h-3" /></div>
                                    <div className="text-slate-400"><User className="w-3 h-3" /></div>
                                  </div>
                                </div>
                              </div>
                              {/* Hover Overlay */}
                              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 z-10 cursor-pointer" onClick={() => onViewArtifact(proto)}>
                                <button className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-xs shadow-xl flex items-center gap-2">
                                  <ZoomIn className="w-3.5 h-3.5" /> View Fullscreen
                                </button>
                              </div>
                            </div>
                            <h3 className="font-bold text-slate-900 text-base mb-0.5">Mobile: Home Screen</h3>
                            <p className="text-xs text-slate-500 mb-4">Responsive mobile view with scan capabilities.</p>
                            <div className="flex gap-2">
                              <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-blue-200 rounded-lg text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors">
                                <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                              </button>
                              <button onClick={() => onViewArtifact(proto)} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                                <Pencil className="w-3.5 h-3.5" /> Edit
                              </button>
                            </div>
                          </div>

                          {/* Card 2: Desktop */}
                          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col group">
                            <div className="flex-1 bg-slate-50 rounded-xl mb-5 flex items-center justify-center py-8 relative overflow-hidden">
                              {/* Monitor Frame */}
                              <div className="flex flex-col items-center">
                                <div className="w-[320px] h-[200px] bg-slate-800 rounded-lg p-1.5 shadow-2xl relative">
                                  {/* Camera */}
                                  <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-slate-700 rounded-full"></div>
                                  {/* Screen */}
                                  <div className="w-full h-full bg-slate-50 rounded-sm overflow-hidden flex">
                                    {/* Sidebar */}
                                    <div className="w-12 bg-slate-900 p-1.5 flex flex-col items-center gap-1.5">
                                      <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center mb-2">
                                        <Layout className="w-2.5 h-2.5 text-white" />
                                      </div>
                                      <div className="w-4 h-4 bg-slate-800 rounded"></div>
                                      <div className="w-4 h-4 bg-slate-800 rounded"></div>
                                      <div className="w-4 h-4 bg-slate-800 rounded"></div>
                                      <div className="w-4 h-4 bg-slate-800 rounded"></div>
                                    </div>
                                    {/* Main Content */}
                                    <div className="flex-1 p-2 bg-slate-100">
                                      {/* Header */}
                                      <div className="flex justify-between items-center mb-2">
                                        <div className="text-[7px] font-bold text-slate-800">Manager Dashboard</div>
                                        <div className="px-1.5 py-0.5 bg-blue-600 text-white text-[5px] font-bold rounded">+ New Report</div>
                                      </div>
                                      {/* Metric Cards */}
                                      <div className="grid grid-cols-4 gap-1 mb-2">
                                        <div className="bg-white p-1 rounded border border-slate-200">
                                          <div className="text-[5px] text-slate-500 uppercase">Value</div>
                                          <div className="text-[8px] font-bold text-slate-800">$1.2M</div>
                                          <div className="text-[4px] text-green-600">+12.5%</div>
                                        </div>
                                        <div className="bg-white p-1 rounded border border-slate-200">
                                          <div className="text-[5px] text-slate-500 uppercase">Low Stock</div>
                                          <div className="text-[8px] font-bold text-slate-800">42</div>
                                          <div className="text-[4px] text-red-500">8 critical</div>
                                        </div>
                                        <div className="bg-white p-1 rounded border border-slate-200">
                                          <div className="text-[5px] text-slate-500 uppercase">Utilization</div>
                                          <div className="text-[8px] font-bold text-slate-800">84%</div>
                                          <div className="w-full h-0.5 bg-slate-200 rounded mt-0.5"><div className="w-[84%] h-full bg-blue-600 rounded"></div></div>
                                        </div>
                                        <div className="bg-white p-1 rounded border border-slate-200">
                                          <div className="text-[5px] text-slate-500 uppercase">Pick Time</div>
                                          <div className="text-[8px] font-bold text-slate-800">1.4m</div>
                                          <div className="text-[4px] text-green-600">-0.3m</div>
                                        </div>
                                      </div>
                                      {/* Chart & Pie */}
                                      <div className="flex gap-1">
                                        <div className="flex-[2] bg-white p-1.5 rounded border border-slate-200 h-16">
                                          <div className="text-[6px] font-bold text-slate-700 mb-1">Inventory Trends</div>
                                          <svg className="w-full h-8" viewBox="0 0 100 30">
                                            <path d="M0,25 Q15,22 30,18 T60,12 T100,8" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
                                            <circle cx="30" cy="18" r="2" fill="#3b82f6" />
                                            <circle cx="100" cy="8" r="2" fill="#3b82f6" />
                                          </svg>
                                        </div>
                                        <div className="flex-1 bg-white p-1.5 rounded border border-slate-200 h-16 flex flex-col items-center justify-center">
                                          <div className="w-10 h-10 rounded-full border-4 border-blue-500 border-t-green-500 border-l-amber-500 flex items-center justify-center">
                                            <span className="text-[6px] font-bold text-slate-700">14.2k</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* AI Card */}
                                    <div className="w-16 bg-blue-600 p-1.5 flex flex-col">
                                      <div className="text-[5px] text-blue-100 font-bold mb-1">AI Insight</div>
                                      <div className="text-[4px] text-white/80 leading-tight flex-1">"Re-route 400 units of SKU-102 to Zone C..."</div>
                                      <div className="bg-white text-blue-600 text-[5px] font-bold py-0.5 rounded text-center mt-1">Apply</div>
                                    </div>
                                  </div>
                                </div>
                                {/* Stand */}
                                <div className="w-10 h-6 bg-gradient-to-b from-slate-400 to-slate-300 rounded-b-lg"></div>
                                <div className="w-20 h-1.5 bg-gradient-to-b from-slate-400 to-slate-300 rounded-full shadow-md"></div>
                              </div>
                              {/* Hover Overlay */}
                              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 z-10 cursor-pointer" onClick={() => onViewArtifact(proto)}>
                                <button className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-xs shadow-xl flex items-center gap-2">
                                  <ZoomIn className="w-3.5 h-3.5" /> View Fullscreen
                                </button>
                              </div>
                            </div>
                            <h3 className="font-bold text-slate-900 text-base mb-0.5">Desktop: Manager Portal</h3>
                            <p className="text-xs text-slate-500 mb-4">Complete dashboard with analytics and inventory.</p>
                            <div className="flex gap-2">
                              <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-blue-200 rounded-lg text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors">
                                <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                              </button>
                              <button onClick={() => onViewArtifact(proto)} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                                <Pencil className="w-3.5 h-3.5" /> Edit
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                })()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Activity Log Component ---
interface ActivityLog {
  id: string;
  actor: 'human' | 'ai' | 'system';
  actorName: string;
  action: string;
  objectName: string;
  timestamp: string;
  group: 'Today' | 'Yesterday' | 'Last Week';
  details?: string;
  version?: string;
}

const ProjectActivityBoard = ({ project }: { project: Project }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  // Dynamic Activity Generation based on Project State
  const activities = useMemo(() => {
    const logs: ActivityLog[] = [];

    // Common: System Creation
    logs.push({
      id: 'sys-1',
      actor: 'system',
      actorName: 'System',
      action: 'Project Created',
      objectName: project.name,
      timestamp: project.id === '1' ? '1 week ago' : '3 days ago',
      group: 'Yesterday' // Simplified for demo
    });

    // Project Specific Mocks
    if (project.id === '1') { // HealthGuard
      logs.push({ id: 'a-1', actor: 'ai', actorName: 'Evoq Requirements AI', action: 'Generated 6 User Stories', objectName: 'Stories: Alert Logic', timestamp: '2h ago', group: 'Today', details: 'Expanded coverage to include edge cases.' });
      logs.push({ id: 'h-1', actor: 'human', actorName: 'Lisa Wong', action: 'Updated Context', objectName: 'Hue_Specs_v2.pdf', timestamp: '4h ago', group: 'Today', details: 'Added latency benchmarks.' });
    }
    else if (project.id === '2') {
      logs.push({ id: 'h-2', actor: 'human', actorName: 'Alex Morgan', action: 'Drafted PRD', objectName: 'PRD: Inventory AI', timestamp: '5h ago', group: 'Today', details: 'Initial requirements for haptics.' });
      logs.push({ id: 'h-3', actor: 'human', actorName: 'Alex Morgan', action: 'Created Epic', objectName: 'Restock Workflow', timestamp: '1d ago', group: 'Yesterday' });
    }
    else if (project.id === '3') { // GridSmart
      logs.push({ id: 'h-4', actor: 'human', actorName: 'Data Team', action: 'Uploaded Report', objectName: 'Algo_Efficiency.pdf', timestamp: '2d ago', group: 'Yesterday' });
    }
    else if (project.id === '4') { // FinStream
      logs.push({ id: 'a-2', actor: 'ai', actorName: 'Evoq Requirements AI', action: 'Generated Gherkin', objectName: 'Stories: Price Alerts', timestamp: '1d ago', group: 'Yesterday', details: 'Added regulatory compliance tags.' });
      logs.push({ id: 'h-5', actor: 'human', actorName: 'Sarah Jenkins', action: 'Approved BRD', objectName: 'Market Overlay', timestamp: '2d ago', group: 'Yesterday' });
    }

    // Sort by "time" (mock logic: put Today first)
    return logs.sort((a, b) => {
      const order: { [key: string]: number } = { 'Today': 0, 'Yesterday': 1, 'Last Week': 2 };
      return (order[a.group] || 99) - (order[b.group] || 99);
    });
  }, [project.id, project.name]);

  const toggleItem = (id: string) => {
    const newSet = new Set(expandedItems);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedItems(newSet);
  };

  const groupedActivity = {
    Today: activities.filter(a => a.group === 'Today'),
    Yesterday: activities.filter(a => a.group === 'Yesterday'),
  };

  // Filter out empty groups
  const nonEmptyGroups = (Object.keys(groupedActivity) as Array<keyof typeof groupedActivity>).filter(k => groupedActivity[k].length > 0);
  const totalToday = groupedActivity['Today'].length;

  if (!isExpanded) {
    return (
      <div
        onClick={() => setIsExpanded(true)}
        className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-between group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Project Pulse</h3>
            <p className="text-xs text-slate-500">{totalToday > 0 ? `${totalToday} new updates today` : 'No updates today'}</p>
          </div>
        </div>
        <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-slate-600" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all">
      {/* Header */}
      <div
        onClick={() => setIsExpanded(false)}
        className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 cursor-pointer hover:bg-slate-100/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-500" />
          <h3 className="font-bold text-slate-800 text-sm">Project Pulse</h3>
        </div>
        <ChevronUp className="w-4 h-4 text-slate-400" />
      </div>

      {/* Timeline Body */}
      <div className="p-4 relative">
        {/* Vertical Guide Line */}
        <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-slate-100 mb-6"></div>

        {nonEmptyGroups.map(group => (
          <div key={group} className="mb-6 last:mb-0 relative z-10">
            <div className="sticky top-0 bg-white/90 backdrop-blur-sm z-10 py-1 mb-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">{group}</span>
            </div>

            <div className="space-y-4 pl-1">
              {groupedActivity[group].map(item => (
                <div key={item.id} className="group">
                  <div className="flex gap-3 items-start">
                    {/* Actor Icon Node */}
                    <div className="relative shrink-0 mt-0.5">
                      <div className={`w-6 h-6 rounded-full border-2 border-white shadow-sm flex items-center justify-center relative z-10 
                                ${item.actor === 'ai' ? 'bg-gradient-to-br from-purple-100 to-blue-100 text-purple-600' :
                          item.actor === 'human' ? 'bg-amber-100 text-amber-600' :
                            'bg-slate-100 text-slate-500'}`}>
                        {item.actor === 'ai' ? <Sparkles className="w-3 h-3" /> :
                          item.actor === 'human' ? <User className="w-3 h-3" /> :
                            <Database className="w-3 h-3" />}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div
                        onClick={() => toggleItem(item.id)}
                        className="flex items-baseline justify-between cursor-pointer hover:bg-slate-50 -ml-2 -my-1 p-2 py-1 rounded-lg transition-colors"
                      >
                        <div className="text-sm truncate pr-2">
                          <span className="font-bold text-slate-900 mr-1">{item.actorName}</span>
                          <span className="text-slate-600">{item.action}</span> <span className="font-medium text-slate-800">{item.objectName}</span>
                        </div>
                        <span className="font-mono text-[10px] text-slate-400 shrink-0">{item.timestamp}</span>
                      </div>

                      {/* Expanded Drawer (Diff) */}
                      {expandedItems.has(item.id) && item.details && (
                        <div className="mt-2 text-xs bg-slate-50 rounded-md border border-slate-100 p-3 animate-in fade-in slide-in-from-top-1">
                          <div className="flex gap-2 mb-2">
                            <span className="bg-green-100 text-green-700 font-mono px-1 rounded text-[10px]">ADD</span>
                            <span className="text-slate-600">{item.details}</span>
                          </div>
                          {item.version && (
                            <div className="flex items-center justify-between pt-2 border-t border-slate-200/50">
                              <span className="bg-slate-200 text-slate-600 px-1.5 rounded text-[10px] font-bold">{item.version}</span>
                              <button className="text-[10px] text-blue-600 hover:underline flex items-center gap-1">
                                <RotateCcw className="w-3 h-3" /> Revert
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 4. Generate Artifact View (Wizard)
// 4. Proactive Chat Workspace (Refactored CreateArtifact)
const CreateArtifact = ({
  project,
  onCancel,
  onSuccess
}: {
  project: Project,
  onCancel: () => void,
  onSuccess: (artifact: Artifact) => void
}) => {
  const [artifactType, setArtifactType] = useState<ArtifactType>(ArtifactType.PRD);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai', content: string, type?: string }>>([]);
  const [inputValue, setInputValue] = useState('');
  const [mode, setMode] = useState<'auto' | 'ask' | 'plan' | 'think'>('auto');
  const [isAnalyzerActive, setIsAnalyzerActive] = useState<{ active: boolean, text: string }>({ active: false, text: '' });
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Jira Integration State
  const [isJiraModalOpen, setIsJiraModalOpen] = useState(false);
  const [isSyncedToJira, setIsSyncedToJira] = useState(false);
  const investScore = 88; // Derived context

  const selectedDocs = useMemo(() => project.documents.filter(d => d.isSelected), [project.documents]);

  // Proactive Context Analysis on Mount or Type Change
  useEffect(() => {
    setIsTyping(true);
    const docNames = selectedDocs.map(d => `'${d.name}'`).slice(0, 2).join(' and ');
    const docCount = selectedDocs.length;

    // Simulate initial analysis delay
    const timer = setTimeout(() => {
      let initialMsg = '';
      if (docCount > 0) {
        initialMsg = `I've loaded your context documents (${docNames}${docCount > 2 ? ` +${docCount - 2} more` : ''}). Since we are building a **${artifactType}**, I notice the 'Beacon Map' mentions connection issues in Zone 2. Should we plan for offline support first?`;
      } else {
        initialMsg = `I'm ready to help you draft a **${artifactType}**. I don't see any context documents selected, so we'll start from scratch. What is the primary goal of this ${artifactType}?`;
      }
      setMessages([{ role: 'ai', content: initialMsg }]);
      setIsTyping(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [artifactType, selectedDocs]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isAnalyzerActive]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userText }]);

    // Auto-Router Logic
    let activeMode = mode;
    if (mode === 'auto') {
      setIsAnalyzerActive({ active: true, text: 'Auto-detecting intent...' });
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate routing delay

      // Simple heuristic for demo purposes
      if (userText.length < 20 && (userText.toLowerCase().includes('start') || userText.toLowerCase().includes('yes'))) {
        activeMode = 'ask';
      } else if (userText.toLowerCase().includes('section') || userText.toLowerCase().includes('outline')) {
        activeMode = 'plan';
      } else {
        activeMode = 'think';
      }

      setIsAnalyzerActive({ active: true, text: `Switching to [${activeMode.toUpperCase()}] mode...` });
      await new Promise(resolve => setTimeout(resolve, 800)); // Show the switch
      setIsAnalyzerActive({ active: false, text: '' });
    }

    setIsTyping(true);

    // Simulate AI Response based on mode
    // Real API Call
    // Mock Simulation Logic (No API)
    setTimeout(() => {
      let aiResponseText = '';

      // Hardcoded flow for the demo
      if (userText.includes("Feature A") || userText.includes("Haptics")) {
        aiResponseText = "That's a great start. To ensure the acceptance criteria is precise: \n\n**For the 'Zone 2' signal loss, should we treat this as a silent failure (no haptics) or an active 'searching for signal' LED pulse pattern?**";

      } else if (userText.toLowerCase().includes("searching") || userText.toLowerCase().includes("pulse")) {
        aiResponseText = `Understood. I'll define the "Searching Pattern" as a fallback state.

Here are the generated **User Stories** for the **Smart Restock Workflow** Epic:

### Story 1: Guided Pick List Routing
**As a** Stocker,
**I want** the app to sort my pick list by aisle location,
**So that** I don't walk back and forth unnecessarily.

\`\`\`
Scenario: Optimal Route Generation
  Given I have a pick list with 10 items
  And the warehouse map is loaded
  When I start picking
  Then the app should display the items in an optimized sequence
  And highlight the next best aisle on the map
\`\`\`

### Story 2: Haptic Scan Confirmation
**As a** Stocker,
**I want** the scanner to vibrate when I scan the correct SKU,
**So that** I know I'm right without looking at the screen.

\`\`\`
Scenario: Correct Item Scanned
  Given I am scanning an item for a pick list
  When the scanned SKU matches the expected SKU
  Then the scanner should provide a "Success Pulse" haptic feedback
  And the item should be marked as picked in the app
\`\`\`

### Story 3: Error Buzz for Wrong Bin
**As a** Stocker,
**I want** a "Error Buzz" if I put an item in the wrong bin,
**So that** I can correct my mistake immediately.

\`\`\`
Scenario: Incorrect Bin Placement
  Given I am placing an item into a bin
  And the bin's location ID does not match the item's designated bin
  When I attempt to confirm placement
  Then the scanner should provide a "Error Buzz" haptic feedback
  And the app should display a "Wrong Bin" warning
\`\`\`

### Story 4: Predictive Out-of-Stock Alert
**As a** Warehouse Manager,
**I want** to receive an alert when an item is predicted to go out of stock within 24 hours,
**So that** I can proactively order more inventory.

\`\`\`
Scenario: Low Stock Prediction
  Given the AI model predicts stock levels will drop below reorder point
  When the prediction confidence is high (>90%)
  Then the Warehouse Manager should receive an email notification
  And the item should appear on the "Urgent Restock" dashboard
\`\`\`

### Story 5: Dynamic Shelf Location Suggestion
**As a** Stocker,
**I want** the app to suggest an empty shelf location for new inventory,
**So that** I don't have to search for space.

\`\`\`
Scenario: New Inventory Placement
  Given I have new inventory to put away
  When I scan the item
  Then the app should suggest the nearest available empty shelf location
  And update the item's location in the inventory system
\`\`\`

### Story 6: Voice Command for Hands-Free Operation
**As a** Stocker,
**I want** to use voice commands to confirm actions,
**So that** I can keep my hands free for handling items.

\`\`\`
Scenario: Voice Confirmation
  Given I have just placed an item
  When I say "Confirm Placement"
  Then the app should register the action
  And move to the next task without requiring a tap
\`\`\`

Shall we move on to the AR module requirements?`;
      } else {
        // Default generic response if they go off script
        aiResponseText = "I see. Let's continue refining that requirements document based on the narrative guidelines.";
      }

      setMessages(prev => [...prev, { role: 'ai', content: aiResponseText }]);
      setIsTyping(false);
    }, 1500);
  };

  // View Mode State: 'chat' or 'split'
  const [viewMode, setViewMode] = useState<'chat' | 'split'>('chat');
  const [docContent, setDocContent] = useState('');
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleDetailedGeneration = async () => {
    // Switch to Split View
    setIsAnalyzerActive({ active: true, text: 'Preparing Draft...' });

    // Simulate document construction from chat
    setTimeout(() => {
      setIsAnalyzerActive({ active: false, text: '' });
      setViewMode('split');

      // Construct a mock document based on the chat
      setDocContent(`# ${project.name}: ${artifactType}
\n**Project Phase:** Concept / Definition
**Last Updated:** ${new Date().toLocaleDateString()}
**Generated By:** Evoq Requirements AI
**Date:** ${new Date().toLocaleDateString()}
**Version:** 1.0

This document outlines the requirements for ${artifactType} related to the "Smart Restock" workflow and associated scanner interactions.
\n## 2. Generated User Stories
\n${messages[messages.length - 1]?.content.replace('Shall we move on to the AR module requirements?', '')}
\n## 3. Technical Constraints
*   Must comply with Bluetooth 5.0 Low Energy standards.
*   Latency must be < 200ms for haptic feedback in high-signal zones.
*   Zone 2 dead-zone handling requires purely visual feedback to conserve battery.`);
    }, 1000);
  };

  const handleSaveArtifact = () => {
    const newArtifact: Artifact = {
      id: Math.random().toString(36).substr(2, 9),
      title: `${artifactType}: ${project.name}`,
      type: artifactType,
      content: docContent,
      createdAt: 'Just now',
      lastModified: 'Just now'
    };
    onSuccess(newArtifact);
  };

  return (
    <div className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center ${isFullScreen ? 'p-0' : 'p-4'} transition-all duration-300`}>
      <div className={`bg-white shadow-2xl flex flex-col overflow-hidden border border-slate-200 transition-all duration-300 ${isFullScreen ? 'w-full h-full rounded-none' : 'rounded-2xl w-full max-w-4xl h-[85vh]'}`}>
        {/* 1. Header (Global Controller) */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white z-10 shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              PM Workspace
            </h2>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-500">Artifact Type:</span>
              <select
                value={artifactType}
                onChange={(e) => setArtifactType(e.target.value as ArtifactType)}
                className="text-sm font-bold text-blue-600 bg-blue-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500 py-1 pl-2 pr-8 cursor-pointer hover:bg-blue-100 transition-colors appearance-none"
              >
                {Object.values(ArtifactType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullScreen(!isFullScreen)}
              className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition-colors"
              title={isFullScreen ? "Exit Full Screen" : "Enter Full Screen"}
            >
              {isFullScreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
            <button onClick={onCancel} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* 2. Main Chat Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* LEFT PANEL: Chat Interface */}
          <div className={`flex flex-col bg-slate-50 transition-all duration-500 ease-in-out ${viewMode === 'split' ? 'w-[400px] border-r border-slate-200 shadow-xl z-20' : 'w-full'}`}>
            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
              <div className="space-y-6 max-w-3xl mx-auto">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'ai' ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-md' : 'bg-slate-200 text-slate-600'}`}>
                      {msg.role === 'ai' ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>
                    <div className={`flex flex-col max-w-[90%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'ai' ? 'bg-white text-slate-800 border border-slate-100 rounded-tl-none' : 'bg-blue-600 text-white rounded-tr-none text-white [&_p]:text-white [&_li]:text-white [&_strong]:text-white'}`}>
                        <MarkdownRenderer content={msg.content} />
                      </div>
                    </div>
                  </div>
                ))}

                {isAnalyzerActive.active && (
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-md border border-purple-100 animate-pulse">
                        {isAnalyzerActive.text}
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Footer */}
            <div className="p-6 bg-white border-t border-slate-100">
              <div className="max-w-3xl mx-auto flex flex-col gap-3">
                {viewMode === 'chat' && messages.length > 2 && (
                  <div className="flex justify-center">
                    <button
                      onClick={handleDetailedGeneration}
                      className="text-xs font-bold text-slate-400 hover:text-blue-600 flex items-center gap-1 transition-colors uppercase tracking-wide"
                    >
                      <Save className="w-3 h-3" /> EDIT DRAFT
                    </button>
                  </div>
                )}

                <div className="relative flex items-end gap-2 p-2 bg-slate-50 border border-slate-200 rounded-xl focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all shadow-sm">
                  <div className="flex-1">
                    <textarea
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder={viewMode === 'split' ? "Refine document via chat..." : `Reply to the AI to refine your ${artifactType}...`}
                      className="w-full bg-transparent border-none focus:ring-0 p-2 text-slate-800 placeholder:text-slate-400 resize-none h-14 max-h-32 py-3 text-sm"
                    />
                  </div>

                  {/* Mode Selector */}
                  <div className="flex items-center gap-2 pb-2 pr-2">
                    <div className="relative group">
                      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                        {mode === 'auto' && <Sparkles className="w-3 h-3 text-purple-600" />}
                        {mode === 'ask' && <Search className="w-3 h-3 text-blue-600" />}
                        {mode === 'plan' && <FileText className="w-3 h-3 text-emerald-600" />}
                        {mode === 'think' && <Bot className="w-3 h-3 text-amber-600" />}
                        <span className="uppercase">{mode}</span>
                      </button>

                      {/* Dropdown Menu (Only show in Chat mode or handle positioning differently) */}
                      {viewMode === 'chat' && (
                        <div className="absolute bottom-full right-0 mb-2 w-32 bg-white rounded-lg shadow-xl border border-slate-100 overflow-hidden hidden group-hover:block z-20">
                          <div className="p-1">
                            <button onClick={() => setMode('auto')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded flex items-center gap-2">
                              <Sparkles className="w-3 h-3 text-purple-600" /> Auto
                            </button>
                            <button onClick={() => setMode('ask')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded flex items-center gap-2">
                              <Search className="w-3 h-3 text-blue-600" /> Ask
                            </button>
                            <button onClick={() => setMode('plan')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded flex items-center gap-2">
                              <FileText className="w-3 h-3 text-emerald-600" /> Plan
                            </button>
                            <button onClick={() => setMode('think')} className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded flex items-center gap-2">
                              <Bot className="w-3 h-3 text-amber-600" /> Think
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim() || isTyping || isAnalyzerActive.active}
                      className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-transform active:scale-95"
                    >
                      <ArrowLeft className="w-4 h-4 rotate-90" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Document Editor (Visible only in Split Mode) */}
          {viewMode === 'split' && (
            <div className="flex-1 flex flex-col bg-white animate-in slide-in-from-right duration-500">
              {/* Toolbar */}
              <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                <div className="flex items-center gap-1">
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide mr-3">Draft</span>
                  <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400"><RotateCcw className="w-4 h-4" /></button>
                  <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400"><RotateCw className="w-4 h-4" /></button>
                  <div className="w-px h-4 bg-slate-200 mx-2"></div>
                  <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 font-bold font-serif">B</button>
                  <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 italic font-serif">I</button>
                  <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 underline font-serif">U</button>

                  <div className="ml-4 flex items-center gap-2">
                    <button className="flex items-center gap-1 bg-purple-50 text-purple-600 px-3 py-1 rounded-md text-xs font-bold hover:bg-purple-100 transition-colors">
                      <Sparkles className="w-3 h-3" /> AI Assist
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {!isSyncedToJira ? (
                    <button
                      onClick={() => setIsJiraModalOpen(true)}
                      title={investScore < 70 ? "⚠️ Story needs refinement before syncing." : "Push to Jira"}
                      className="flex items-center px-3 py-1.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors mr-1"
                    >
                      <Share className="w-3 h-3 mr-2 text-blue-600" /> Push to Jira
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 mr-4 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                      <a href="#" className="text-xs font-bold text-blue-700 hover:underline">
                        Linked: FIN-429
                      </a>
                    </div>
                  )}

                  <span className="text-xs text-slate-400 font-medium">Saved just now</span>
                  <button
                    onClick={handleSaveArtifact}
                    className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 shadow-sm shadow-blue-200 transition-transform active:scale-95"
                  >
                    Save
                  </button>
                </div>
              </div>

              {/* Document Canvas */}
              <div className="flex-1 overflow-y-auto bg-slate-50/50 p-8 flex justify-center scroll-smooth">
                <div className="bg-white shadow-lg shadow-slate-200/50 border border-slate-200 w-full max-w-3xl min-h-[800px] p-12 relative animate-in fade-in zoom-in-95 duration-500">
                  {/* Metadata Header */}
                  <div className="mb-8 pb-6 border-b border-slate-100">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{project.name}</h1>
                    <h2 className="text-xl text-slate-700 mb-4 font-medium">{artifactType}</h2>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Last updated by Evoq AI
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> v1.2 Generated
                      </div>
                      {isSyncedToJira && (
                        <div className="flex items-center gap-1 ml-2">
                          <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-200">JIRA</span>
                        </div>
                      )}
                      {isSyncedToJira && (
                        <div className="flex items-center gap-1 ml-2">
                          <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-200">JIRA</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* INVEST Score Widget (New Addition) */}
                  {artifactType === ArtifactType.USER_STORY && (
                    <div className="mb-8 bg-amber-50 rounded-xl border border-amber-100 p-6 flex flex-col md:flex-row gap-6 items-center">
                      {/* Score Circle */}
                      <div className="flex flex-col items-center">
                        <div className="relative w-20 h-20 flex items-center justify-center">
                          <svg className="w-full h-full -rotate-90">
                            <circle cx="40" cy="40" r="36" fill="none" stroke="#fcd34d" strokeWidth="8" className="opacity-30" />
                            <circle cx="40" cy="40" r="36" fill="none" stroke="#d97706" strokeWidth="8"
                              strokeDasharray={`${2 * Math.PI * 36}`}
                              strokeDashoffset={`${2 * Math.PI * 36 * (1 - 0.88)}`}
                              className="scale-100 transition-all duration-1000 ease-out" />
                          </svg>
                          <span className="absolute text-xl font-bold text-amber-900">88%</span>
                        </div>
                        <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide mt-2">
                          Needs Refinement
                        </span>
                      </div>

                      {/* Radar Chart Small */}
                      <div className="relative w-24 h-24 hidden md:block opacity-75">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          {/* Grid */}
                          <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="none" stroke="#d97706" strokeWidth="1" opacity="0.2" />
                          <polygon points="50,20 80,35 80,65 50,80 20,65 20,35" fill="none" stroke="#d97706" strokeWidth="1" opacity="0.2" />
                          {/* Data */}
                          <polygon points="50,15 85,30 80,68 50,85 20,65 15,35" fill="#f59e0b" fillOpacity="0.2" stroke="#d97706" strokeWidth="2" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-amber-800">INVEST</div>
                      </div>

                      {/* Analysis / Integration Pointers */}
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-amber-900 mb-2 flex items-center">
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Quality Gaps Detected
                        </h4>
                        <div className="space-y-2">
                          <div className="flex items-start gap-2 text-xs text-amber-800">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                            <span><strong>Independent:</strong> Dependency on "Identity Service" needs explicit loosely coupled interface definition.</span>
                          </div>
                          <div className="flex items-start gap-2 text-xs text-amber-800">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                            <span><strong>Testable:</strong> Acceptance criteria for "Connection Timeout" is missing specific duration metrics.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* AI Suggestion Card Mock */}
                  <div className="mb-8 bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-blue-700 uppercase mb-1">AI Suggestion</h4>
                      <p className="text-sm text-blue-900 mb-3">Consider adding a section about "Enterprise SSO" as it was mentioned briefly in the meeting notes but not fully detailed.</p>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700 shadow-sm">Apply Suggestion</button>
                        <button className="px-3 py-1 text-blue-600 text-xs font-bold hover:bg-blue-100 rounded">Dismiss</button>
                      </div>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="prose prose-slate max-w-none">
                    <MarkdownRenderer content={docContent} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Jira Sync Modal */}
      {isJiraModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                  <Share className="w-3 h-3 text-white" />
                </div>
                Sync to Jira
              </h3>
              <button onClick={() => setIsJiraModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Select Jira Project</label>
                <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                  <option>HTD - HealthTech Div</option>
                  <option>LGD - Logistics Div</option>
                  <option>FIN - Fintech Div</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Issue Type</label>
                <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                  <option>Story</option>
                  <option>Epic</option>
                  <option>Task</option>
                  <option>Bug</option>
                </select>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <p className="text-xs text-blue-800">
                  This will create a new issue in Jira and link it back to this artifact. Content updates here will be synced automatically.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsJiraModalOpen(false)}
                className="px-4 py-2 text-slate-600 font-bold text-sm hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsSyncedToJira(true);
                  setIsJiraModalOpen(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white font-bold text-sm rounded-lg hover:bg-blue-700 shadow-sm"
              >
                Confirm Sync
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 5. Artifact Editor View
const ArtifactEditor = ({ artifact, onBack }: { artifact: Artifact, onBack: () => void }) => {
  const [content, setContent] = useState(artifact.content);

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      {/* Toolbar */}
      <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-white shrink-0 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors" title="Back to Project">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>

          <div className="flex items-center gap-1">
            <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400"><RotateCcw className="w-4 h-4" /></button>
            <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400"><RotateCw className="w-4 h-4" /></button>
            <div className="w-px h-4 bg-slate-200 mx-2"></div>
            <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 font-bold font-serif">B</button>
            <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 italic font-serif">I</button>
            <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 underline font-serif">U</button>

            <div className="ml-4 flex items-center gap-2">
              <button className="flex items-center gap-1 bg-purple-50 text-purple-600 px-3 py-1 rounded-md text-xs font-bold hover:bg-purple-100 transition-colors">
                <Sparkles className="w-3 h-3" /> AI Assist
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center px-4 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors">
            <Download className="w-3 h-3 mr-2" /> Export
          </button>
          <button className="flex items-center px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 shadow-sm hover:shadow-blue-200 transition-all active:scale-95">
            <Save className="w-3 h-3 mr-2" /> Save
          </button>
          <img src="https://picsum.photos/32/32" className="w-8 h-8 rounded-full ml-2 border border-slate-200" alt="User" />
        </div>
      </div>

      {/* Document Canvas */}
      <div className="flex-1 overflow-y-auto bg-slate-50/50 p-8 flex justify-center scroll-smooth">
        <div className="bg-white shadow-lg shadow-slate-200/50 border border-slate-200 w-full max-w-3xl min-h-[800px] p-12 relative animate-in fade-in zoom-in-95 duration-500">
          {/* Metadata Header */}
          <div className="mb-8 pb-6 border-b border-slate-100">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{artifact.title}</h1>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide">{artifact.type}</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500 text-sm">Generated {artifact.createdAt}</span>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> Last updated by Evoq Requirements AI
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> v1.2 Generated
              </div>
            </div>
          </div>

          {/* Dashboard or AI Suggestion */}
          {artifact.type === ArtifactType.USER_STORY ? (
            (() => {
              const isLighting = artifact.title.includes('Lighting');
              const score = isLighting ? 88 : 98;
              const investScore = isLighting ? "26/30" : "30/30";
              // Colors
              const themeBorder = isLighting ? 'border-amber-200' : 'border-green-200';
              const themeBg = isLighting ? 'bg-amber-50/50' : 'bg-green-50/50';
              const textDark = isLighting ? 'text-amber-900' : 'text-green-800';
              const textLight = isLighting ? 'text-amber-700' : 'text-green-700';
              const bgLight = isLighting ? 'bg-amber-100' : 'bg-green-100';
              const strokeColor = isLighting ? '#d97706' : '#16a34a'; // amber-600 vs green-600
              const strokeBg = isLighting ? '#fef3c7' : '#dcfce7'; // amber-100 vs green-100
              const dashArray = isLighting ? "88, 100" : "98, 100";
              const statusLabel = isLighting ? "Needs Refinement" : "Ready for Dev";
              const checkColor = isLighting ? 'text-amber-600' : 'text-green-600';
              const checkBg = isLighting ? 'bg-amber-100' : 'bg-green-100';

              return (
                <div className={`mb-8 ${themeBg} border ${themeBorder} rounded-xl p-6 flex gap-8 items-center animate-in fade-in slide-in-from-top-4 duration-500`}>
                  {/* Left: Score Badge */}
                  <div className="flex flex-col items-center gap-2 min-w-[120px]">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 36 36">
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={strokeBg} strokeWidth="3" />
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={strokeColor} strokeWidth="3" strokeDasharray={dashArray} />
                      </svg>
                      <span className={`absolute text-xl font-bold ${textDark}`}>{score}%</span>
                    </div>
                    <span className={`text-xs font-bold ${textLight} ${bgLight} px-2 py-0.5 rounded-full uppercase tracking-wide`}>{statusLabel}</span>
                  </div>

                  {/* Divider */}
                  <div className={`w-px h-24 ${isLighting ? 'bg-amber-200' : 'bg-green-200'}`}></div>

                  {/* Center: INVEST Radar */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative w-24 h-24">
                      {/* Background Hexagon (Stroke only) */}
                      <svg viewBox="0 0 100 100" className="w-full h-full opacity-30">
                        <polygon points="50,0 93,25 93,75 50,100 7,75 7,25" fill="none" stroke={strokeColor} strokeWidth="1" />
                        <line x1="50" y1="50" x2="50" y2="0" stroke={strokeColor} strokeWidth="0.5" />
                        <line x1="50" y1="50" x2="93" y2="25" stroke={strokeColor} strokeWidth="0.5" />
                        <line x1="50" y1="50" x2="93" y2="75" stroke={strokeColor} strokeWidth="0.5" />
                        <line x1="50" y1="50" x2="50" y2="100" stroke={strokeColor} strokeWidth="0.5" />
                        <line x1="50" y1="50" x2="7" y2="75" stroke={strokeColor} strokeWidth="0.5" />
                        <line x1="50" y1="50" x2="7" y2="25" stroke={strokeColor} strokeWidth="0.5" />
                      </svg>
                      <svg viewBox="0 0 100 100" className="w-full h-full absolute top-0 left-0">
                        {isLighting ? (
                          // Diminished polygon for 26/30
                          <polygon points="50,15 85,30 85,70 50,90 15,70 15,30" fill={strokeColor} fillOpacity="0.2" stroke={strokeColor} strokeWidth="2" />
                        ) : (
                          <polygon points="50,0 93,25 93,75 50,100 7,75 7,25" fill={strokeColor} fillOpacity="0.2" stroke={strokeColor} strokeWidth="2" />
                        )}
                      </svg>
                    </div>
                    <span className={`text-[10px] font-bold ${textDark} tracking-wider`}>INVEST SCORE: {investScore}</span>
                  </div>

                  {/* Divider */}
                  <div className={`w-px h-24 ${isLighting ? 'bg-amber-200' : 'bg-green-200'}`}></div>

                  {/* Right: Qualitative Checks / Pointers */}
                  <div className="flex-1">
                    {isLighting ? (
                      <>
                        <h4 className="text-xs font-bold text-amber-900 uppercase mb-3 flex items-center gap-2">
                          <AlertTriangle className="w-3 h-3" /> Priority Refinements
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-2.5 text-xs text-amber-900 leading-snug">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                            <span><strong className="text-amber-700">Independent:</strong> decouple "Hue Bridge V2" specific API availability checks.</span>
                          </div>
                          <div className="flex items-start gap-2.5 text-xs text-amber-900 leading-snug">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                            <span><strong className="text-amber-700">Testable:</strong> define max latency (e.g., &lt;200ms) for "Sync" event acceptance criteria.</span>
                          </div>
                          <div className="flex items-start gap-2.5 text-xs text-amber-900 leading-snug">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                            <span><strong className="text-amber-700">Small:</strong> split "Movie Start" trigger logic from general lighting scene configuration.</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <h4 className={`text-xs font-bold ${textDark} uppercase mb-3`}>Qualitative Checks Passed</h4>
                        <div className="space-y-2">
                          <div className={`flex items-center gap-2 text-sm ${textDark.replace('800', '900')}`}>
                            <div className={`w-4 h-4 rounded-full ${checkBg} flex items-center justify-center ${checkColor}`}><Check className="w-3 h-3" /></div>
                            <span className="font-medium">Completeness Verified</span>
                          </div>
                          <div className={`flex items-center gap-2 text-sm ${textDark.replace('800', '900')}`}>
                            <div className={`w-4 h-4 rounded-full ${checkBg} flex items-center justify-center ${checkColor}`}><Check className="w-3 h-3" /></div>
                            <span className="font-medium">No Ambiguity Detected</span>
                          </div>
                          <div className={`flex items-center gap-2 text-sm ${textDark.replace('800', '900')}`}>
                            <div className={`w-4 h-4 rounded-full ${checkBg} flex items-center justify-center ${checkColor}`}><Check className="w-3 h-3" /></div>
                            <span className="font-medium">Feasibility Confirmed</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="mb-8 bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-4">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-blue-700 uppercase mb-1">AI Suggestion</h4>
                <p className="text-sm text-blue-900 mb-3">Consider adding a section about "Enterprise SSO" as it was mentioned briefly in the meeting notes but not fully detailed.</p>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700 shadow-sm">Apply Suggestion</button>
                  <button className="px-3 py-1 text-blue-600 text-xs font-bold hover:bg-blue-100 rounded">Dismiss</button>
                </div>
              </div>
            </div>
          )}

          {/* Content Area */}
          <div className="prose prose-slate max-w-none">
            <MarkdownRenderer content={content} />
          </div>
        </div>
      </div>
    </div>
  );
};

// 5.5 Market Intel View
const MarketIntelView = ({ project, onBack }: { project?: Project, onBack?: () => void }) => {
  const [status, setStatus] = useState<'initial' | 'loading' | 'results'>('initial');
  const [logs, setLogs] = useState<string[]>([]);
  const [focusArea, setFocusArea] = useState('');

  // Animation effect for logs
  useEffect(() => {
    if (status === 'loading') {
      const messages = [
        '> Initializing Agents...',
        '> Scanning Competitive Landscape (Industry Leaders)...',
        '> Analyzing 500+ App Store Reviews...',
        '> Synthesizing Strategic Risks...',
        '> Generating Executive Brief...'
      ];
      let i = 0;
      setLogs([]); // Reset logs when starting loading
      const interval = setInterval(() => {
        if (i < messages.length) {
          setLogs(prev => [...prev, messages[i]]);
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setStatus('results'), 500); // Reduced timeout for faster transition
        }
      }, 800);
      return () => clearInterval(interval);
    }
  }, [status]);

  if (status === 'initial') {
    return (
      <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto text-center px-4 animate-in fade-in zoom-in-95 duration-500">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600 shadow-sm transform hover:scale-110 transition-transform">
          <Globe className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">Validate {project?.name || 'your strategy'} with Deep Research</h1>
        <p className="text-slate-500 mb-8 max-w-lg mx-auto">
          Our AI agents scan thousands of external data points—from competitor features to user reviews—to validate your product decisions.
        </p>

        <div className="w-full max-w-md bg-white p-2 rounded-xl shadow-lg border border-slate-200 flex flex-col gap-2">
          <input
            type="text"
            placeholder="Focus Area (Optional, e.g., 'Gen Z user habits')"
            className="w-full px-4 py-3 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-800 placeholder-slate-400"
            value={focusArea}
            onChange={(e) => setFocusArea(e.target.value)}
          />
          <button
            onClick={() => setStatus('loading')}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> Run Deep Research
          </button>
        </div>
      </div>
    );
  }

  if (status === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto my-12 animate-in fade-in zoom-in-95 duration-500">

        {/* Animated Central Graphic */}
        <div className="relative mb-8">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <Globe className="w-10 h-10" />
          </div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-2">Deploying Research Agents</h2>
        <p className="text-slate-500 mb-8">Scanning unstructured data sources...</p>

        {/* Modern Terminal / Log Window */}
        <div className="w-full bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden font-mono text-sm h-64 flex flex-col">
          <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
            </div>
            <span className="ml-2 text-xs text-slate-400">agent_execution_log</span>
          </div>
          <div className="p-6 flex-1 bg-white space-y-3 overflow-y-auto">
            {logs.map((log, i) => (
              log && ( // Added conditional rendering for log
                <div key={i} className="flex items-start gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
                  <span className="text-blue-500 mt-0.5">❯</span>
                  <span className="text-slate-700">{log.replace('> ', '')}</span>
                </div>
              )
            ))}
            <div className="flex items-center gap-2 text-slate-400 animate-pulse">
              <span className="w-1.5 h-4 bg-blue-500 block"></span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      {/* Header */}
      <div>
        <button onClick={onBack} className="mb-4 text-sm text-slate-500 hover:text-blue-600 flex items-center gap-1 font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Project
        </button>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase mb-4">
          <Sparkles className="w-3 h-3" /> Report generated on Dec 18, 2025
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Deep Research Analysis: Market Trends</h1>
        <p className="text-slate-500 mt-2">Focus: {focusArea || 'User Adoption & Technical Feasibility'}</p>
      </div>

      {/* Top Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Widget A: Radar Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-bold text-slate-900">Competitive Radar Chart</h3>
              <p className="text-xs text-slate-500 uppercase mt-1">Market Position vs. Leaders</p>
            </div>
            {/* Legend */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div> Our Project
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <div className="w-2 h-2 bg-slate-300 rounded-full"></div> Market Leader
              </div>
            </div>
          </div>

          <div className="relative h-64 flex items-center justify-center">
            {/* Simplified Hexagon Radar Implementation */}
            <div className="relative w-64 h-64">
              {/* Axes */}
              <svg viewBox="0 0 100 100" className="w-full h-full opacity-20">
                <polygon points="50,0 93,25 93,75 50,100 7,75 7,25" fill="none" stroke="currentColor" strokeWidth="1" />
                <line x1="50" y1="50" x2="50" y2="0" stroke="currentColor" />
                <line x1="50" y1="50" x2="93" y2="25" stroke="currentColor" />
                <line x1="50" y1="50" x2="93" y2="75" stroke="currentColor" />
                <line x1="50" y1="50" x2="50" y2="100" stroke="currentColor" />
                <line x1="50" y1="50" x2="7" y2="75" stroke="currentColor" />
                <line x1="50" y1="50" x2="7" y2="25" stroke="currentColor" />
              </svg>

              {/* Data: Us (Blue) */}
              <svg viewBox="0 0 100 100" className="w-full h-full absolute top-0 left-0 drop-shadow-md">
                <polygon points="50,10 80,35 85,70 50,90 20,70 20,35" fill="rgb(59, 130, 246)" fillOpacity="0.3" stroke="rgb(59, 130, 246)" strokeWidth="2" />
              </svg>

              {/* Data: Competitor (Gray) */}
              <svg viewBox="0 0 100 100" className="w-full h-full absolute top-0 left-0">
                <polygon points="50,20 70,40 70,60 50,80 30,60 30,40" fill="gray" fillOpacity="0.1" stroke="gray" strokeWidth="2" strokeDasharray="4" />
              </svg>

              {/* Labels */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-6 text-xs font-bold text-slate-600">Innovation</div>
              <div className="absolute top-[25%] right-0 -mr-12 text-xs font-bold text-slate-600">User Rating</div>
              <div className="absolute bottom-[25%] right-0 -mr-12 text-xs font-bold text-slate-600">Tech Feasibility</div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -mb-6 text-xs font-bold text-slate-600">Battery Efficiency</div>
              <div className="absolute bottom-[25%] left-0 -ml-12 text-xs font-bold text-slate-600">Engagement</div>
              <div className="absolute top-[25%] left-0 -ml-12 text-xs font-bold text-slate-600">Monetization</div>
            </div>
          </div>
        </div>

        {/* Widget B: Pain Point Heatmap */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Customer Pain Points Heatmap</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-800 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div> Battery Drain (85% negative sentiment)</span>
              </div>
              <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-800 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-orange-500"></div> Connection Drops (80% negative)</span>
              </div>
              <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-800 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> Content Fatigue (45% negative)</span>
              </div>
              <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Widget C: Strategic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-bold text-slate-500 uppercase">AI Strategic Insights</span>
          </div>
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <p className="text-sm font-bold text-slate-900 leading-snug">Opportunity: <span className="font-normal text-slate-600">Streamline onboarding to reduce time-to-value.</span></p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-bold text-slate-500 uppercase">AI Strategic Insights</span>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
            <p className="text-sm font-bold text-slate-900 leading-snug">Technical Risk: <span className="font-normal text-slate-600">Bluetooth beacon interference in crowded areas requires mitigation.</span></p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-bold text-slate-500 uppercase">AI Strategic Insights</span>
          </div>
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-sm font-bold text-slate-900 leading-snug">Gen Z Trend: <span className="font-normal text-slate-600">High demand for social sharing features within AR experiences.</span></p>
          </div>
        </div>
      </div>

      {/* Widget D: Full Report */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-white flex justify-between items-center cursor-pointer hover:bg-slate-50 transition-colors">
          <div className="flex items-center gap-2">
            <ChevronDown className="w-4 h-4 text-slate-500" />
            <h3 className="font-bold text-slate-900">Executive Report Summary</h3>
          </div>
        </div>
        <div className="p-8 prose prose-slate max-w-none bg-white">
          <h4 className="text-sm font-bold text-slate-900 mt-0">Market Sizing</h4>
          <p className="text-sm text-slate-600 mb-4">
            Market sizing: The addressable market shows strong growth potential, driven by increased adoption of enterprise automation tools.
            <br />
            <span className="text-slate-500">[Source: Gartner 2025 Tech Report]</span>
          </p>

          <h4 className="text-sm font-bold text-slate-900">Competitor Breakdown</h4>
          <p className="text-sm text-slate-600 mb-0">
            Competitor Breakdown: Explaant the proeident; reol repon from than using askors. High demand for social sharing features within AR experiences.
            <br />
            - Market Risk: The movement trianwarons AR electriolog content-ement, -reodt, calcher ethons and use inits litm: parks.
            <br />
            <span className="text-slate-500">[Source: TechCrunch 2024 AR Report] Competitions, Structanoity [Source: TechCrunch 2024 AR Report]</span>
          </p>
        </div>
      </div>

    </div>
  );
};

// 6. Templates View
const TemplatesView = ({ onViewTemplate }: { onViewTemplate: (t: any) => void }) => {
  const [filter, setFilter] = useState('All');
  const [editingTemplate, setEditingTemplate] = useState<any>(null);

  const filters = ['All', 'Strategy', 'Agile', 'Research', 'My Templates'];

  // Enhanced Template Cards with mock metadata
  const renderTemplateCard = (t: any, i: number) => {
    // Mock metadata logic
    const isOfficial = i < 3;
    const usageCount = 120 + (i * 45);
    const category = i === 0 ? 'Strategy' : i === 1 ? 'Product' : 'Agile';

    if (filter !== 'All' && filter !== category && filter !== 'My Templates') return null;

    return (
      <div
        key={i}
        className="group relative bg-white rounded-xl border border-slate-200 hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
        onClick={() => onViewTemplate(t)}
      >
        {/* Top: Preview Thumbnail */}
        <div className="h-32 bg-slate-100 relative p-4 overflow-hidden border-b border-slate-100 group-hover:bg-indigo-50/30 transition-colors">
          {/* Abstract Skeleton */}
          <div className="w-full h-2 bg-slate-200 rounded mb-2"></div>
          <div className="w-2/3 h-2 bg-slate-200 rounded mb-4"></div>
          <div className="w-full h-1 bg-slate-200 rounded mb-1 opacity-50"></div>
          <div className="w-full h-1 bg-slate-200 rounded mb-1 opacity-50"></div>
          <div className="w-3/4 h-1 bg-slate-200 rounded mb-1 opacity-50"></div>

          <div className={`absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${isOfficial ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>
            {isOfficial ? 'Official' : 'Draft'}
          </div>
        </div>

        {/* Middle: Content */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-bold text-slate-900 mb-1">{t.title}</h3>
          <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">{t.desc}</p>

          <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-50">
            <span className="text-[10px] font-medium text-slate-400">Used {usageCount} times</span>
            <div className="flex -space-x-1.5">
              <img src={`https://picsum.photos/32/32?random=${i}`} className="w-5 h-5 rounded-full border border-white" alt="" />
              <div className="w-5 h-5 rounded-full bg-slate-100 border border-white flex items-center justify-center text-[8px] font-bold text-slate-500">+12</div>
            </div>
          </div>
        </div>

        {/* Hover Action Menu */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all">
          <div className="relative group/menu">
            <button className="p-1.5 bg-white/90 backdrop-blur rounded-lg border border-slate-200 shadow-sm hover:bg-white text-slate-600" onClick={(e) => { e.stopPropagation(); /* Menu logic */ }}>
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {/* Simple Dropdown Mockup */}
            <div className="hidden group-hover/menu:block absolute right-0 top-full mt-1 w-32 bg-white rounded-lg shadow-xl border border-slate-100 py-1 z-10 animate-in fade-in zoom-in-95">
              <button
                onClick={(e) => { e.stopPropagation(); setEditingTemplate(t); }}
                className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
              >
                <Pencil className="w-3 h-3" /> Edit
              </button>
              <button
                onClick={(e) => e.stopPropagation()}
                className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
              >
                <Copy className="w-3 h-3" /> Duplicate
              </button>
              <button
                onClick={(e) => e.stopPropagation()}
                className="w-full text-left px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash className="w-3 h-3" /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* 1. Header Section */}
      <div className="px-8 py-6 bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Template Library</h1>
            <p className="text-slate-500 text-sm mt-1">Standardize your documentation with AI-enhanced structures.</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md shadow-indigo-200 flex items-center transition-all active:scale-95">
            <Upload className="w-4 h-4 mr-2" /> Upload New Template
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 max-w-lg w-full">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search templates..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 text-slate-900 outline-none"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${filter === f ? 'bg-slate-900 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Grid Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          {/* AI Builder Hero Card */}
          {(filter === 'All') && (
            <div
              className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-xl shadow-indigo-200 cursor-pointer hover:scale-[1.02] transition-transform flex flex-col justify-between h-full min-h-[220px] relative overflow-hidden"
              onClick={() => {/* AI Builder Logic */ }}
            >
              <div className="absolute top-0 right-0 p-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div>
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 border border-white/30">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Generate with AI</h3>
                <p className="text-indigo-100 text-sm leading-relaxed">Describe your workflow, and I'll build a custom template structure for you.</p>
              </div>
              <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-wider text-white/90">
                Try Magic Builder <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          )}

          {/* Template Cards */}
          {TEMPLATE_DATA.map((t, i) => renderTemplateCard(t, i))}
        </div>
      </div>

      {/* 3. Edit Drawer (Slide-over) */}
      <div className={`fixed inset-y-0 right-0 w-[400px] bg-white shadow-2xl transform transition-transform duration-300 z-50 ${editingTemplate ? 'translate-x-0' : 'translate-x-full'}`}>
        {editingTemplate && (
          <div className="h-full flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-bold text-slate-800">Edit Template</h3>
              <button onClick={() => setEditingTemplate(null)} className="p-2 hover:bg-slate-200 rounded-full text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Template Name</label>
                <input type="text" defaultValue={editingTemplate.title} className="w-full p-2.5 border border-slate-200 rounded-lg font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Description</label>
                <textarea defaultValue={editingTemplate.desc} className="w-full p-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 h-20 resize-none focus:ring-2 focus:ring-indigo-500/20 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Structure Preview</label>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs font-mono text-slate-600 whitespace-pre-wrap h-[300px] overflow-y-auto">
                  {editingTemplate.content}
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 bg-white">
              <button onClick={() => setEditingTemplate(null)} className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors shadow-sm">
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop for Drawer */}
      {editingTemplate && (
        <div className="fixed inset-0 bg-black/20 z-40 backdrop-blur-sm" onClick={() => setEditingTemplate(null)}></div>
      )}
    </div>
  );
};

// 7. Settings View
const SettingsView = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [aiTone, setAiTone] = useState('Professional');
  const [ssoEnabled, setSsoEnabled] = useState(false);

  // Mock function for Building Icon since it might not be imported or available with that name
  // Re-using Castle as "Building/Org" representation if Building not found
  const BuildingIcon = Castle;

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'org', label: 'Organization', icon: BuildingIcon }, // Using Castle/Building
    { id: 'integrations', label: 'Integrations', icon: Link },
    { id: 'ai', label: 'AI Persona', icon: Bot },
  ];

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Header */}
      <div className="px-8 py-8 bg-white border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900">Settings & Configuration</h1>
        <p className="text-slate-500 mt-1">Manage your workspace, integrations, and AI behavior.</p>
      </div>

      <div className="flex-1 overflow-hidden flex">
        {/* Sidebar Tabs */}
        <div className="w-64 bg-white border-r border-slate-200 py-6 overflow-y-auto">
          <div className="px-4 space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === tab.id ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <tab.icon className={`w-5 h-5 mr-3 ${activeTab === tab.id ? 'text-blue-600' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-8 px-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Account</h4>
            <div className="flex items-center gap-3 mb-6">
              <img src="https://picsum.photos/64/64" className="w-10 h-10 rounded-full border border-slate-200" alt="Profile" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">Alex Morgan</p>
                <p className="text-xs text-slate-500 truncate">alex.morgan@evoq.io</p>
              </div>
            </div>
            <button className="w-full py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              Manage Profile
            </button>
            <button className="w-full mt-3 py-2 text-red-600 text-xs font-bold hover:bg-red-50 rounded-lg transition-colors flex items-center justify-center">
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* --- GENERAL TAB --- */}
            {activeTab === 'general' && (
              <>
                <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                    <Sliders className="w-5 h-5 mr-2 text-slate-400" /> Interface Preferences
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                      <div>
                        <p className="font-medium text-slate-900">Theme</p>
                        <p className="text-sm text-slate-500">Choose your interface appearance.</p>
                      </div>
                      <div className="flex bg-slate-100 p-1 rounded-lg">
                        <button className="px-4 py-1.5 bg-white text-slate-900 rounded-md shadow-sm text-sm font-medium">Light</button>
                        <button className="px-4 py-1.5 text-slate-500 hover:text-slate-700 text-sm font-medium">Dark</button>
                        <button className="px-4 py-1.5 text-slate-500 hover:text-slate-700 text-sm font-medium">Auto</button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-slate-900">Email Notifications</p>
                        <p className="text-sm text-slate-500">Receive summaries of AI activity.</p>
                      </div>
                      <button
                        className="w-11 h-6 bg-blue-600 rounded-full relative transition-colors"
                        role="switch"
                        aria-checked="true"
                      >
                        <span className="block w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-transform"></span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* --- ORGANIZATION TAB --- */}
            {activeTab === 'org' && (
              <>
                <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                    <Castle className="w-5 h-5 mr-2 text-slate-400" /> Workspace Settings
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Workspace Name</label>
                      <input type="text" defaultValue="Acme Corp Product Team" className="w-full px-4 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Domain</label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 text-slate-500 text-sm">evoq.io/</span>
                        <input type="text" defaultValue="acme-prod" className="flex-1 px-4 py-2 border border-slate-300 rounded-r-lg text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>

                  <div className="py-6 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-medium text-slate-900">Single Sign-On (SSO)</p>
                        <p className="text-sm text-slate-500">Enforce SAML authentication for all members.</p>
                      </div>
                      <button
                        onClick={() => setSsoEnabled(!ssoEnabled)}
                        className={`w-11 h-6 rounded-full relative transition-colors ${ssoEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
                      >
                        <span className={`block w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${ssoEnabled ? 'right-1' : 'left-1'}`}></span>
                      </button>
                    </div>

                    {ssoEnabled && (
                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm">
                        <div className="flex items-center gap-2 text-blue-700 font-bold mb-2">
                          <Key className="w-4 h-4" /> Provider Configuration
                        </div>
                        <p className="text-slate-600 mb-3">Copy these values to your Identity Provider (Okta, Azure AD).</p>
                        <div className="grid grid-cols-1 gap-3">
                          <div className="flex gap-2 items-center">
                            <div className="flex-1 bg-white border border-slate-200 px-3 py-1.5 rounded text-slate-500 font-mono text-xs truncate">https://api.evoq.io/sso/saml/acs/12940</div>
                            <button className="text-blue-600 hover:text-blue-800 text-xs font-bold">Copy</button>
                          </div>
                          <div className="flex gap-2 items-center">
                            <div className="flex-1 bg-white border border-slate-200 px-3 py-1.5 rounded text-slate-500 font-mono text-xs truncate">urn:evoq:sp:12940</div>
                            <button className="text-blue-600 hover:text-blue-800 text-xs font-bold">Copy</button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold text-slate-900 flex items-center">
                      <User className="w-5 h-5 mr-2 text-slate-400" /> Team Members (4/10)
                    </h2>
                    <button className="flex items-center px-3 py-1.5 border border-slate-300 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50">
                      <UserPlus className="w-4 h-4 mr-2" /> Invite
                    </button>
                  </div>

                  <div className="overflow-hidden rounded-lg border border-slate-200">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3">User</th>
                          <th className="px-4 py-3">Role</th>
                          <th className="px-4 py-3">Last Active</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[1, 2, 3].map(i => (
                          <tr key={i} className="bg-white hover:bg-slate-50">
                            <td className="px-4 py-3 font-medium text-slate-900 flex items-center gap-2">
                              <img src={`https://picsum.photos/32/32?random=${i + 10}`} className="w-6 h-6 rounded-full" />
                              {['Sarah Jenkins', 'Marcus Chen', 'Lisa Wong'][i - 1]}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {['Admin', 'Editor', 'Viewer'][i - 1]}
                            </td>
                            <td className="px-4 py-3 text-slate-500">
                              {['2m ago', '1d ago', '3d ago'][i - 1]}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button className="text-slate-400 hover:text-blue-600"><Settings className="w-4 h-4" /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* --- INTEGRATIONS TAB --- */}
            {activeTab === 'integrations' && (
              <>
                <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center">
                    <Link className="w-5 h-5 mr-2 text-slate-400" /> Connected Apps
                  </h2>
                  <p className="text-slate-500 text-sm mb-6">Connect EVOQ with your existing toolchain.</p>

                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Jira Card */}
                    <div className="border border-slate-200 rounded-xl p-5 flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#0052CC] rounded-lg flex items-center justify-center text-white shrink-0">
                        <Trello className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900">Jira Software</h4>
                        <div className="flex items-center gap-2 mt-1 mb-3">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                          <span className="text-xs font-medium text-emerald-700">Connected</span>
                        </div>
                        <p className="text-xs text-slate-500 mb-3">Syncing artifacts to Project <span className="font-mono bg-slate-100 px-1 rounded">PROD-1</span></p>
                        <button className="text-xs font-bold text-slate-600 border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-50">Configure</button>
                      </div>
                    </div>

                    {/* Confluence Card */}
                    <div className="border border-slate-200 rounded-xl p-5 flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#172B4D] rounded-lg flex items-center justify-center text-white shrink-0">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900">Confluence</h4>
                        <div className="flex items-center gap-2 mt-1 mb-3">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                          <span className="text-xs font-medium text-emerald-700">Connected</span>
                        </div>
                        <button className="text-xs font-bold text-slate-600 border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-50">Configure</button>
                      </div>
                    </div>

                    {/* GitHub Card */}
                    <div className="border border-slate-200 rounded-xl p-5 flex items-start gap-4 opacity-75">
                      <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-white shrink-0">
                        {/* GitHub Mock Icon using generic code icon */}
                        <div className="font-mono font-bold">{`</>`}</div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900">GitHub</h4>
                        <div className="flex items-center gap-2 mt-1 mb-3">
                          <div className="w-2 h-2 bg-slate-300 rounded-full"></div>
                          <span className="text-xs font-medium text-slate-500">Not Connected</span>
                        </div>
                        <button className="text-xs font-bold text-white bg-slate-900 px-3 py-1.5 rounded hover:bg-slate-800">Connect</button>
                      </div>
                    </div>

                    {/* Slack Card */}
                    <div className="border border-slate-200 rounded-xl p-5 flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#4A154B] rounded-lg flex items-center justify-center text-white shrink-0">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900">Slack</h4>
                        <div className="flex items-center gap-2 mt-1 mb-3">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                          <span className="text-xs font-medium text-emerald-700">Connected</span>
                        </div>
                        <p className="text-xs text-slate-500 mb-3">Alerts enabled for <span className="font-mono bg-slate-100 px-1 rounded">#product-updates</span></p>
                        <button className="text-xs font-bold text-slate-600 border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-50">Configure</button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* --- AI PERSONA TAB --- */}
            {activeTab === 'ai' && (
              <>
                <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                  <div className="mb-6">
                    <h2 className="text-lg font-bold text-slate-900 flex items-center">
                      <Bot className="w-5 h-5 mr-2 text-purple-600" /> AI Persona Settings
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">Customize how Evoq Requirements AI writes and behaves.</p>
                  </div>

                  <div className="space-y-8">
                    {/* Tone Selector */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">Tone of Voice</label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {['Professional', 'Casual', 'Academic'].map(tone => (
                          <div
                            key={tone}
                            onClick={() => setAiTone(tone)}
                            className={`cursor-pointer border rounded-xl p-4 transition-all ${aiTone === tone ? 'border-purple-500 bg-purple-50 ring-1 ring-purple-500' : 'border-slate-200 hover:border-purple-300 hover:bg-slate-50'}`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className={`font-bold text-sm ${aiTone === tone ? 'text-purple-800' : 'text-slate-700'}`}>{tone}</span>
                              {aiTone === tone && <CheckCircle2 className="w-4 h-4 text-purple-600" />}
                            </div>
                            <p className="text-xs text-slate-500">
                              {tone === 'Professional' ? 'Direct, objective, and business-focused. Best for PRDs.' :
                                tone === 'Casual' ? 'Friendly and engaging. Best for brainstorming.' : 'Detailed, rigorous, and formal.'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* System Instructions */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">Custom System Instructions</label>
                      <div className="relative">
                        <textarea
                          className="w-full p-4 border border-slate-300 rounded-xl text-sm font-mono text-slate-700 focus:ring-2 focus:ring-purple-500 outline-none h-32"
                          defaultValue="You are Evoq Requirements AI, specifically tuned for Enterprise SaaS products. Prioritize security, scalability, and data integrity in all suggestions."
                        />
                        <div className="absolute top-3 right-3 text-xs text-slate-400 font-medium bg-white px-2 rounded">Global Override</div>
                      </div>
                      <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        These instructions will prepend every prompt sent to Gemini.
                      </p>
                    </div>

                    {/* Safeguards */}
                    <div className="pt-6 border-t border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900 mb-4">Enterprise Safeguards</h3>
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-slate-900 text-sm">PII Redaction</p>
                            <p className="text-xs text-slate-500">Automatically mask emails, phone numbers, and names in uploaded docs.</p>
                          </div>
                          <button className="w-9 h-5 bg-purple-600 rounded-full relative"><div className="w-3 h-3 bg-white rounded-full absolute right-1 top-1"></div></button>
                        </div>
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-slate-900 text-sm">Competitor Filter</p>
                            <p className="text-xs text-slate-500">Prevent the AI from suggesting features explicitly copied from listed competitors.</p>
                          </div>
                          <button className="w-9 h-5 bg-slate-300 rounded-full relative"><div className="w-3 h-3 bg-white rounded-full absolute left-1 top-1"></div></button>
                        </div>
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-slate-900 text-sm">Model Fallback</p>
                            <p className="text-xs text-slate-500">Allow degradation to Gemini Flash if Pro latency exceeds 3s.</p>
                          </div>
                          <button className="w-9 h-5 bg-purple-600 rounded-full relative"><div className="w-3 h-3 bg-white rounded-full absolute right-1 top-1"></div></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

// 8. Create Project Modal
const CreateProjectModal = ({ isOpen, onClose, onCreate }: { isOpen: boolean, onClose: () => void, onCreate: (name: string, desc: string, member: string, documents: ContextDocument[], product: string) => void }) => {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [member, setMember] = useState('');
  const [product, setProduct] = useState('HealthGuard');

  // Context Source State
  const [documents, setDocuments] = useState<ContextDocument[]>([]);
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [url, setUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newDoc: ContextDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.name.endsWith('.pdf') ? 'pdf' : 'txt',
        source: 'Upload',
        content: `Content of ${file.name}... (Simulated)`, // In a real app we would read the file
        uploadedAt: 'Just now',
        size: `${(file.size / 1024).toFixed(1)} KB`,
        relevanceScore: 100,
        isSelected: true
      };
      setDocuments([...documents, newDoc]);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      let type: ContextDocument['type'] = 'txt';
      let source: ContextDocument['source'] = 'Upload'; // Default
      let name = 'Imported Link';
      let content = 'Simulated content fetched from URL...';

      if (url.includes('jira')) {
        type = 'jira';
        source = 'Jira';
        name = `JIRA-${Math.floor(Math.random() * 1000)}: Simulated Ticket`;
        content = `**[${name}] Feature Request**\n\n**Status:** OPEN\n**Priority:** High\n\n**Description:**\nContent fetched from ${url}.\n\nThis is a simulated Jira ticket body.`;
      } else if (url.includes('confluence') || url.includes('wiki')) {
        type = 'confluence';
        source = 'Confluence';
        name = 'Simulated Confluence Page';
        content = `# Product Spec (Draft)\n\n**Author:** Imported User\n**Last Updated:** Today\n**Status:** Draft\n\n**Source:** ${url}\n\n## Overview\nThis page contains requirements imported from Confluence.`;
      } else if (url.includes('slack')) {
        type = 'slack';
        source = 'Slack';
        name = 'Slack Thread';
        content = `**Channel:** #general\n**Thread:** ${url}\n\n*User A:* Has anyone seen the new specs?\n*User B:* Yes, they are in the drive.`;
      } else if (url.includes('sharepoint')) {
        type = 'sharepoint';
        source = 'SharePoint';
        name = 'SharePoint Document';
        content = `**Document:** Strategy.docx\n**Location:** ${url}\n\n[Simulated content of the word doc]`;
      }

      const newDoc: ContextDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        type,
        source,
        content,
        uploadedAt: 'Just now',
        relevanceScore: 90,
        isSelected: true
      };
      setDocuments([...documents, newDoc]);
      setUrl('');
    }
  };

  const removeDocument = (id: string) => {
    setDocuments(documents.filter(d => d.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) {
      onCreate(name, desc, member, documents, product);
      setName('');
      setDesc('');
      setMember('');
      setDocuments([]);
      setUrl('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">Create New Project</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5">
          {/* Basic Info */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Product</label>
              <select
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900 bg-white"
              >
                <option>HealthGuard</option>
                <option>ShopFlow</option>
                <option>GridSmart</option>
                <option>FinStream</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Project Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900"
                placeholder="e.g. Vitals Monitor 2.0"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Description</label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900 h-20 resize-none"
                placeholder="Briefly describe the goals of this project..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Add Colleague (Optional)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={member}
                  onChange={(e) => setMember(e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900"
                  placeholder="e.g. jane.doe@company.com"
                />
                <div className="w-10 h-10 flex items-center justify-center bg-slate-100 rounded-lg text-slate-400">
                  <UserPlus className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Add Context Source</h3>

            {/* Tabs */}
            <div className="flex border-b border-slate-200 mb-4">
              <button
                type="button"
                className={`flex-1 py-2 text-sm font-medium transition-colors ${activeTab === 'upload' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                onClick={() => setActiveTab('upload')}
              >
                Upload File
              </button>
              <button
                type="button"
                className={`flex-1 py-2 text-sm font-medium transition-colors ${activeTab === 'url' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                onClick={() => setActiveTab('url')}
              >
                Link URL
              </button>
            </div>

            {/* Tab Content */}
            <div className="mb-4">
              {activeTab === 'upload' ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                  <Upload className="w-5 h-5 text-blue-500 mb-2" />
                  <p className="text-xs font-medium text-slate-700">Click to upload documents</p>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleUrlSubmit(e);
                      }
                    }}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:border-blue-500"
                    placeholder="https://jira.company.com/browse/..."
                  />
                  <button
                    type="button"
                    onClick={handleUrlSubmit}
                    disabled={!url}
                    className="px-3 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              )}
            </div>

            {/* Added Documents List */}
            {documents.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-500 uppercase">Attached Context</p>
                {documents.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-200">
                    <div className="flex items-center gap-2 overflow-hidden">
                      {doc.source === 'Upload' ? <FileText className="w-3.5 h-3.5 text-slate-400" /> : <Link className="w-3.5 h-3.5 text-slate-400" />}
                      <span className="text-xs text-slate-700 truncate">{doc.name}</span>
                    </div>
                    <button onClick={() => removeDocument(doc.id)} className="text-slate-400 hover:text-red-500">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 rounded-b-xl">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!name}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create Project
          </button>
        </div>
      </div>
    </div>
  );
};


// 9. Add Context Modal
const AddContextModal = ({
  isOpen,
  onClose,
  onAddFile,
  onAddUrl
}: {
  isOpen: boolean,
  onClose: () => void,
  onAddFile: (file: File) => void,
  onAddUrl: (url: string) => void
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [url, setUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      onAddUrl(url);
      setUrl('');
      onClose();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onAddFile(e.target.files[0]);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">Add Context Source</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex border-b border-slate-100">
          <button
            className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'upload' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('upload')}
          >
            Upload File
          </button>
          <button
            className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'url' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('url')}
          >
            Link URL
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'upload' ? (
            <div className="space-y-4">
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-3 text-blue-500">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium text-slate-700">Click to upload documents</p>
                <p className="text-xs text-slate-400 mt-1">PDF, DOCX, TXT supported</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUrlSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Source URL</label>
                <div className="relative">
                  <Globe className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900"
                    placeholder="https://jira.company.com/browse/..."
                    autoFocus
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Supports Jira, Confluence, SharePoint, and Slack links.
                </p>
              </div>
              <button
                type="submit"
                disabled={!url}
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium disabled:opacity-50"
              >
                Import Context
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'project' | 'create' | 'editor' | 'templates' | 'settings' | 'prototype_canvas'>('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isAddContextModalOpen, setIsAddContextModalOpen] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);

  // Force sync for demo when MOCK_PROJECTS changes in code
  useEffect(() => {
    setProjects(MOCK_PROJECTS);
  }, []);

  // States for Modals
  const [viewingTemplate, setViewingTemplate] = useState<any>(null);
  const [previewDoc, setPreviewDoc] = useState<ContextDocument | null>(null);
  const [isPrototypeModalOpen, setIsPrototypeModalOpen] = useState(false);

  const activeProject = projects.find(p => p.id === selectedProjectId);

  const handleProjectClick = (id: string) => {
    setSelectedProjectId(id);
    setActiveView('project');
  };

  const handleCreateProject = (name: string, desc: string, member: string, documents: ContextDocument[], product: string) => {
    const newMembers = ['https://picsum.photos/32/32?random=9'];
    if (member) newMembers.push(`https://ui-avatars.com/api/?name=${encodeURIComponent(member)}&background=random`);

    const newProject: Project = {
      id: Math.random().toString(36).substr(2, 9),
      name: product !== 'Other' ? `[${product}] ${name}` : name,
      description: desc,
      status: ProjectStatus.DRAFT,
      updatedAt: 'Just now',
      members: newMembers,
      documents: documents,
      artifacts: []
    };
    setProjects([newProject, ...projects]);
  };

  const handleArtifactCreated = (newArtifact: Artifact) => {
    if (selectedProjectId) {
      const updatedProjects = projects.map(p => {
        if (p.id === selectedProjectId) {
          return { ...p, artifacts: [newArtifact, ...p.artifacts] };
        }
        return p;
      });
      setProjects(updatedProjects);
      setSelectedArtifact(newArtifact);
      setActiveView('project');
    }
  };

  const handleGeneratePrototype = (config: any) => {
    setIsPrototypeModalOpen(false);
    if (selectedProjectId) {
      // 1. Create Processing Artifact
      const newArtifact: Artifact = {
        id: Math.random().toString(36).substr(2, 9),
        title: `UI Prototype v1`,
        type: ArtifactType.UI_PROTOTYPE,
        content: 'Interactive Prototype generated via AI.',
        createdAt: 'Just now',
        lastModified: 'Just now'
      };
      handleArtifactCreated(newArtifact);

      // 2. Immediately switch to canvas view
      setSelectedArtifact(newArtifact);
      setActiveView('prototype_canvas');
    }
  };

  const handleToggleDocument = (docId: string) => {
    if (selectedProjectId) {
      const updatedProjects = projects.map(p => {
        if (p.id === selectedProjectId) {
          const updatedDocs = p.documents.map(d => {
            if (d.id === docId) {
              return { ...d, isSelected: !d.isSelected };
            }
            return d;
          });
          return { ...p, documents: updatedDocs };
        }
        return p;
      });
      setProjects(updatedProjects);
    }
  };

  const handleAddFile = (file: File) => {
    if (selectedProjectId) {
      const newDoc: ContextDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.name.endsWith('.pdf') ? 'pdf' : 'txt',
        source: 'Upload',
        content: `Content of ${file.name}... (Simulated)`, // In a real app we would read the file
        uploadedAt: 'Just now',
        size: `${(file.size / 1024).toFixed(1)} KB`,
        relevanceScore: 100, // Manually uploaded files are usually relevant
        isSelected: true
      };

      const updatedProjects = projects.map(p => {
        if (p.id === selectedProjectId) {
          return { ...p, documents: [newDoc, ...p.documents] };
        }
        return p;
      });
      setProjects(updatedProjects);
    }
  };

  const handleAddUrl = (url: string) => {
    if (selectedProjectId) {
      let type: ContextDocument['type'] = 'txt';
      let source: ContextDocument['source'] = 'Upload'; // Default
      let name = 'Imported Link';
      let content = 'Simulated content fetched from URL...';

      if (url.includes('jira')) {
        type = 'jira';
        source = 'Jira';
        name = `JIRA-${Math.floor(Math.random() * 1000)}: Simulated Ticket`;
        content = `**[${name}] Feature Request**\n\n**Status:** OPEN\n**Priority:** High\n\n**Description:**\nContent fetched from ${url}.\n\nThis is a simulated Jira ticket body.`;
      } else if (url.includes('confluence') || url.includes('wiki')) {
        type = 'confluence';
        source = 'Confluence';
        name = 'Simulated Confluence Page';
        content = `# Product Spec (Draft)\n\n**Author:** Imported User\n**Last Updated:** Today\n**Status:** Draft\n\n**Source:** ${url}\n\n## Overview\nThis page contains requirements imported from Confluence.`;
      } else if (url.includes('slack')) {
        type = 'slack';
        source = 'Slack';
        name = 'Slack Thread';
        content = `**Channel:** #general\n**Thread:** ${url}\n\n*User A:* Has anyone seen the new specs?\n*User B:* Yes, they are in the drive.`;
      } else if (url.includes('sharepoint')) {
        type = 'sharepoint';
        source = 'SharePoint';
        name = 'SharePoint Document';
        content = `**Document:** Strategy.docx\n**Location:** ${url}\n\n[Simulated content of the word doc]`;
      }

      const newDoc: ContextDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        type,
        source,
        content,
        uploadedAt: 'Just now',
        relevanceScore: 90,
        isSelected: true
      };

      const updatedProjects = projects.map(p => {
        if (p.id === selectedProjectId) {
          return { ...p, documents: [newDoc, ...p.documents] };
        }
        return p;
      });
      setProjects(updatedProjects);
    }
  };

  const handleAddMember = () => {
    if (selectedProjectId) {
      const name = window.prompt("Enter colleague's name:");
      if (name) {
        const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
        const updatedProjects = projects.map(p => {
          if (p.id === selectedProjectId) {
            return { ...p, members: [...p.members, avatar] };
          }
          return p;
        });
        setProjects(updatedProjects);
      }
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar is always visible except in full-screen editor or wizard for clean focus */}
      {activeView !== 'create' && activeView !== 'editor' && (
        <Sidebar
          activeView={activeView === 'project' ? 'dashboard' : activeView}
          setView={(v) => setActiveView(v as any)}
          projects={projects}
          selectedSegment={selectedSegment}
          onSelectSegment={(s) => {
            setSelectedSegment(s);
            setActiveView('dashboard');
          }}
        />
      )}

      {/* Main Content Area */}
      <main className={`flex-1 overflow-hidden transition-all ${activeView !== 'create' && activeView !== 'editor' ? 'md:ml-64' : ''}`}>

        {activeView === 'dashboard' && (
          <Dashboard
            projects={selectedSegment ? projects.filter(p => {
              if (selectedSegment === 'Health') return p.name.includes('Health') || p.name.includes('Nurse');
              if (selectedSegment === 'Energy') return p.name.includes('Grid') || p.name.includes('Energy');
              if (selectedSegment === 'Fintech') return p.name.includes('Fin') || p.name.includes('Market');
              if (selectedSegment === 'Logistics') return p.name.includes('Shop') || p.name.includes('Inventory');
              return true;
            }) : projects}
            onProjectClick={handleProjectClick}
            onNewProject={() => setIsProjectModalOpen(true)}
            selectedSegment={selectedSegment}
          />
        )}

        {activeView === 'market_intel' && <MarketIntelView project={activeProject || undefined} onBack={() => setActiveView('project')} />}

        {activeView === 'templates' && <TemplatesView onViewTemplate={setViewingTemplate} />}
        {activeView === 'settings' && <SettingsView />}

        {activeView === 'project' && activeProject && (
          <ProjectDetail
            project={activeProject}
            onBack={() => setActiveView('dashboard')}
            onGenerate={() => setActiveView('create')}
            onToggleDocument={handleToggleDocument}
            onAddContext={() => setIsAddContextModalOpen(true)}
            onAddMember={handleAddMember}
            onPreviewDocument={setPreviewDoc}
            onViewArtifact={(artifact) => {
              setSelectedArtifact(artifact);
              if (artifact.type === ArtifactType.UI_PROTOTYPE) {
                setActiveView('prototype_canvas');
              } else {
                setActiveView('editor');
              }
            }}
            onOpenMarketIntel={() => setActiveView('market_intel')}
            onInitPrototype={() => setIsPrototypeModalOpen(true)}
          />
        )}

        {activeView === 'create' && activeProject && (
          <CreateArtifact
            project={activeProject}
            onCancel={() => setActiveView('project')}
            onSuccess={handleArtifactCreated}
          />
        )}

        {/* Prototype Canvas View */}
        {activeView === 'prototype_canvas' && selectedArtifact && (
          <PrototypeCanvas
            artifact={selectedArtifact}
            onBack={() => setActiveView('project')}
            onPreview={() => setActiveView('project')}
            productName={activeProject?.name || 'Project'}
          />
        )}

        {activeView === 'editor' && selectedArtifact && (
          <ArtifactEditor
            artifact={selectedArtifact}
            onBack={() => setActiveView('project')}
          />
        )}

      </main>

      <CreateProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onCreate={handleCreateProject}
      />

      <AddContextModal
        isOpen={isAddContextModalOpen}
        onClose={() => setIsAddContextModalOpen(false)}
        onAddFile={handleAddFile}
        onAddUrl={handleAddUrl}
      />

      <PrototypeGenerationModal
        isOpen={isPrototypeModalOpen}
        onClose={() => setIsPrototypeModalOpen(false)}
        onGenerate={handleGeneratePrototype}
        prdTitle={activeProject?.documents.find(d => d.name.includes('PRD'))?.name || 'Product Requirements'}
      />

      {/* Template View Modal */}
      {viewingTemplate && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl h-[80vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0">
              <h2 className="text-xl font-bold text-slate-900">{viewingTemplate.title}</h2>
              <button onClick={() => setViewingTemplate(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-8 bg-slate-50">
              <pre className="font-mono text-sm whitespace-pre-wrap text-slate-700">{viewingTemplate.content}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Document Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-6xl h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-end p-2 absolute top-4 right-4 z-10">
              <button onClick={() => setPreviewDoc(null)} className="text-slate-400 hover:text-slate-600 bg-white rounded-full p-1 shadow-sm border border-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Render specific view based on source */}
            {previewDoc.source === 'Jira' ? (
              <JiraTicketView doc={previewDoc} />
            ) : previewDoc.source === 'Confluence' ? (
              <ConfluencePageView doc={previewDoc} />
            ) : (
              <div className="flex flex-col h-full bg-white">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 truncate max-w-md">{previewDoc.name}</h2>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{previewDoc.source}</span>
                        <span>•</span>
                        <span>{previewDoc.uploadedAt}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 overflow-auto bg-slate-50 p-8 flex justify-center">
                  <div className="bg-white shadow-sm border border-slate-200 w-full max-w-4xl min-h-full p-12">
                    <MarkdownRenderer content={previewDoc.content} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
