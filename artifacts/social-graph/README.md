# Social Graph — Demo Social Media Platform

A production-quality frontend demo of a modern social media application built with React, TypeScript, and Tailwind CSS. All data is simulated in-memory — no backend or API keys required.

## Features

### Authentication
- Login page with demo quick-login buttons
- Signup page with form capture
- Simulated auth via React Context (persists in-session)
- Protected routes — redirects to `/login` if unauthenticated

### Feed
- Stories row with auto-advancing story overlay
- Full post feed with infinite-scroll feel
- Like posts with heart animation
- Comment inline or on post detail page
- Create post modal (caption, custom or random image, tags)
- Delete your own posts

### Explore
- Masonry-style image grid
- Real-time search filtering by caption, username, or tag
- User search results with quick-navigation

### Profiles
- Cover image, avatar, bio, follower/following stats
- Posts grid and Liked posts tab
- Follow / Unfollow toggle with live count update

### Notifications
- Like, comment, and follow notifications
- Unread badges, auto-mark-read on view

### UI
- Responsive — works on mobile (375px) and desktop (1280px+)
- Left sidebar navigation (desktop) + bottom tab bar (mobile)
- Smooth animations via Framer Motion (page transitions, card entrances, heart pop)
- Toast notifications for all user actions
- Skeleton loading states on images
- Dark mode ready (CSS custom properties)

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 18 + TypeScript |
| Routing | Wouter |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| UI Components | shadcn/ui (Radix UI) |
| Icons | Lucide React |
| State | React Context + useState |
| Build | Vite |

## Project Structure

```
src/
├── contexts/
│   └── AuthContext.tsx        # Current user state, login/logout/signup
├── data/
│   └── mockData.ts            # All dummy users, posts, comments, notifications
├── hooks/
│   ├── usePosts.ts            # Post state: like, comment, create, delete
│   └── useUsers.ts            # User state: follow/unfollow, lookups
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx        # Desktop left nav + mobile bottom bar
│   │   └── AppLayout.tsx      # Page wrapper with sidebar + right panel
│   ├── posts/
│   │   ├── PostCard.tsx       # Feed post card with likes, comments, actions
│   │   └── CreatePostModal.tsx # Create post dialog
│   ├── stories/
│   │   ├── StoriesRow.tsx     # Horizontal stories strip
│   │   └── StoryOverlay.tsx   # Full-screen story viewer with progress bar
│   └── users/
│       ├── UserCard.tsx       # Follow/unfollow user card (compact + full)
│       └── SuggestedUsers.tsx # Right-panel suggestions list
└── pages/
    ├── Login.tsx
    ├── Signup.tsx
    ├── Feed.tsx               # Home feed with stories + posts
    ├── Explore.tsx            # Search + image grid
    ├── Profile.tsx            # User profile with posts/liked tabs
    ├── PostDetail.tsx         # Single post with full comment thread
    └── Notifications.tsx      # Activity feed
```

## Demo Accounts

All accounts work for quick-login on the Login page:

| Username | Name |
|---|---|
| `alexchen` | Alex Chen — photographer |
| `maya_photo` | Maya Patel — travel / architecture |
| `dev_rohit` | Rohit Singh — developer |
| `sara_writes` | Sara Kim — writer |
| `lucas_frames` | Lucas Moreau — filmmaker |
| `nia_creates` | Nia Okafor — designer |
| `james_outdoors` | James Park — outdoors |

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm --filter @workspace/social-graph run dev

# Build for production
pnpm --filter @workspace/social-graph run build
```

## Extending to a Full-Stack App

To connect a real backend:

1. Add a `MONGODB_URI` secret and wire up Express routes in `artifacts/api-server/`
2. Replace mock data in `src/data/mockData.ts` with API calls via React Query
3. Replace `AuthContext` with JWT-based auth (store token in localStorage)
4. Add Cloudinary for image uploads in `CreatePostModal.tsx`
