// Mock data for Social Graph demo

export interface User {
  id: string;
  username: string;
  name: string;
  avatarUrl: string;
  bio: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  isFollowing: boolean;
  coverUrl: string;
  isOnline?: boolean;
  location?: string;
  website?: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  createdAt: string;
  likesCount: number;
}

export interface Post {
  id: string;
  userId: string;
  imageUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
  tags: string[];
}

export interface Notification {
  id: string;
  type: "like" | "comment" | "follow";
  fromUserId: string;
  postId?: string;
  text: string;
  createdAt: string;
  isRead: boolean;
}

export interface Story {
  id: string;
  userId: string;
  imageUrl: string;
  seen: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  userId: string;
  messages: ChatMessage[];
  lastMessageAt: string;
}

export const MOCK_USERS: User[] = [
  {
    id: "u1",
    username: "alexchen",
    name: "Alex Chen",
    avatarUrl: "https://i.pravatar.cc/150?u=alexchen",
    bio: "Photographer & visual storyteller. Capturing moments that matter.",
    followersCount: 4820,
    followingCount: 312,
    postsCount: 87,
    isFollowing: false,
    coverUrl: "https://picsum.photos/seed/cover1/1200/400",
    isOnline: true,
    location: "San Francisco, CA",
    website: "alexchen.photo",
  },
  {
    id: "u2",
    username: "maya_photo",
    name: "Maya Patel",
    avatarUrl: "https://i.pravatar.cc/150?u=maya_photo",
    bio: "Travel | Architecture | Coffee. Currently: Tokyo.",
    followersCount: 12400,
    followingCount: 890,
    postsCount: 214,
    isFollowing: true,
    coverUrl: "https://picsum.photos/seed/cover2/1200/400",
    isOnline: true,
    location: "Tokyo, Japan",
    website: "mayapatel.co",
  },
  {
    id: "u3",
    username: "dev_rohit",
    name: "Rohit Singh",
    avatarUrl: "https://i.pravatar.cc/150?u=dev_rohit",
    bio: "Building the future, one commit at a time. TypeScript fanatic.",
    followersCount: 2100,
    followingCount: 540,
    postsCount: 45,
    isFollowing: true,
    coverUrl: "https://picsum.photos/seed/cover3/1200/400",
    isOnline: false,
    location: "Bangalore, India",
    website: "rohitsingh.dev",
  },
  {
    id: "u4",
    username: "sara_writes",
    name: "Sara Kim",
    avatarUrl: "https://i.pravatar.cc/150?u=sara_writes",
    bio: "Words are my medium. Writing about life, tech, and everything in between.",
    followersCount: 8750,
    followingCount: 220,
    postsCount: 130,
    isFollowing: true,
    coverUrl: "https://picsum.photos/seed/cover4/1200/400",
    isOnline: true,
    location: "New York, NY",
    website: "sarakim.writes",
  },
  {
    id: "u5",
    username: "lucas_frames",
    name: "Lucas Moreau",
    avatarUrl: "https://i.pravatar.cc/150?u=lucas_frames",
    bio: "Filmmaker. Every frame is a painting. Paris native, world traveler.",
    followersCount: 6300,
    followingCount: 410,
    postsCount: 98,
    isFollowing: false,
    coverUrl: "https://picsum.photos/seed/cover5/1200/400",
    isOnline: false,
    location: "Paris, France",
  },
  {
    id: "u6",
    username: "nia_creates",
    name: "Nia Okafor",
    avatarUrl: "https://i.pravatar.cc/150?u=nia_creates",
    bio: "Designer & illustrator. Color is my language.",
    followersCount: 9200,
    followingCount: 670,
    postsCount: 162,
    isFollowing: true,
    coverUrl: "https://picsum.photos/seed/cover6/1200/400",
    isOnline: true,
    location: "Lagos, Nigeria",
    website: "niacreates.design",
  },
  {
    id: "u7",
    username: "james_outdoors",
    name: "James Park",
    avatarUrl: "https://i.pravatar.cc/150?u=james_outdoors",
    bio: "Mountains, trails, sunrise. Adventure is my therapy.",
    followersCount: 3400,
    followingCount: 180,
    postsCount: 73,
    isFollowing: false,
    coverUrl: "https://picsum.photos/seed/cover7/1200/400",
    isOnline: false,
    location: "Denver, CO",
  },
];

// The "logged in" demo user
export const DEMO_USER: User = {
  id: "u0",
  username: "you",
  name: "Jordan Rivera",
  avatarUrl: "https://i.pravatar.cc/150?u=jordanrivera",
  bio: "Living, learning, sharing. This is my corner of the internet.",
  followersCount: 1240,
  followingCount: 480,
  postsCount: 34,
  isFollowing: false,
  coverUrl: "https://picsum.photos/seed/cover0/1200/400",
  isOnline: true,
  location: "Austin, TX",
  website: "jordan.me",
};

export const MOCK_POSTS: Post[] = [
  {
    id: "p1",
    userId: "u2",
    imageUrl: "https://picsum.photos/seed/p1/600/600",
    caption: "Morning light over Shinjuku. There's something magical about cities waking up.",
    likesCount: 842,
    commentsCount: 34,
    isLiked: true,
    isBookmarked: false,
    createdAt: "2026-05-13T07:22:00Z",
    tags: ["travel", "tokyo", "photography"],
  },
  {
    id: "p2",
    userId: "u6",
    imageUrl: "https://picsum.photos/seed/p2/600/600",
    caption: "New illustration series dropping next week. Sneak peek of the palette.",
    likesCount: 1203,
    commentsCount: 57,
    isLiked: false,
    isBookmarked: true,
    createdAt: "2026-05-13T10:15:00Z",
    tags: ["design", "illustration", "art"],
  },
  {
    id: "p3",
    userId: "u4",
    imageUrl: "https://picsum.photos/seed/p3/600/600",
    caption: "The best writing happens when you stop trying to write perfectly and just let it flow.",
    likesCount: 567,
    commentsCount: 23,
    isLiked: false,
    isBookmarked: false,
    createdAt: "2026-05-12T15:40:00Z",
    tags: ["writing", "creativity", "mindset"],
  },
  {
    id: "p4",
    userId: "u3",
    imageUrl: "https://picsum.photos/seed/p4/600/600",
    caption: "Late night debugging session turned into a complete rewrite. Worth it.",
    likesCount: 389,
    commentsCount: 41,
    isLiked: true,
    isBookmarked: false,
    createdAt: "2026-05-12T23:10:00Z",
    tags: ["coding", "typescript", "devlife"],
  },
  {
    id: "p5",
    userId: "u1",
    imageUrl: "https://picsum.photos/seed/p5/600/600",
    caption: "Golden hour on the bay. The light was doing something extraordinary.",
    likesCount: 1547,
    commentsCount: 62,
    isLiked: false,
    isBookmarked: true,
    createdAt: "2026-05-11T18:55:00Z",
    tags: ["photography", "goldenhour", "landscape"],
  },
  {
    id: "p6",
    userId: "u5",
    imageUrl: "https://picsum.photos/seed/p6/600/600",
    caption: "Behind the scenes from the new short film. Three months of work in one shot.",
    likesCount: 723,
    commentsCount: 29,
    isLiked: true,
    isBookmarked: false,
    createdAt: "2026-05-11T12:30:00Z",
    tags: ["film", "bts", "filmmaking"],
  },
  {
    id: "p7",
    userId: "u7",
    imageUrl: "https://picsum.photos/seed/p7/600/600",
    caption: "Reached the summit at 5am. The world below was still asleep. Pure silence.",
    likesCount: 2104,
    commentsCount: 89,
    isLiked: false,
    isBookmarked: false,
    createdAt: "2026-05-10T05:15:00Z",
    tags: ["hiking", "mountains", "adventure"],
  },
  {
    id: "p8",
    userId: "u2",
    imageUrl: "https://picsum.photos/seed/p8/600/600",
    caption: "Found this incredible bookshop hidden in a Kyoto alley. Could have stayed forever.",
    likesCount: 934,
    commentsCount: 47,
    isLiked: true,
    isBookmarked: true,
    createdAt: "2026-05-10T14:20:00Z",
    tags: ["kyoto", "books", "japan"],
  },
  {
    id: "p9",
    userId: "u6",
    imageUrl: "https://picsum.photos/seed/p9/600/600",
    caption: "Color studies for an upcoming client project. Can't share the client yet but the palette is gorgeous.",
    likesCount: 678,
    commentsCount: 31,
    isLiked: false,
    isBookmarked: false,
    createdAt: "2026-05-09T09:45:00Z",
    tags: ["design", "color", "process"],
  },
  {
    id: "p10",
    userId: "u4",
    imageUrl: "https://picsum.photos/seed/p10/600/600",
    caption: "This view from my writing desk never gets old. Inspiration is everywhere.",
    likesCount: 412,
    commentsCount: 18,
    isLiked: false,
    isBookmarked: false,
    createdAt: "2026-05-09T08:00:00Z",
    tags: ["writing", "workspace", "morning"],
  },
  {
    id: "p11",
    userId: "u3",
    imageUrl: "https://picsum.photos/seed/p11/600/600",
    caption: "Open sourced my new CLI tool today. 200 stars in 24 hours. Incredible community.",
    likesCount: 1820,
    commentsCount: 112,
    isLiked: true,
    isBookmarked: true,
    createdAt: "2026-05-08T16:30:00Z",
    tags: ["opensource", "github", "dev"],
  },
  {
    id: "p12",
    userId: "u1",
    imageUrl: "https://picsum.photos/seed/p12/600/600",
    caption: "Experimenting with long exposure at night. The city becomes abstract.",
    likesCount: 1102,
    commentsCount: 44,
    isLiked: false,
    isBookmarked: false,
    createdAt: "2026-05-08T21:00:00Z",
    tags: ["photography", "longexposure", "cityscape"],
  },
  {
    id: "p13",
    userId: "u5",
    imageUrl: "https://picsum.photos/seed/p13/600/600",
    caption: "Pre-production mood board for the next project. Dark, intimate, quiet tension.",
    likesCount: 588,
    commentsCount: 27,
    isLiked: false,
    isBookmarked: false,
    createdAt: "2026-05-07T11:00:00Z",
    tags: ["film", "moodboard", "preproduction"],
  },
  {
    id: "p14",
    userId: "u7",
    imageUrl: "https://picsum.photos/seed/p14/600/600",
    caption: "Wild swimming in a glacial lake. Cold enough to reset your entire operating system.",
    likesCount: 3201,
    commentsCount: 143,
    isLiked: true,
    isBookmarked: false,
    createdAt: "2026-05-06T08:30:00Z",
    tags: ["adventure", "nature", "wildswimming"],
  },
  {
    id: "p15",
    userId: "u2",
    imageUrl: "https://picsum.photos/seed/p15/600/600",
    caption: "Street food at 2am in Osaka. This is peak travel.",
    likesCount: 1650,
    commentsCount: 78,
    isLiked: false,
    isBookmarked: true,
    createdAt: "2026-05-05T02:10:00Z",
    tags: ["osaka", "food", "travel"],
  },
];

export const MOCK_COMMENTS: Comment[] = [
  { id: "c1", postId: "p1", userId: "u4", text: "The colors here are unreal. How early did you get up for this shot?", createdAt: "2026-05-13T07:45:00Z", likesCount: 14 },
  { id: "c2", postId: "p1", userId: "u6", text: "Tokyo is on my list. This just moved it to the top.", createdAt: "2026-05-13T08:01:00Z", likesCount: 8 },
  { id: "c3", postId: "p1", userId: "u3", text: "Incredible framing as always. The light on the buildings is perfect.", createdAt: "2026-05-13T09:12:00Z", likesCount: 6 },
  { id: "c4", postId: "p2", userId: "u2", text: "I need this series in my life immediately.", createdAt: "2026-05-13T10:30:00Z", likesCount: 22 },
  { id: "c5", postId: "p2", userId: "u7", text: "The purple tones are stunning. Can't wait for the full drop.", createdAt: "2026-05-13T11:00:00Z", likesCount: 11 },
  { id: "c6", postId: "p3", userId: "u1", text: "This hit different today. Exactly what I needed to hear.", createdAt: "2026-05-12T16:00:00Z", likesCount: 19 },
  { id: "c7", postId: "p4", userId: "u6", text: "The complete rewrite feeling at 3am is so real.", createdAt: "2026-05-12T23:30:00Z", likesCount: 31 },
  { id: "c8", postId: "p4", userId: "u4", text: "This is either the best or worst decision you've made today. Usually both.", createdAt: "2026-05-13T00:15:00Z", likesCount: 44 },
  { id: "c9", postId: "p5", userId: "u2", text: "That light. That LIGHT. You really have an eye for this.", createdAt: "2026-05-11T19:10:00Z", likesCount: 27 },
  { id: "c10", postId: "p5", userId: "u5", text: "The silhouette composition is chef's kiss.", createdAt: "2026-05-11T19:45:00Z", likesCount: 18 },
  { id: "c11", postId: "p7", userId: "u2", text: "This is everything. What mountain is this?", createdAt: "2026-05-10T06:00:00Z", likesCount: 35 },
  { id: "c12", postId: "p7", userId: "u4", text: "The silence at altitude hits different. Been there.", createdAt: "2026-05-10T07:30:00Z", likesCount: 28 },
  { id: "c13", postId: "p11", userId: "u1", text: "Just starred it. The API design is really elegant.", createdAt: "2026-05-08T17:00:00Z", likesCount: 16 },
  { id: "c14", postId: "p11", userId: "u5", text: "Shared with my whole team. This is the tooling we needed.", createdAt: "2026-05-08T17:45:00Z", likesCount: 9 },
  { id: "c15", postId: "p14", userId: "u6", text: "You are absolutely unhinged and I respect it immensely.", createdAt: "2026-05-06T09:00:00Z", likesCount: 87 },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "like", fromUserId: "u2", postId: "p5", text: "maya_photo liked your photo", createdAt: "2026-05-14T10:00:00Z", isRead: false },
  { id: "n2", type: "comment", fromUserId: "u6", postId: "p5", text: "nia_creates commented: \"Gorgeous work as always!\"", createdAt: "2026-05-14T09:30:00Z", isRead: false },
  { id: "n3", type: "follow", fromUserId: "u7", text: "james_outdoors started following you", createdAt: "2026-05-14T08:15:00Z", isRead: false },
  { id: "n4", type: "like", fromUserId: "u3", postId: "p5", text: "dev_rohit liked your photo", createdAt: "2026-05-13T22:00:00Z", isRead: true },
  { id: "n5", type: "like", fromUserId: "u4", postId: "p5", text: "sara_writes liked your photo", createdAt: "2026-05-13T18:45:00Z", isRead: true },
  { id: "n6", type: "comment", fromUserId: "u1", postId: "p5", text: "alexchen commented: \"The light in this is unreal\"", createdAt: "2026-05-13T16:20:00Z", isRead: true },
  { id: "n7", type: "follow", fromUserId: "u5", text: "lucas_frames started following you", createdAt: "2026-05-13T14:00:00Z", isRead: true },
  { id: "n8", type: "like", fromUserId: "u2", postId: "p12", text: "maya_photo liked your post", createdAt: "2026-05-12T11:00:00Z", isRead: true },
  { id: "n9", type: "comment", fromUserId: "u3", postId: "p12", text: "dev_rohit commented: \"Long exposure pro right here\"", createdAt: "2026-05-12T10:30:00Z", isRead: true },
  { id: "n10", type: "like", fromUserId: "u6", postId: "p12", text: "nia_creates liked your post", createdAt: "2026-05-11T20:00:00Z", isRead: true },
];

export const MOCK_STORIES: Story[] = [
  { id: "s1", userId: "u2", imageUrl: "https://picsum.photos/seed/story1/400/700", seen: false },
  { id: "s2", userId: "u6", imageUrl: "https://picsum.photos/seed/story2/400/700", seen: false },
  { id: "s3", userId: "u4", imageUrl: "https://picsum.photos/seed/story3/400/700", seen: true },
  { id: "s4", userId: "u3", imageUrl: "https://picsum.photos/seed/story4/400/700", seen: false },
  { id: "s5", userId: "u7", imageUrl: "https://picsum.photos/seed/story5/400/700", seen: true },
  { id: "s6", userId: "u1", imageUrl: "https://picsum.photos/seed/story6/400/700", seen: false },
  { id: "s7", userId: "u5", imageUrl: "https://picsum.photos/seed/story7/400/700", seen: true },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "conv1",
    userId: "u2",
    lastMessageAt: "2026-05-14T10:30:00Z",
    messages: [
      { id: "m1", senderId: "u2", text: "Hey! Loved your latest shot from the bay. The colors were perfect.", createdAt: "2026-05-14T09:10:00Z", read: true },
      { id: "m2", senderId: "u0", text: "Thank you so much! I was actually worried the exposure was off but turned out great.", createdAt: "2026-05-14T09:15:00Z", read: true },
      { id: "m3", senderId: "u2", text: "Not at all. Are you heading to Tokyo anytime soon? We should meet up!", createdAt: "2026-05-14T10:30:00Z", read: false },
    ],
  },
  {
    id: "conv2",
    userId: "u6",
    lastMessageAt: "2026-05-13T18:00:00Z",
    messages: [
      { id: "m4", senderId: "u6", text: "Nia here! Quick question — what camera do you use for street photography?", createdAt: "2026-05-13T17:00:00Z", read: true },
      { id: "m5", senderId: "u0", text: "I switch between a Fuji X100V and a Sony A7C. Depends on the shoot!", createdAt: "2026-05-13T17:20:00Z", read: true },
      { id: "m6", senderId: "u6", text: "Ooh the Fuji X100V is on my wishlist. Good to know!", createdAt: "2026-05-13T18:00:00Z", read: true },
    ],
  },
  {
    id: "conv3",
    userId: "u3",
    lastMessageAt: "2026-05-12T22:00:00Z",
    messages: [
      { id: "m7", senderId: "u3", text: "Yo checked your CLI tool — clean API design. How long did it take to build?", createdAt: "2026-05-12T21:00:00Z", read: true },
      { id: "m8", senderId: "u0", text: "About 3 weekends total! Mostly the docs took forever haha", createdAt: "2026-05-12T21:30:00Z", read: true },
      { id: "m9", senderId: "u3", text: "Worth it. Getting real traction 🔥", createdAt: "2026-05-12T22:00:00Z", read: true },
    ],
  },
  {
    id: "conv4",
    userId: "u4",
    lastMessageAt: "2026-05-11T14:00:00Z",
    messages: [
      { id: "m10", senderId: "u4", text: "Really enjoyed your piece on creative flow. Are you working on anything new?", createdAt: "2026-05-11T13:00:00Z", read: true },
      { id: "m11", senderId: "u0", text: "Yes! Working on a longer essay about the intersection of tech and creativity.", createdAt: "2026-05-11T14:00:00Z", read: true },
    ],
  },
  {
    id: "conv5",
    userId: "u1",
    lastMessageAt: "2026-05-10T09:00:00Z",
    messages: [
      { id: "m12", senderId: "u1", text: "That summit shot you posted was insane. Where was that taken?", createdAt: "2026-05-10T09:00:00Z", read: true },
    ],
  },
];
