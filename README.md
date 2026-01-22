# Spirit Nexus

Real-time monitoring dashboard for tracking and capturing yokai (spirits) across Tokyo districts.

## Features

- Real-time spirit monitoring with Server-Sent Events (SSE)
- Interactive spirit capture system with optimistic updates
- Threat level tracking with visual indicators
- Responsive card-based UI
- Feature-Sliced Design architecture
- Full TypeScript support with Zod validation
- Docker deployment ready

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **State Management:** TanStack Query 5
- **Styling:** SCSS Modules
- **Validation:** Zod 4
- **Language:** TypeScript 5
- **Containerization:** Docker & Docker Compose

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn
- Docker (optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd spirit_nexus
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Deployment

Build and run with Docker Compose:

```bash
docker-compose up
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── monitoring/         # Main dashboard page
│   └── api/               # API routes
│       └── spirits/       # Spirit endpoints
├── entities/              # Business entities
│   └── spirit/           # Spirit entity (types, API, UI)
├── features/              # User interactions
│   ├── capture-spirit/   # Spirit capture feature
│   └── spirit-realtime/  # Real-time updates
├── widgets/               # Composite UI blocks
│   └── spirit-list/      # Spirit list widget
├── shared/                # Shared utilities
│   ├── api/              # API configuration
│   ├── ui/               # Reusable components
│   └── lib/              # Utilities
└── providers/             # React providers
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## API Endpoints

### GET /api/spirits
Returns a list of all spirits.

**Response:**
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

### POST /api/spirits/[id]/capture
Attempt to capture a spirit by ID.

**Success Response (70% probability):**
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

**Error Response (30% probability):**
```json
{
  "success": false,
  "error": "Spirit escaped during capture attempt"
}
```

### GET /api/spirits/events
Server-Sent Events stream for real-time threat level updates. Emits events every 5 seconds.

**Event Format:**
```json
{
  "type": "THREAT_CHANGE",
  "spiritId": "550e8400-e29b-41d4-a716-446655440000",
  "newThreatLevel": "critical",
  "timestamp": 1705939200000
}
```

## Threat Levels

- **Low** (Green) - Minimal threat
- **Medium** (Yellow) - Moderate threat
- **High** (Orange) - Significant threat
- **Critical** (Red) - Extreme threat with pulse animation

## Spirit Types

The dashboard tracks various yokai including:
- Kitsune (fox spirit)
- Tengu (crow demon)
- Yuki-onna (snow woman)
- Oni (ogre)
- Tanuki (raccoon dog)
- Nekomata (two-tailed cat)
- Jorōgumo (spider woman)
- Kappa (water imp)

## Development

The project follows Feature-Sliced Design (FSD) architecture principles:

- **Entities:** Business entities and their API/UI
- **Features:** User interactions and business logic
- **Widgets:** Composite UI blocks
- **Shared:** Reusable code across layers
- **App:** Application initialization and routing

## Documentation

For detailed technical specifications, see [SPECIFICATION.md](./SPECIFICATION.md).

## License

ISC
