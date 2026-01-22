# Spirit Nexus - Technical Specification

## Overview

**Project:** Spirit Nexus - Yokai Monitoring Dashboard  
**Version:** 1.0.0  
**Purpose:** Real-time monitoring dashboard for tracking and capturing yokai (spirits) across Tokyo districts.

---

## 1. Architecture

### 1.1 Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js (App Router) | 16.x (latest) |
| UI Library | React | 19.x (latest) |
| State Management | TanStack Query | 5.x (latest) |
| Styling | SCSS Modules | latest |
| Validation | Zod | 3.x (latest) |
| TypeScript | TypeScript | 5.x (latest) |
| Container | Docker Compose | 3.8+ |

> **Note:** All dependencies use the latest stable versions available at the time of project initialization.

### 1.2 Feature Sliced Design (FSD) Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx                  # Redirect to /monitoring
│   ├── monitoring/
│   │   └── page.tsx
│   └── api/
│       ├── spirits/
│       │   └── route.ts          # GET: список духов
│       ├── spirits/[id]/
│       │   └── capture/
│       │       └── route.ts      # POST: поймать духа
│       └── spirits/
│           └── events/
│               └── route.ts      # GET: SSE endpoint
│
├── entities/                     # Business entities
│   └── spirit/
│       ├── model/
│       │   ├── types.ts          # Spirit types & interfaces
│       │   └── schemas.ts        # Zod schemas
│       ├── api/
│       │   └── spiritApi.ts      # API functions
│       └── ui/
│           ├── SpiritCard/
│           │   ├── SpiritCard.tsx
│           │   └── SpiritCard.module.scss
│           └── ThreatBadge/
│               ├── ThreatBadge.tsx
│               └── ThreatBadge.module.scss
│
├── features/                     # User interactions
│   ├── capture-spirit/
│   │   ├── model/
│   │   │   └── useCaptureSpirit.ts
│   │   └── ui/
│   │       ├── CaptureButton/
│   │       │   ├── CaptureButton.tsx
│   │       │   └── CaptureButton.module.scss
│   │       └── index.ts
│   └── spirit-realtime/
│       └── model/
│           └── useSpiritSSE.ts
│
├── widgets/                      # Composite UI blocks
│   └── spirit-list/
│       ├── ui/
│       │   ├── SpiritList.tsx
│       │   └── SpiritList.module.scss
│       └── index.ts
│
├── shared/                       # Reusable utilities
│   ├── api/
│   │   └── queryClient.ts
│   ├── ui/
│   │   ├── Notification/
│   │   │   ├── Notification.tsx
│   │   │   └── Notification.module.scss
│   │   └── Spinner/
│   │       ├── Spinner.tsx
│   │       └── Spinner.module.scss
│   ├── lib/
│   │   └── cn.ts                 # classnames utility
│   └── config/
│       └── constants.ts
│
└── providers/
    └── QueryProvider.tsx
```

---

## 2. Data Models

### 2.1 Spirit Entity

```typescript
// src/entities/spirit/model/types.ts

type ThreatLevel = 'low' | 'medium' | 'high' | 'critical';
type SpiritStatus = 'active' | 'captured';

interface Spirit {
  id: string;
  name: string;
  threatLevel: ThreatLevel;
  location: string;
  status: SpiritStatus;
}

interface SpiritUpdateEvent {
  type: 'THREAT_CHANGE';
  spiritId: string;
  newThreatLevel: ThreatLevel;
  timestamp: number;
}
```

### 2.2 Zod Schemas

```typescript
// src/entities/spirit/model/schemas.ts

import { z } from 'zod';

export const ThreatLevelSchema = z.enum(['low', 'medium', 'high', 'critical']);

export const SpiritStatusSchema = z.enum(['active', 'captured']);

export const SpiritSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  threatLevel: ThreatLevelSchema,
  location: z.string().min(1).max(200),
  status: SpiritStatusSchema,
});

export const SpiritListSchema = z.array(SpiritSchema);

export const SpiritUpdateEventSchema = z.object({
  type: z.literal('THREAT_CHANGE'),
  spiritId: z.string().uuid(),
  newThreatLevel: ThreatLevelSchema,
  timestamp: z.number(),
});

export const CaptureResponseSchema = z.object({
  success: z.boolean(),
  spirit: SpiritSchema.optional(),
  error: z.string().optional(),
});
```

---

## 3. API Specification

### 3.1 GET /api/spirits

**Description:** Returns list of all spirits.

**Response 200:**
```json
{
  "spirits": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Kitsune",
      "threatLevel": "high",
      "location": "Shibuya District",
      "status": "active"
    }
  ]
}
```

### 3.2 POST /api/spirits/[id]/capture

**Description:** Attempt to capture a spirit.

**Path Parameters:**
- `id` (string, required): Spirit UUID

**Response 200 (Success - 70% probability):**
```json
{
  "success": true,
  "spirit": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Kitsune",
    "threatLevel": "high",
    "location": "Shibuya District",
    "status": "captured"
  }
}
```

**Response 500 (Failure - 30% probability):**
```json
{
  "success": false,
  "error": "Spirit escaped during capture attempt"
}
```

### 3.3 GET /api/spirits/events (SSE)

**Description:** Server-Sent Events stream for real-time updates.

**Headers:**
```
Content-Type: text/event-stream
Cache-Control: no-cache
Connection: keep-alive
```

**Event Format (every 5 seconds):**
```
data: {"type":"THREAT_CHANGE","spiritId":"550e8400-e29b-41d4-a716-446655440000","newThreatLevel":"critical","timestamp":1705939200000}
```

---

## 4. Mock Data

### 4.1 Initial Spirits Dataset

```typescript
// src/app/api/spirits/_data/mockSpirits.ts

export const mockSpirits: Spirit[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    name: 'Kitsune',
    threatLevel: 'high',
    location: 'Shibuya District',
    status: 'active',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    name: 'Tengu',
    threatLevel: 'critical',
    location: 'Shinjuku District',
    status: 'active',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    name: 'Yuki-onna',
    threatLevel: 'medium',
    location: 'Asakusa District',
    status: 'active',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    name: 'Oni',
    threatLevel: 'critical',
    location: 'Akihabara District',
    status: 'active',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    name: 'Tanuki',
    threatLevel: 'low',
    location: 'Ueno District',
    status: 'active',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440006',
    name: 'Nekomata',
    threatLevel: 'medium',
    location: 'Ikebukuro District',
    status: 'active',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440007',
    name: 'Jorōgumo',
    threatLevel: 'high',
    location: 'Roppongi District',
    status: 'captured',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440008',
    name: 'Kappa',
    threatLevel: 'low',
    location: 'Sumida River',
    status: 'active',
  },
];
```

---

## 5. Component Specifications

### 5.1 SpiritCard

**Location:** `src/entities/spirit/ui/SpiritCard/`

**Props:**
```typescript
interface SpiritCardProps {
  spirit: Spirit;
  onCapture?: (id: string) => void;
  isCapturing?: boolean;
}
```

**Behavior:**
- Displays spirit name, location, status
- Shows ThreatBadge with color coding
- Capture button disabled when `status === 'captured'` or `isCapturing === true`
- Visual feedback during capture attempt

**SCSS Variables:**
```scss
// Colors by threat level
$threat-low: #22c55e;      // Green
$threat-medium: #eab308;   // Yellow
$threat-high: #f97316;     // Orange
$threat-critical: #ef4444; // Red

// Status colors
$status-active: #3b82f6;   // Blue
$status-captured: #6b7280; // Gray
```

### 5.2 ThreatBadge

**Location:** `src/entities/spirit/ui/ThreatBadge/`

**Props:**
```typescript
interface ThreatBadgeProps {
  level: ThreatLevel;
}
```

**Behavior:**
- Displays threat level text
- Background color based on level
- Pulse animation for 'critical' level

### 5.3 CaptureButton

**Location:** `src/features/capture-spirit/ui/CaptureButton/`

**Props:**
```typescript
interface CaptureButtonProps {
  spiritId: string;
  disabled?: boolean;
}
```

**Behavior:**
- Triggers capture mutation on click
- Shows spinner while capturing
- Disabled state styling

### 5.4 SpiritList

**Location:** `src/widgets/spirit-list/ui/`

**Props:**
```typescript
interface SpiritListProps {
  // No props - fetches data internally
}
```

**Behavior:**
- Fetches spirits via TanStack Query
- Renders grid of SpiritCards
- Shows loading state
- Shows error state with retry button

### 5.5 Notification

**Location:** `src/shared/ui/Notification/`

**Props:**
```typescript
interface NotificationProps {
  type: 'success' | 'error' | 'info';
  message: string;
  onClose: () => void;
}
```

**Behavior:**
- Toast-style notification
- Auto-dismiss after 5 seconds
- Manual close button
- Slide-in animation

---

## 6. Hooks Specifications

### 6.1 useSpirits

**Location:** `src/entities/spirit/api/spiritApi.ts`

```typescript
function useSpirits(): UseQueryResult<Spirit[], Error>;
```

**Query Key:** `['spirits']`

### 6.2 useCaptureSpirit

**Location:** `src/features/capture-spirit/model/useCaptureSpirit.ts`

```typescript
function useCaptureSpirit(): UseMutationResult<
  CaptureResponse,
  Error,
  string // spiritId
>;
```

**Behavior:**
- Optimistic update: immediately sets `status: 'captured'`
- On error: rollback to previous state
- Invalidates `['spirits']` query on success/error

### 6.3 useSpiritSSE

**Location:** `src/features/spirit-realtime/model/useSpiritSSE.ts`

```typescript
function useSpiritSSE(): void;
```

**Behavior:**
- Connects to `/api/spirits/events`
- Parses and validates incoming events with Zod
- Updates query cache on `THREAT_CHANGE` events
- Reconnects on connection loss

---

## 7. State Management

### 7.1 TanStack Query Configuration

```typescript
// src/shared/api/queryClient.ts

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60, // 1 minute
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
});
```

### 7.2 Optimistic Update Flow

```
User clicks "Capture"
       │
       ▼
┌─────────────────────┐
│ onMutate:           │
│ - Cancel queries    │
│ - Snapshot state    │
│ - Optimistic update │
└─────────────────────┘
       │
       ▼
┌─────────────────────┐
│ API Request         │
│ POST /capture       │
└─────────────────────┘
       │
       ├──── Success (70%) ────► onSuccess: Invalidate queries
       │
       └──── Error (30%) ──────► onError: Rollback + Show notification
```

---

## 8. SSE Implementation

### 8.1 Server-side (Route Handler)

```typescript
// src/app/api/spirits/events/route.ts

export async function GET() {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        const event = generateRandomThreatChange();
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
        );
      }, 5000);

      // Cleanup on close
      return () => clearInterval(interval);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
```

### 8.2 Client-side Integration

```typescript
// Pseudocode for useSpiritSSE

useEffect(() => {
  const eventSource = new EventSource('/api/spirits/events');
  
  eventSource.onmessage = (event) => {
    const parsed = SpiritUpdateEventSchema.safeParse(JSON.parse(event.data));
    if (parsed.success) {
      queryClient.setQueryData(['spirits'], (old) => 
        updateSpiritThreatLevel(old, parsed.data)
      );
    }
  };

  return () => eventSource.close();
}, []);
```

---

## 9. Styling Guide

### 9.1 SCSS Module Naming

```scss
// ComponentName.module.scss

.root { }           // Root element
.header { }         // Header section
.content { }        // Main content
.footer { }         // Footer section
.isActive { }       // State modifier
.isDisabled { }     // State modifier
.sizeLarge { }      // Size variant
```

### 9.2 Design Tokens

```scss
// src/shared/styles/_variables.scss

// Colors
$color-background: #0f172a;
$color-surface: #1e293b;
$color-border: #334155;
$color-text-primary: #f8fafc;
$color-text-secondary: #94a3b8;

// Spacing
$spacing-xs: 4px;
$spacing-sm: 8px;
$spacing-md: 16px;
$spacing-lg: 24px;
$spacing-xl: 32px;

// Border radius
$radius-sm: 4px;
$radius-md: 8px;
$radius-lg: 12px;

// Shadows
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.5);
$shadow-md: 0 4px 6px rgba(0, 0, 0, 0.5);
$shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);

// Transitions
$transition-fast: 150ms ease;
$transition-normal: 300ms ease;
```

---

## 10. Docker Configuration

### 10.1 Dockerfile

```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

### 10.2 docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

---

## 11. Testing Strategy (Optional Enhancement)

### 11.1 Unit Tests

- Zod schema validation
- Utility functions
- Hook logic (with msw)

### 11.2 Integration Tests

- API route handlers
- Component interactions

### 11.3 E2E Tests (Playwright)

- Full capture flow
- SSE updates
- Error handling

---

## 12. Implementation Checklist

### Phase 1: Project Setup ✅
- [x] Initialize Next.js project with TypeScript
- [x] Configure SCSS modules
- [x] Set up FSD folder structure
- [x] Install dependencies (TanStack Query, Zod)
- [x] Create shared styles and variables

### Phase 2: Data Layer ✅
- [x] Define types and Zod schemas
- [x] Create mock data
- [x] Implement GET /api/spirits
- [x] Implement POST /api/spirits/[id]/capture
- [x] Implement SSE endpoint

### Phase 3: UI Components ✅
- [x] Create ThreatBadge component
- [x] Create SpiritCard component
- [x] Create CaptureButton component
- [x] Create Notification component
- [x] Create SpiritList widget

### Phase 4: Features ✅
- [x] Implement useSpirits hook
- [x] Implement useCaptureSpirit with optimistic updates
- [x] Implement useSpiritSSE hook
- [x] Integrate notification system

### Phase 5: Integration ✅
- [x] Create monitoring page
- [x] Set up QueryProvider
- [x] Connect all components
- [x] Test error scenarios

### Phase 6: DevOps
- [ ] Create Dockerfile
- [ ] Create docker-compose.yml
- [ ] Test docker-compose up
- [ ] Final testing

---

## 13. Acceptance Criteria

1. **Spirit List Display**
   - All 8 mock spirits displayed as cards
   - Each card shows: name, threat level (colored), location, status
   - Responsive grid layout

2. **Capture Functionality**
   - Click "Capture" triggers immediate UI update
   - On success (70%): spirit status changes to "captured"
   - On error (30%): UI rollback + error notification

3. **Real-time Updates**
   - Threat levels change every 5 seconds via SSE
   - UI updates without page refresh
   - Connection auto-reconnects on failure

4. **Data Validation**
   - All API responses validated with Zod
   - Invalid data handled gracefully

5. **Docker**
   - `docker-compose up` starts the application
   - Accessible at http://localhost:3000

---

*Last updated: January 2026*
