# SPEC.md - Tolti Labs Space

## 1. Project Overview

**Project Name:** Tolti Labs Space  
**Type:** Virtual Office Platform (Kumospace-like)  
**Core Functionality:** A real-time virtual office with spatial audio/video, wellness rooms, gaming center, time-tracked working center, and seminar hosting capabilities  
**Target Users:** Remote teams, wellness-focused organizations, educational institutions, and event hosts

---

## 2. Technical Architecture

### Tech Stack
- **Frontend:** Next.js 14 (App Router) with TypeScript
- **Styling:** Tailwind CSS + Framer Motion
- **State Management:** Zustand
- **Backend:** Appwrite (Auth, Database, Storage, Functions)
- **Real-time Video/Audio:** LiveKit (WebRTC)
- **Real-time Events:** Socket.io + Appwrite Realtime
- **Canvas:** Konva.js for spatial office rendering

### Architecture Layers
```
┌─────────────────────────────────────────────┐
│         Frontend (Next.js 14)               │
├─────────────────────────────────────────────┤
│      Real-time (LiveKit + Socket.io)        │
├─────────────────────────────────────────────┤
│         Backend (Appwrite Cloud)            │
└─────────────────────────────────────────────┘
```

---

## 3. UI/UX Specification

### Color Palette
| Role | Color | Hex |
|------|-------|-----|
| Background Primary | Deep Space | `#0A0E27` |
| Background Secondary | Midnight | `#111827` |
| Surface | Slate Dark | `#1E293B` |
| Primary Accent | Cosmic Teal | `#14B8A6` |
| Secondary Accent | Nebula Purple | `#7C3AED` |
| Highlight | Solar Orange | `#F97316` |
| Success | Emerald | `#10B981` |
| Warning | Amber | `#F59E0B` |
| Error | Rose | `#F43F5E` |
| Text Primary | Starlight | `#F8FAFC` |
| Text Secondary | Silver | `#94A3B8` |
| Text Muted | Slate | `#64748B` |

### Typography
- **Headings:** Outfit (Google Fonts) - weights 500, 600, 700
- **Body:** DM Sans (Google Fonts) - weights 400, 500
- **Monospace:** JetBrains Mono (for time displays)

### Font Sizes
- H1: 48px / 3rem
- H2: 36px / 2.25rem
- H3: 24px / 1.5rem
- Body: 16px / 1rem
- Small: 14px / 0.875rem
- XS: 12px / 0.75rem

### Spacing System
- Base unit: 4px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px - 1440px
- Wide: > 1440px

---

## 4. Component Specifications

### 4.1 Landing Page

#### Hero Section
- Full viewport height
- Animated particle background (CSS + JS)
- Large heading: "Welcome to Tolti Labs Space"
- Subheading: "Your Virtual Workplace for Focus, Connection, and Wellness"
- CTA buttons: "Get Started" (primary), "View Demo" (secondary)
- Floating 3D-style office preview graphic

#### Features Section
- 5 cards in responsive grid
- Icons with glow effects
- Features:
  1. Virtual Office - spatial collaboration
  2. Meditation Center - wellness rooms
  3. Gaming Center - team bonding
  4. Working Center - time tracking
  5. Seminar Hall - hosting capabilities

#### Pricing Section
- 3 tiers: Free, Pro, Enterprise
- Feature comparison
- Animated hover effects

#### Footer
- Links, social icons
- Newsletter signup

---

### 4.2 Authentication Pages

#### Login Page
- Centered card with glassmorphism
- Email/password fields
- OAuth buttons (Google, GitHub)
- "Forgot password" link
- "Sign up" link
- Animated background

#### Signup Page
- Similar layout to login
- Name field added
- Terms checkbox

---

### 4.3 Dashboard

#### Layout
- Sidebar navigation (collapsible)
- Top bar with user menu
- Main content area
- Right sidebar for presence (optional)

#### Room Grid
- Card-based room display
- Room thumbnail, name, capacity
- User count badge
- Quick join button
- Hover animations

#### User Presence Sidebar
- Online users list
- Status indicators (colored dots)
- Current room display

---

### 4.4 Virtual Office (Canvas)

#### Canvas Area
- Full-screen Konva.js canvas
- Zoom controls (+ / - / reset)
- Mini-map in corner
- Room boundaries visible

#### User Avatars
- Circular avatar with status ring
- Name tooltip on hover
- Drag to reposition
- Smooth position transitions

#### Room Types Visual
- Open Office: large open area
- Meeting Room: enclosed space with table
- Phone Booth: small private area

#### Audio/Video Controls
- Floating bottom bar
- Mute/unmute button
- Video toggle
- Screen share
- Leave room

#### Proximity Indicators
- Distance-based opacity
- Speaking indicator (pulsing ring)

---

### 4.5 Meditation Center

#### Room List
- Ambient thumbnails
- Sound type indicators
- User count

#### Meditation Room
- Calming visual background
- Ambient sound player
- Breathing exercise visualizer
- Session timer
- "Start Session" / "End Session" buttons

---

### 4.6 Gaming Center

#### Game Lobbies
- Available games list
- Active rooms
- Create room button

#### Game Room
- Integrated mini-games
- Score display
- Leaderboard
- Player list

---

### 4.7 Working Center

#### Time Tracking Dashboard
- Today's summary
- Weekly chart (bar graph)
- Recent entries list

#### Room with Time Tracking
- Auto-start timer on room entry
- Activity status selector
- Focus mode toggle
- Manual time entry option

#### Status Options
- Available
- In a call
- Focusing
- Away
- Do not disturb

---

### 4.8 Seminar Hall

#### Seminar List
- Upcoming seminars
- Live now indicator
- Past recordings

#### Seminar Room (Large)
- Stage area for host
- Audience seating
- Q&A panel
- Poll creator
- Recording indicator

---

## 5. Database Schema (Appwrite)

### Collections

#### `users`
```json
{
  "userId": "string (unique)",
  "email": "string",
  "name": "string",
  "avatar": "file",
  "status": "enum: online|away|busy|offline",
  "currentRoom": "string (nullable)",
  "activityStatus": "string",
  "createdAt": "datetime",
  "lastActive": "datetime"
}
```

#### `rooms`
```json
{
  "roomId": "string (unique)",
  "name": "string",
  "type": "enum: office|meeting|phone-booth|wellness|gaming|seminar",
  "capacity": "number",
  "background": "file",
  "isPublic": "boolean",
  "owner": "relationship: users",
  "createdAt": "datetime",
  "settings": "json"
}
```

#### `room_users` (pivot)
```json
{
  "roomId": "relationship: rooms",
  "userId": "relationship: users",
  "positionX": "number",
  "positionY": "number",
  "isSpeaking": "boolean",
  "isVideoOn": "boolean",
  "joinedAt": "datetime"
}
```

#### `time_entries`
```json
{
  "entryId": "string (unique)",
  "userId": "relationship: users",
  "roomId": "relationship: rooms",
  "startTime": "datetime",
  "endTime": "datetime",
  "duration": "number (seconds)",
  "activityType": "string",
  "createdAt": "datetime"
}
```

#### `seminars`
```json
{
  "seminarId": "string (unique)",
  "title": "string",
  "description": "string",
  "host": "relationship: users",
  "room": "relationship: rooms",
  "scheduledAt": "datetime",
  "duration": "number",
  "status": "enum: scheduled|live|ended",
  "recording": "file (nullable)",
  "attendees": "array"
}
```

#### `wellness_sessions`
```json
{
  "sessionId": "string (unique)",
  "userId": "relationship: users",
  "type": "enum: meditation|breathing|focus",
  "startTime": "datetime",
  "duration": "number",
  "completed": "boolean"
}
```

#### `gaming_sessions`
```json
{
  "sessionId": "string (unique)",
  "gameType": "string",
  "players": "array: users",
  "scores": "json",
  "startTime": "datetime",
  "endTime": "datetime"
}
```

---

## 6. API Structure

### Appwrite Functions

1. **Presence Handler** - Update user presence in real-time
2. **Time Tracker** - Auto-track work sessions
3. **Notification Sender** - Push notifications for events
4. **Room Manager** - CRUD operations for rooms
5. **Seminar Manager** - Handle seminar lifecycle

### API Routes (Next.js)

- `POST /api/livekit` - Generate LiveKit tokens
- `POST /api/socket` - Socket.io connection upgrade
- `GET /api/rooms` - List rooms
- `POST /api/rooms` - Create room
- `GET /api/time-entries` - Get time entries
- `POST /api/time-entries` - Create time entry

---

## 7. Animations & Interactions

### Global Animations
- Page transitions: fade + slide (200ms)
- Button hover: scale(1.02) + glow
- Card hover: translateY(-4px) + shadow increase
- Modal: fade in + scale from 0.95

### Landing Page
- Particle background: continuous floating dots
- Hero text: staggered fade-in on load
- Feature cards: scroll-triggered reveal

### Virtual Office
- Avatar movement: smooth lerp (100ms)
- Speaking indicator: pulsing ring animation
- Proximity fade: CSS opacity transition

### Wellness
- Breathing guide: expanding/contracting circle (4s cycle)
- Timer: smooth number transitions

---

## 8. Acceptance Criteria

### Landing Page
- [ ] Hero section displays with animated background
- [ ] All 5 features are visible with icons
- [ ] Pricing section shows 3 tiers
- [ ] Sign up and login navigation works

### Authentication
- [ ] Login form validates email/password
- [ ] OAuth buttons present (Google, GitHub)
- [ ] Signup creates new account
- [ ] Protected routes redirect to login

### Dashboard
- [ ] Room list displays with correct info
- [ ] User presence sidebar shows online users
- [ ] Quick join navigates to room
- [ ] Responsive on all breakpoints

### Virtual Office
- [ ] Canvas renders with room boundaries
- [ ] User avatars display with positions
- [ ] Drag to reposition works
- [ ] Audio controls functional
- [ ] Proximity-based features active

### Meditation Center
- [ ] Room list shows wellness rooms
- [ ] Ambient sounds play
- [ ] Breathing exercise visualizes
- [ ] Session tracked

### Gaming Center
- [ ] Game lobbies list
- [ ] Create room works
- [ ] Scores display

### Working Center
- [ ] Time tracking auto-starts
- [ ] Manual entry works
- [ ] Weekly report displays
- [ ] Status selector works

### Seminar Hall
- [ ] Upcoming seminars list
- [ ] Live indicator works
- [ ] Host controls functional
- [ ] Q&A panel works

---

## 9. File Structure

```
toltiX/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── settings/page.tsx
│   ├── (office)/
│   │   ├── office/[roomId]/page.tsx
│   │   ├── meditation/page.tsx
│   │   ├── gaming/page.tsx
│   │   ├── working/page.tsx
│   │   └── seminar/[seminarId]/page.tsx
│   ├── api/
│   │   ├── livekit/route.ts
│   │   └── socket/route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   ├── office/
│   ├── auth/
│   ├── dashboard/
│   ├── wellness/
│   ├── gaming/
│   └── seminar/
├── lib/
│   ├── appwrite.ts
│   ├── livekit.ts
│   ├── socket.ts
│   └── utils.ts
├── hooks/
├── stores/
├── types/
├── public/
├── appwrite.json
├── tailwind.config.ts
├── next.config.js
└── package.json
```

---

## 10. Environment Variables

```env
# Appwrite
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT=
APPWRITE_API_KEY=

# LiveKit
NEXT_PUBLIC_LIVEKIT_URL=wss://
LIVEKIT_API_KEY=
LIVEKIT_API_SECRET=

# Next.js
NEXT_PUBLIC_SOCKET_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
```

---

*This specification serves as the source of truth for implementing Tolti Labs Space.*
