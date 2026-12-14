import { useState, useEffect, useRef, useMemo, useCallback } from 'react';

// ============================================================================
// SAMPLE EMBEDDED SVG ARTWORK FOR PHOTO MESSAGES (Zero external broken URLs)
// ============================================================================
const createArtDataUrl = (bg1, bg2, title, subtitle, accent) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="400" fill="url(#g)"/>
    <circle cx="510" cy="95" r="78" fill="${accent}" opacity="0.22"/>
    <circle cx="120" cy="310" r="105" fill="#ffffff" opacity="0.1"/>
    <rect x="48" y="54" width="544" height="292" rx="20" fill="rgba(15,23,42,0.34)" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
    <circle cx="88" cy="90" r="7" fill="#ff5f56"/>
    <circle cx="112" cy="90" r="7" fill="#ffbd2e"/>
    <circle cx="136" cy="90" r="7" fill="#27c93f"/>
    <rect x="78" y="132" width="220" height="18" rx="9" fill="${accent}"/>
    <rect x="78" y="168" width="360" height="12" rx="6" fill="rgba(255,255,255,0.65)"/>
    <rect x="78" y="192" width="290" height="12" rx="6" fill="rgba(255,255,255,0.42)"/>
    <rect x="78" y="232" width="146" height="42" rx="12" fill="${accent}"/>
    <rect x="240" y="232" width="146" height="42" rx="12" fill="rgba(255,255,255,0.16)"/>
    <text x="78" y="316" fill="#ffffff" font-family="system-ui, sans-serif" font-size="22" font-weight="700">${title}</text>
    <text x="360" y="316" fill="rgba(255,255,255,0.75)" font-family="system-ui, sans-serif" font-size="16">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const PHOTO_UI_DESIGN = createArtDataUrl('#1e3a8a', '#0ea5e9', 'Telegram Web UI Kit', 'React + CSS', '#38bdf8');
const PHOTO_SUNSET = createArtDataUrl('#312e81', '#ec4899', 'Tashkent Sunset Meetup', '18:30 • IT Park', '#f472b6');

// ============================================================================
// INITIAL DATA
// ============================================================================
const CURRENT_USER = {
  id: 'me',
  name: 'Muhammadali',
  phone: '+998 90 123 45 67',
  username: '@muhammadali_dev',
  bio: 'Frontend Developer • React & UI/UX',
  color: 'linear-gradient(135deg, #3390ec, #2aabee)',
};

const SENDER_COLORS = ['#e17076', '#7bc862', '#e5a044', '#65aadd', '#a695e7', '#ee7aae', '#6ec9cb'];

const QUICK_REACTIONS = ['👍', '❤️', '🔥', '🎉', '🤩', '🤣'];

const EMOJI_GROUPS = [
  {
    title: 'Smileys & People',
    items: ['😀', '😂', '🥹', '😊', '😍', '🤩', '😘', '😎', '🥳', '🤔', '🫡', '😴', '🤯', '😭', '😡', '👍', '👎', '👏', '🙌', '🤝', '🙏', '💪', '👌', '✌️'],
  },
  {
    title: 'Hearts & Symbols',
    items: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🔥', '✨', '⚡', '🎉', '🎊', '🚀', '💎', '🏆', '✅', '❌', '⭐', '💡', '📌', '💻', '📱', '🎧'],
  },
];

const STICKERS = ['🚀', '😎', '🔥', '❤️', '🥳', '🤝', '🐱', '🦄', '🎉', '💎', '⚡', '👑'];

const DEFAULT_WAVEFORM = [
  25, 45, 70, 38, 85, 62, 48, 92, 55, 30, 74, 88, 42, 66, 95, 50, 35, 78, 60, 40, 82, 54, 28, 64, 48, 32, 58, 42,
];

const INITIAL_CHATS = [
  {
    id: 'saved',
    type: 'saved',
    title: 'Saved Messages',
    avatarColor: 'linear-gradient(135deg, #4ba3f7 0%, #2a85e2 100%)',
    pinned: true,
    muted: false,
    unreadCount: 0,
    verified: false,
    online: false,
    hasStory: false,
    statusText: 'cloud storage',
    username: '',
    bio: 'Your personal cloud storage in Telegram.',
    pinnedMessageId: 's-2',
    messages: [
      {
        id: 's-1',
        senderId: 'me',
        senderName: 'Muhammadali',
        type: 'text',
        text: 'React 19 + Vite loyiha uchun rang palitrasi:\nPrimary: #3390ec\nOut bubble: #eeffde\nDark bg: #0e1621',
        time: '09:15',
        dateGroup: 'Yesterday',
        status: 'read',
        reactions: {},
      },
      {
        id: 's-2',
        senderId: 'me',
        senderName: 'Muhammadali',
        type: 'photo',
        mediaUrl: PHOTO_UI_DESIGN,
        text: 'Telegram Web dizayn referens — 1:1 oxshatish uchun 🎯',
        time: '11:40',
        dateGroup: 'Today',
        status: 'read',
        reactions: { '🔥': { count: 1, me: true } },
      },
    ],
  },
  {
    id: 'telegram',
    type: 'channel',
    title: 'Telegram',
    avatarColor: 'linear-gradient(135deg, #2aabee 0%, #229ed9 100%)',
    pinned: true,
    muted: false,
    unreadCount: 0,
    verified: true,
    online: false,
    hasStory: false,
    statusText: 'service notifications',
    username: '@telegram',
    bio: 'Official Telegram notifications and security alerts.',
    messages: [
      {
        id: 't-1',
        senderId: 'telegram',
        senderName: 'Telegram',
        type: 'text',
        text: 'Login code: 48291. Do not give this code to anyone, even if they say they are from Telegram!\n\nThis code can be used to log in to your Telegram account.',
        time: '10:04',
        dateGroup: 'Yesterday',
        status: 'read',
        reactions: {},
      },
      {
        id: 't-2',
        senderId: 'telegram',
        senderName: 'Telegram',
        type: 'text',
        text: 'New login. Dear Muhammadali, we detected a login into your account from a new device on 14/12/2026 at 15:40.\n\nDevice: Chrome 131, Windows 11\nLocation: Tashkent, Uzbekistan',
        time: '15:40',
        dateGroup: 'Today',
        status: 'read',
        reactions: {},
      },
    ],
  },
  {
    id: 'azizbek',
    type: 'private',
    title: 'Azizbek Rahimov',
    initials: 'AR',
    avatarColor: 'linear-gradient(135deg, #54b86a 0%, #379e4f 100%)',
    pinned: false,
    muted: false,
    unreadCount: 0,
    verified: false,
    online: true,
    hasStory: true,
    statusText: 'online',
    phone: '+998 90 555 12 34',
    username: '@azizbek_react',
    bio: 'Senior Frontend Engineer | TypeScript & React',
    messages: [
      {
        id: 'a-1',
        senderId: 'azizbek',
        senderName: 'Azizbek Rahimov',
        type: 'text',
        text: 'Assalomu alaykum! Telegram Web klonini boshladingizmi?',
        time: '14:12',
        dateGroup: 'Today',
        status: 'read',
        reactions: {},
      },
      {
        id: 'a-2',
        senderId: 'me',
        senderName: 'Muhammadali',
        type: 'text',
        text: 'Vaalaykum assalom! Ha, hozir App.jsx va index.css da 1 ga 1 qilib yasayapman.',
        time: '14:14',
        dateGroup: 'Today',
        status: 'read',
        reactions: { '👍': { count: 1, me: false } },
      },
      {
        id: 'a-3',
        senderId: 'azizbek',
        senderName: 'Azizbek Rahimov',
        type: 'voice',
        duration: 14,
        waveform: DEFAULT_WAVEFORM,
        time: '14:16',
        dateGroup: 'Today',
        status: 'read',
        reactions: {},
      },
      {
        id: 'a-4',
        senderId: 'azizbek',
        senderName: 'Azizbek Rahimov',
        type: 'text',
        text: 'Bubble dumlari, reply, voice player va tungi rejim ham bo‘lsa umuman zo‘r chiqadi 🔥',
        time: '14:16',
        dateGroup: 'Today',
        status: 'read',
        replyToId: 'a-2',
        reactions: { '🔥': { count: 1, me: true } },
      },
      {
        id: 'a-5',
        senderId: 'me',
        senderName: 'Muhammadali',
        type: 'text',
        text: 'Hammasi bo‘ladi! Emoji, sticker, o‘ng panel va ovozli qo‘ng‘iroqgacha qo‘shdim 👌',
        time: '15:32',
        dateGroup: 'Today',
        status: 'read',
        reactions: {},
      },
    ],
  },
  {
    id: 'frontend-uz',
    type: 'group',
    title: 'Frontend Developers UZ',
    initials: 'FD',
    avatarColor: 'linear-gradient(135deg, #ff885e 0%, #e65c35 100%)',
    pinned: false,
    muted: false,
    unreadCount: 3,
    verified: false,
    online: false,
    hasStory: false,
    statusText: '28 members, 6 online',
    username: '@frontend_uz_dev',
    bio: 'O‘zbekiston Frontend dasturchilari hamjamiyati. React, Vue, CSS, UI/UX.',
    pinnedMessageId: 'f-1',
    members: [
      { name: 'Muhammadali (You)', role: 'Admin', status: 'online', color: '#3390ec' },
      { name: 'Azizbek Rahimov', role: 'Admin', status: 'online', color: '#7bc862' },
      { name: 'Madina Karimova', role: 'Member', status: 'online', color: '#ee7aae' },
      { name: 'Jasur Alimov', role: 'Member', status: 'last seen recently', color: '#e5a044' },
    ],
    messages: [
      {
        id: 'f-1',
        senderId: 'jasur',
        senderName: 'Jasur Alimov',
        senderColor: SENDER_COLORS[2],
        type: 'text',
        text: '📌 Juma kuni soat 18:30 da IT Parkda UI/UX & React meetup bo‘ladi. Hamma kelishi mumkin!',
        time: '11:20',
        dateGroup: 'Today',
        status: 'read',
        reactions: { '🎉': { count: 7, me: true }, '👍': { count: 11, me: false } },
      },
      {
        id: 'f-2',
        senderId: 'madina',
        senderName: 'Madina Karimova',
        senderColor: SENDER_COLORS[5],
        type: 'photo',
        mediaUrl: PHOTO_SUNSET,
        text: 'O‘tgan safargi meetupdan ajoyib kadr ✨',
        time: '12:05',
        dateGroup: 'Today',
        status: 'read',
        reactions: { '❤️': { count: 9, me: false } },
      },
      {
        id: 'f-3',
        senderId: 'azizbek',
        senderName: 'Azizbek Rahimov',
        senderColor: SENDER_COLORS[1],
        type: 'poll',
        question: 'Qaysi CSS yondashuvini ko‘proq ishlatasiz?',
        options: [
          { id: 'o1', text: 'Vanilla CSS / CSS Variables', votes: 14 },
          { id: 'o2', text: 'Tailwind CSS', votes: 22 },
          { id: 'o3', text: 'CSS Modules / Styled Components', votes: 6 },
        ],
        votedOptionId: null,
        time: '15:18',
        dateGroup: 'Today',
        status: 'read',
        reactions: {},
      },
    ],
  },
  {
    id: 'madina',
    type: 'private',
    title: 'Madina Karimova',
    initials: 'MK',
    avatarColor: 'linear-gradient(135deg, #ee7aae 0%, #d44d87 100%)',
    pinned: false,
    muted: false,
    unreadCount: 2,
    verified: false,
    online: true,
    hasStory: true,
    statusText: 'online',
    phone: '+998 93 777 88 99',
    username: '@madina_uiux',
    bio: 'Product Designer • Figma & Design Systems',
    messages: [
      {
        id: 'm-1',
        senderId: 'madina',
        senderName: 'Madina Karimova',
        type: 'text',
        text: 'Salom! Yangi dizayn maketini ko‘rdingizmi?',
        time: '15:25',
        dateGroup: 'Today',
        status: 'read',
        reactions: {},
      },
      {
        id: 'm-2',
        senderId: 'madina',
        senderName: 'Madina Karimova',
        type: 'sticker',
        text: '🚀',
        time: '15:26',
        dateGroup: 'Today',
        status: 'read',
        reactions: {},
      },
    ],
  },
  {
    id: 'botfather',
    type: 'bot',
    title: 'BotFather',
    initials: 'BF',
    avatarColor: 'linear-gradient(135deg, #65aadd 0%, #3b82c4 100%)',
    pinned: false,
    muted: false,
    unreadCount: 0,
    verified: true,
    online: false,
    hasStory: false,
    statusText: 'bot',
    username: '@BotFather',
    bio: 'BotFather is the one bot to rule them all. Use it to create new bot accounts and manage your existing bots.',
    messages: [
      {
        id: 'b-1',
        senderId: 'botfather',
        senderName: 'BotFather',
        type: 'text',
        text: 'I can help you create and manage Telegram bots. If you\'re new to the Bot API, please see the manual.\n\nYou can control me by sending these commands:\n/newbot - create a new bot\n/mybots - edit your bots\n/help - show commands',
        time: 'Yesterday',
        dateGroup: 'Yesterday',
        status: 'read',
        reactions: {},
      },
    ],
  },
  {
    id: 'durov',
    type: 'channel',
    title: "Du Rove's Channel",
    initials: 'PD',
    avatarColor: 'linear-gradient(135deg, #8774e1 0%, #6451c7 100%)',
    pinned: false,
    muted: true,
    unreadCount: 1,
    verified: true,
    online: false,
    hasStory: false,
    statusText: '1,420,500 subscribers',
    username: '@durov',
    bio: 'Thoughts on technology, privacy, and Telegram updates.',
    messages: [
      {
        id: 'd-1',
        senderId: 'durov',
        senderName: "Du Rove's Channel",
        type: 'text',
        text: 'Telegram Web continues to evolve with zero-compromise speed, instant animations, crisp typography, and end-to-end usability across every platform. ⚡\n\n#Telegram #Web #Privacy',
        time: '13:45',
        dateGroup: 'Today',
        status: 'read',
        views: '184.2K',
        reactions: { '🔥': { count: 14200, me: false }, '❤️': { count: 9800, me: true }, '👍': { count: 6410, me: false } },
      },
    ],
  },
  {
    id: 'dilshod',
    type: 'private',
    title: 'Dilshod Toshmatov',
    initials: 'DT',
    avatarColor: 'linear-gradient(135deg, #f3a545 0%, #dc7b1c 100%)',
    pinned: false,
    muted: true,
    unreadCount: 0,
    verified: false,
    online: false,
    hasStory: false,
    statusText: 'last seen recently',
    phone: '+998 97 321 00 11',
    username: '@dilshod_backend',
    bio: 'Go / Node.js / PostgreSQL',
    messages: [
      {
        id: 'di-1',
        senderId: 'me',
        senderName: 'Muhammadali',
        type: 'text',
        text: 'API endpoint tayyor bo‘lganda link tashlab yuborarsiz.',
        time: '18:05',
        dateGroup: 'Yesterday',
        status: 'read',
        reactions: {},
      },
      {
        id: 'di-2',
        senderId: 'dilshod',
        senderName: 'Dilshod Toshmatov',
        type: 'text',
        text: 'Kelishdik, ertaga ertalab tayyor bo‘ladi 👍',
        time: '18:19',
        dateGroup: 'Yesterday',
        status: 'read',
        reactions: {},
      },
    ],
  },
  {
    id: 'laylo',
    type: 'private',
    title: 'Laylo Umarova',
    initials: 'LU',
    avatarColor: 'linear-gradient(135deg, #6ec9cb 0%, #3aa3a6 100%)',
    pinned: false,
    muted: false,
    unreadCount: 0,
    verified: false,
    online: false,
    hasStory: true,
    statusText: 'last seen 5 minutes ago',
    phone: '+998 99 444 22 11',
    username: '@laylo_pm',
    bio: 'Product Manager',
    messages: [
      {
        id: 'l-1',
        senderId: 'laylo',
        senderName: 'Laylo Umarova',
        type: 'file',
        fileName: 'Telegram_Spec_v2.pdf',
        fileSize: '2.4 MB',
        text: '',
        time: '10:50',
        dateGroup: 'Today',
        status: 'read',
        reactions: {},
      },
    ],
  },
];

// ============================================================================
// CRISP TELEGRAM SVG ICONS
// ============================================================================
const Icons = {
  Menu: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  Search: ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  ),
  Close: ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  ),
  Back: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  ),
  Verified: () => (
    <svg className="tg-verified-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.39 1.65 2.86-.24 1.24 2.61 2.46 1.52-.5 2.83 1.27 2.59-1.99 2.09-.19 2.87-2.75.81-1.69 2.35L12 20.4l-2.9 1.07-1.69-2.35-2.75-.81-.19-2.87-1.99-2.09 1.27-2.59-.5-2.83 2.46-1.52 1.24-2.61 2.86.24L12 2z" />
      <path d="M9.5 12.2l1.8 1.8 3.9-4.1" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Muted: () => (
    <svg className="tg-muted-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0021 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 003.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
    </svg>
  ),
  Pin: ({ size = 15 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z" />
    </svg>
  ),
  DoubleCheck: () => (
    <svg className="tg-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12.5l4.5 4.5L15 8" />
      <path d="M8.5 13.5l3.5 3.5L21 7.5" />
    </svg>
  ),
  SingleCheck: () => (
    <svg className="tg-check-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 13l4 4L19 7" />
    </svg>
  ),
  Bookmark: ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
    </svg>
  ),
  Phone: ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  ),
  MoreVert: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="12" cy="19" r="1.8" />
    </svg>
  ),
  Smile: () => (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.4" />
      <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.4" />
    </svg>
  ),
  Attach: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
    </svg>
  ),
  Mic: () => (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
      <path d="M19 10v2a7 7 0 01-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  ),
  MicOff: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="1" y1="1" x2="23" y2="23" />
      <path d="M9 9v3a3 3 0 005.12 2.12M15 9.34V4a3 3 0 00-5.94-.6" />
      <path d="M17 16.95A7 7 0 015 12v-2m14 0v2a7 7 0 01-.11 1.23" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  ),
  Send: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'translateX(1px)' }}>
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  ),
  Edit: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  ),
  Reply: ({ size = 17 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 17 4 12 9 7" />
      <path d="M20 18v-2a4 4 0 00-4-4H4" />
    </svg>
  ),
  Forward: ({ size = 17 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 17 20 12 15 7" />
      <path d="M4 18v-2a4 4 0 014-4h12" />
    </svg>
  ),
  Copy: ({ size = 17 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  ),
  Trash: ({ size = 17 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m3 0V4a1 1 0 011-1h6a1 1 0 011 1v2" />
    </svg>
  ),
  Play: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'translateX(1px)' }}>
      <path d="M8 5v14l11-7z" />
    </svg>
  ),
  Pause: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  ),
  Eye: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  File: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z" />
      <polyline points="13 2 13 9 20 9" />
    </svg>
  ),
  Image: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  ),
  Poll: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  Moon: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  ),
  Users: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  Settings: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
  Down: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  Info: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
  Volume: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" />
    </svg>
  ),
  Bell: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  ),
};

// Authentic SVG Bubble Tail
const BubbleTail = ({ side, className = 'tg-bubble-tail' }) => (
  <svg className={className} viewBox="0 0 11 20" fill="currentColor">
    {side === 'right' ? (
      <path d="M0 0v20h11c-5.5-2.5-9.2-8.2-11-20z" />
    ) : (
      <path d="M11 0v20H0c5.5-2.5 9.2-8.2 11-20z" />
    )}
  </svg>
);

// ============================================================================
// HELPERS
// ============================================================================
let uidCounter = 1;
const makeId = (prefix) => `${prefix}-${uidCounter++}`;

const formatTimeNow = () => {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
};

const formatDuration = (sec) => {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
};

const getMessagePreview = (msg) => {
  if (!msg) return 'No messages yet';
  if (msg.type === 'photo') return `🖼️ ${msg.text || 'Photo'}`;
  if (msg.type === 'voice') return `🎤 Voice message (${formatDuration(msg.duration || 5)})`;
  if (msg.type === 'file') return `📎 ${msg.fileName || 'File'}`;
  if (msg.type === 'poll') return `📊 ${msg.question}`;
  if (msg.type === 'sticker') return `${msg.text} Sticker`;
  return msg.text;
};

const renderFormattedText = (text) => {
  if (!text) return null;
  const parts = text.split(/(\s+)/);
  return parts.map((part, i) => {
    if (/^(https?:\/\/\S+|@\w+|#\w+|\/\w+)$/.test(part)) {
      return (
        <span key={i} className="tg-msg-link" style={{ cursor: 'pointer' }}>
          {part}
        </span>
      );
    }
    return part;
  });
};

// ============================================================================
// AVATAR COMPONENT
// ============================================================================
function Avatar({ chat, size = '' }) {
  const isSaved = chat.type === 'saved';
  const isTelegram = chat.id === 'telegram';
  return (
    <div
      className={`tg-avatar ${size} ${chat.hasStory ? 'has-story' : ''}`}
      style={{ background: chat.avatarColor }}
    >
      {isSaved ? (
        <Icons.Bookmark size={size === 'sm' ? 19 : size === 'lg' ? 36 : 23} />
      ) : isTelegram ? (
        <svg width={size === 'sm' ? 22 : size === 'lg' ? 42 : 27} height={size === 'sm' ? 22 : size === 'lg' ? 42 : 27} viewBox="0 0 24 24" fill="#ffffff">
          <path d="M21.5 4.3L2.8 11.5c-1.3.5-1.3 1.2-.2 1.6l4.8 1.5 11.1-7c.5-.3 1-.1.6.2l-9 8.1-.3 5c.5 0 .7-.2 1-.5l2.4-2.3 5 3.7c.9.5 1.6.2 1.8-.9l3.3-15.4c.3-1.4-.5-2-1.8-1.2z" />
        </svg>
      ) : (
        <span>{chat.initials || chat.title.slice(0, 2).toUpperCase()}</span>
      )}
      {chat.online && size !== 'lg' && <span className="tg-online-dot" />}
    </div>
  );
}

// ============================================================================
// VOICE MESSAGE PLAYER COMPONENT
// ============================================================================
function VoiceMessage({ msg, isPlaying, progress, speed, onTogglePlay, onSeek, onCycleSpeed }) {
  const bars = msg.waveform || DEFAULT_WAVEFORM;
  const elapsed = isPlaying ? Math.floor((progress / 100) * (msg.duration || 10)) : msg.duration || 10;

  return (
    <div className="tg-voice-card">
      <button className="tg-voice-play" onClick={onTogglePlay} aria-label="Play voice">
        {isPlaying ? <Icons.Pause /> : <Icons.Play />}
      </button>
      <div className="tg-voice-body">
        <div
          className="tg-voice-bars"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
            onSeek(pct);
          }}
        >
          {bars.map((h, idx) => {
            const barPct = (idx / bars.length) * 100;
            const played = barPct <= progress;
            return (
              <div
                key={idx}
                className={`tg-voice-bar ${played ? 'played' : ''}`}
                style={{ height: `${Math.max(4, Math.round((h / 100) * 22))}px` }}
              />
            );
          })}
        </div>
        <div className="tg-voice-footer">
          <span>{formatDuration(elapsed)}</span>
          {isPlaying && (
            <button
              className="tg-voice-speed"
              onClick={(e) => {
                e.stopPropagation();
                onCycleSpeed();
              }}
            >
              {speed}x
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN TELEGRAM WEB APP
// ============================================================================
export default function App() {
  const [theme, setTheme] = useState('light');
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState('azizbek');
  const [mobileChatOpen, setMobileChatOpen] = useState(true);

  const [folder, setFolder] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [inChatSearchOpen, setInChatSearchOpen] = useState(false);
  const [inChatSearchQuery, setInChatSearchQuery] = useState('');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [infoPanelOpen, setInfoPanelOpen] = useState(false);

  const [draft, setDraft] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [editingMsg, setEditingMsg] = useState(null);

  const [emojiOpen, setEmojiOpen] = useState(false);
  const [pickerTab, setPickerTab] = useState('emoji');
  const [attachOpen, setAttachOpen] = useState(false);

  const [typingChatIds, setTypingChatIds] = useState({});
  const [highlightedMsgId, setHighlightedMsgId] = useState(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);

  // Voice playback state
  const [playingVoiceId, setPlayingVoiceId] = useState(null);
  const [voiceProgress, setVoiceProgress] = useState(0);
  const [voiceSpeed, setVoiceSpeed] = useState(1);

  // Context menus & modals
  const [msgMenu, setMsgMenu] = useState(null); // { x, y, msg }
  const [chatMenu, setChatMenu] = useState(null); // { x, y, chat }
  const [headerMenuOpen, setHeaderMenuOpen] = useState(false);

  const [forwardMsg, setForwardMsg] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [callState, setCallState] = useState(null); // { chat, seconds, muted, speaker }
  const [newChatModalOpen, setNewChatModalOpen] = useState(false);
  const [newChatName, setNewChatName] = useState('');
  const [newChatType, setNewChatType] = useState('private');
  const [pollModalOpen, setPollModalOpen] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const messagesEndRef = useRef(null);
  const messagesScrollRef = useRef(null);
  const textareaRef = useRef(null);
  const photoInputRef = useRef(null);
  const fileInputRef = useRef(null);

  // Apply theme attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = useCallback((text) => {
    setToast(text);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  // Close menus on outside click / Escape
  useEffect(() => {
    const closeAll = () => {
      setMsgMenu(null);
      setChatMenu(null);
      setHeaderMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeAll();
        setEmojiOpen(false);
        setAttachOpen(false);
        setLightbox(null);
      }
    };
    window.addEventListener('click', closeAll);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', closeAll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Voice recording timer
  useEffect(() => {
    if (!isRecording) return;
    const interval = setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRecording]);

  // Voice message playback simulation
  useEffect(() => {
    if (!playingVoiceId) return;
    const interval = setInterval(() => {
      setVoiceProgress((prev) => {
        const next = prev + 2.5 * voiceSpeed;
        if (next >= 100) {
          setPlayingVoiceId(null);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [playingVoiceId, voiceSpeed]);

  // Simulated Voice Call timer
  useEffect(() => {
    if (!callState) return;
    const interval = setInterval(() => {
      setCallState((prev) => (prev ? { ...prev, seconds: prev.seconds + 1 } : null));
    }, 1000);
    return () => clearInterval(interval);
  }, [callState]);

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) || null,
    [chats, activeChatId]
  );

  // Scroll to bottom when switching chats or receiving new message
  const scrollToBottom = useCallback((behavior = 'smooth') => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior });
    });
  }, []);

  useEffect(() => {
    scrollToBottom('auto');
  }, [activeChatId, scrollToBottom]);

  // Folder counts & filtered/sorted chat list
  const folderCounts = useMemo(() => {
    const unreadAll = chats.reduce((sum, c) => sum + (c.unreadCount > 0 ? 1 : 0), 0);
    const unreadPersonal = chats.reduce(
      (sum, c) => sum + (c.type === 'private' && c.unreadCount > 0 ? 1 : 0),
      0
    );
    const unreadGroups = chats.reduce(
      (sum, c) => sum + (c.type === 'group' && c.unreadCount > 0 ? 1 : 0),
      0
    );
    const unreadChannels = chats.reduce(
      (sum, c) => sum + (c.type === 'channel' && c.unreadCount > 0 ? 1 : 0),
      0
    );
    return { all: unreadAll, private: unreadPersonal, group: unreadGroups, channel: unreadChannels };
  }, [chats]);

  const visibleChats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = chats.filter((c) => {
      if (folder === 'private' && c.type !== 'private') return false;
      if (folder === 'group' && c.type !== 'group') return false;
      if (folder === 'channel' && c.type !== 'channel') return false;
      if (folder === 'bot' && c.type !== 'bot') return false;
      if (folder === 'unread' && c.unreadCount === 0) return false;
      if (!q) return true;
      const inTitle = c.title.toLowerCase().includes(q);
      const inMsg = c.messages.some((m) => m.text && m.text.toLowerCase().includes(q));
      return inTitle || inMsg;
    });
    return [...filtered].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [chats, folder, searchQuery]);

  // Select chat
  const handleSelectChat = (chatId) => {
    setActiveChatId(chatId);
    setMobileChatOpen(true);
    setReplyTo(null);
    setEditingMsg(null);
    setInChatSearchOpen(false);
    setInChatSearchQuery('');
    setEmojiOpen(false);
    setAttachOpen(false);
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c))
    );
  };

  // Smart realistic auto-reply for interactive feel
  const triggerAutoReply = useCallback(
    (targetChatId, userText) => {
      const chatObj = chats.find((c) => c.id === targetChatId);
      if (!chatObj || (chatObj.type !== 'private' && chatObj.type !== 'bot')) return;

      setTimeout(() => {
        setTypingChatIds((prev) => ({ ...prev, [targetChatId]: true }));
      }, 550);

      setTimeout(() => {
        setTypingChatIds((prev) => ({ ...prev, [targetChatId]: false }));
        let replyText = 'Qabul qilindi 👍 Hozir ko‘rib chiqaman!';

        if (targetChatId === 'botfather') {
          const cmd = (userText || '').trim().toLowerCase();
          if (cmd === '/start' || cmd === '/help') {
            replyText =
              'I can help you create and manage Telegram bots.\n\n/newbot - create a new bot\n/mybots - edit your bots\n/setname - change a bot\'s name';
          } else if (cmd === '/newbot') {
            replyText = 'Alright, a new bot. How are we going to call it? Please choose a name for your bot.';
          } else if (cmd === '/mybots') {
            replyText = 'Choose a bot from the list below:\n@uz_helper_bot\n@react_notify_bot';
          } else {
            replyText = `Done! Command "${userText}" received by @BotFather ✅`;
          }
        } else if (targetChatId === 'azizbek') {
          const lower = (userText || '').toLowerCase();
          if (lower.includes('salom') || lower.includes('qalay')) {
            replyText = 'Yaxshi rahmat! O‘zingizda nima gaplar, Telegram kloni tayyormi? 🚀';
          } else if (lower.includes('zo‘r') || lower.includes('zor') || lower.includes('yaxshi')) {
            replyText = 'Haqiqatan ham 1 ga 1 o‘xshabdi, dizayn toza chiqibdi 👏';
          } else {
            replyText = 'Ajoyib! Kodni GitHubga ham yuklab qo‘ying, ko‘rib chiqamiz 🔥';
          }
        } else if (targetChatId === 'madina') {
          replyText = 'Juda chiroyli chiqibdi! Ranglar va shriftlar xuddi Telegramnikidek ✨';
        } else if (targetChatId === 'dilshod') {
          replyText = 'Rahmat, hozir ko‘rib javob yozaman 👍';
        } else if (targetChatId === 'laylo') {
          replyText = 'Tushunarli, keyingi sprintga qo‘shib qo‘yamiz!';
        }

        const replyMessage = {
          id: makeId('msg'),
          senderId: targetChatId,
          senderName: chatObj.title,
          type: 'text',
          text: replyText,
          time: formatTimeNow(),
          dateGroup: 'Today',
          status: 'read',
          reactions: {},
        };

        setChats((prev) =>
          prev.map((c) => {
            if (c.id !== targetChatId) return c;
            const updatedMsgs = c.messages.map((m) =>
              m.senderId === 'me' ? { ...m, status: 'read' } : m
            );
            return {
              ...c,
              unreadCount: activeChatId === targetChatId ? 0 : c.unreadCount + 1,
              messages: [...updatedMsgs, replyMessage],
            };
          })
        );
        scrollToBottom('smooth');
      }, 1750);
    },
    [chats, activeChatId, scrollToBottom]
  );

  // Send message (or save edited message)
  const sendMessage = (payload = {}) => {
    if (!activeChat) return;
    const textVal = payload.text !== undefined ? payload.text : draft.trim();
    const msgType = payload.type || 'text';

    if (msgType === 'text' && !textVal) return;

    if (editingMsg) {
      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChat.id
            ? {
                ...c,
                messages: c.messages.map((m) =>
                  m.id === editingMsg.id ? { ...m, text: textVal, edited: true } : m
                ),
              }
            : c
        )
      );
      setEditingMsg(null);
      setDraft('');
      return;
    }

    const newMsg = {
      id: makeId('m'),
      senderId: 'me',
      senderName: CURRENT_USER.name,
      type: msgType,
      text: textVal,
      mediaUrl: payload.mediaUrl,
      fileName: payload.fileName,
      fileSize: payload.fileSize,
      duration: payload.duration,
      waveform: payload.waveform,
      question: payload.question,
      options: payload.options,
      votedOptionId: null,
      replyToId: replyTo?.id || null,
      time: formatTimeNow(),
      dateGroup: 'Today',
      status: activeChat.type === 'saved' ? 'read' : 'sent',
      reactions: {},
    };

    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? { ...c, messages: [...c.messages, newMsg] }
          : c
      )
    );

    if (msgType === 'text') setDraft('');
    setReplyTo(null);
    setEmojiOpen(false);
    setAttachOpen(false);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    scrollToBottom('smooth');

    if (activeChat.type === 'private' || activeChat.type === 'bot') {
      triggerAutoReply(activeChat.id, textVal);
    }
  };

  // Auto-grow textarea
  const handleDraftChange = (e) => {
    setDraft(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Voice recording start/stop
  const handleStartRecording = () => {
    setRecordSeconds(0);
    setIsRecording(true);
  };

  const handleStopAndSendVoice = () => {
    const dur = Math.max(1, recordSeconds);
    const wave = Array.from({ length: 28 }, (_, i) => 22 + ((i * 37 + dur * 13) % 72));
    setIsRecording(false);
    setRecordSeconds(0);
    sendMessage({
      type: 'voice',
      duration: dur,
      waveform: wave,
      text: '',
    });
  };

  // Toggle reaction on message
  const toggleReaction = (msgId, emoji) => {
    if (!activeChat) return;
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== activeChat.id) return c;
        return {
          ...c,
          messages: c.messages.map((m) => {
            if (m.id !== msgId) return m;
            const current = m.reactions || {};
            const existing = current[emoji];
            const next = { ...current };
            if (existing?.me) {
              if (existing.count <= 1) delete next[emoji];
              else next[emoji] = { count: existing.count - 1, me: false };
            } else {
              next[emoji] = { count: (existing?.count || 0) + 1, me: true };
            }
            return { ...m, reactions: next };
          }),
        };
      })
    );
  };

  // Vote on poll
  const handlePollVote = (msgId, optionId) => {
    if (!activeChat) return;
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== activeChat.id) return c;
        return {
          ...c,
          messages: c.messages.map((m) => {
            if (m.id !== msgId || m.type !== 'poll') return m;
            const prevVote = m.votedOptionId;
            if (prevVote === optionId) return m;
            return {
              ...m,
              votedOptionId: optionId,
              options: m.options.map((opt) => {
                if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
                if (opt.id === prevVote) return { ...opt, votes: Math.max(0, opt.votes - 1) };
                return opt;
              }),
            };
          }),
        };
      })
    );
  };

  // Jump to message & highlight
  const jumpToMessage = (msgId) => {
    const el = document.getElementById(`msg-${msgId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedMsgId(msgId);
      setTimeout(() => setHighlightedMsgId(null), 1600);
    }
  };

  // Handle local photo/file upload
  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      sendMessage({ type: 'photo', mediaUrl: reader.result, text: '' });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = (file.size / 1024).toFixed(1);
    const sizeStr = file.size > 1024 * 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${kb} KB`;
    sendMessage({ type: 'file', fileName: file.name, fileSize: sizeStr, text: '' });
    e.target.value = '';
  };

  // Forward message to another chat
  const handleForwardToChat = (targetChatId) => {
    if (!forwardMsg || !activeChat) return;
    const forwarded = {
      ...forwardMsg,
      id: makeId('fwd'),
      senderId: 'me',
      senderName: CURRENT_USER.name,
      forwardedFrom: forwardMsg.senderName,
      replyToId: null,
      time: formatTimeNow(),
      dateGroup: 'Today',
      status: 'sent',
      reactions: {},
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === targetChatId ? { ...c, messages: [...c.messages, forwarded] } : c
      )
    );
    setForwardMsg(null);
    handleSelectChat(targetChatId);
    showToast('Message forwarded');
  };

  // Delete message
  const handleDeleteMessage = (msgId) => {
    if (!activeChat) return;
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              pinnedMessageId: c.pinnedMessageId === msgId ? null : c.pinnedMessageId,
              messages: c.messages.filter((m) => m.id !== msgId),
            }
          : c
      )
    );
    showToast('Message deleted');
  };

  // Pin / unpin message inside chat
  const handlePinMessage = (msgId) => {
    if (!activeChat) return;
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? { ...c, pinnedMessageId: c.pinnedMessageId === msgId ? null : msgId }
          : c
      )
    );
  };

  // Create new chat or group
  const handleCreateChat = (e) => {
    e.preventDefault();
    const title = newChatName.trim();
    if (!title) return;
    const id = makeId('chat');
    const initials = title
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
    const newChat = {
      id,
      type: newChatType,
      title,
      initials,
      avatarColor: 'linear-gradient(135deg, #5ca7f0 0%, #3390ec 100%)',
      pinned: false,
      muted: false,
      unreadCount: 0,
      verified: false,
      online: newChatType === 'private',
      hasStory: false,
      statusText: newChatType === 'group' ? '2 members, 1 online' : 'online',
      username: `@${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
      bio: newChatType === 'group' ? 'New Telegram group' : 'New Telegram contact',
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    setNewChatName('');
    setNewChatModalOpen(false);
    handleSelectChat(id);
  };

  // Create Poll
  const handleCreatePoll = (e) => {
    e.preventDefault();
    const q = pollQuestion.trim();
    const validOpts = pollOptions.map((o) => o.trim()).filter(Boolean);
    if (!q || validOpts.length < 2) return;
    sendMessage({
      type: 'poll',
      question: q,
      options: validOpts.map((text, idx) => ({ id: `opt-${idx}`, text, votes: 0 })),
      text: '',
    });
    setPollQuestion('');
    setPollOptions(['', '']);
    setPollModalOpen(false);
  };

  // Filter messages in active chat if in-chat search is open
  const displayedMessages = useMemo(() => {
    if (!activeChat) return [];
    const q = inChatSearchQuery.trim().toLowerCase();
    if (!inChatSearchOpen || !q) return activeChat.messages;
    return activeChat.messages.filter((m) => m.text && m.text.toLowerCase().includes(q));
  }, [activeChat, inChatSearchOpen, inChatSearchQuery]);

  const pinnedMessage = useMemo(() => {
    if (!activeChat?.pinnedMessageId) return null;
    return activeChat.messages.find((m) => m.id === activeChat.pinnedMessageId) || null;
  }, [activeChat]);

  const activeMediaMessages = useMemo(() => {
    if (!activeChat) return [];
    return activeChat.messages.filter((m) => m.type === 'photo' && m.mediaUrl);
  }, [activeChat]);

  // Handle scroll position for Scroll-to-Bottom button
  const handleMessagesScroll = () => {
    const el = messagesScrollRef.current;
    if (!el) return;
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBottom(distFromBottom > 240);
  };

  return (
    <div className={`tg-app ${mobileChatOpen && activeChat ? 'chat-open' : ''}`}>
      {/* Hidden File Inputs */}
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handlePhotoSelect}
      />
      <input
        ref={fileInputRef}
        type="file"
        style={{ display: 'none' }}
        onChange={handleFileSelect}
      />

      {/* ==================== LEFT SIDEBAR ==================== */}
      <aside className="tg-sidebar">
        <div className="tg-sidebar-header">
          <button
            className="tg-icon-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
          >
            <Icons.Menu />
          </button>

          <div className="tg-search-wrap">
            <Icons.Search size={18} />
            <input
              className="tg-search-input"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="tg-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <Icons.Close size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Folder Tabs */}
        <div className="tg-folder-tabs">
          {[
            { id: 'all', label: 'All', count: folderCounts.all },
            { id: 'private', label: 'Personal', count: folderCounts.private },
            { id: 'group', label: 'Groups', count: folderCounts.group },
            { id: 'channel', label: 'Channels', count: folderCounts.channel },
            { id: 'bot', label: 'Bots', count: 0 },
            { id: 'unread', label: 'Unread', count: 0 },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`tg-folder-tab ${folder === tab.id ? 'active' : ''}`}
              onClick={() => setFolder(tab.id)}
            >
              <span>{tab.label}</span>
              {tab.count > 0 && <span className="tg-folder-badge">{tab.count}</span>}
            </button>
          ))}
        </div>

        {/* Chat List */}
        <div className="tg-chat-list tg-scroll">
          {visibleChats.length === 0 ? (
            <div className="tg-chat-empty">No chats found</div>
          ) : (
            visibleChats.map((chat) => {
              const lastMsg = chat.messages[chat.messages.length - 1];
              const isActive = chat.id === activeChatId;
              const isTyping = !!typingChatIds[chat.id];

              return (
                <div
                  key={chat.id}
                  className={`tg-chat-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectChat(chat.id)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setChatMenu({ x: e.clientX, y: e.clientY, chat });
                  }}
                >
                  <Avatar chat={chat} />
                  <div className="tg-chat-content">
                    <div className="tg-chat-top">
                      <div className="tg-chat-title-wrap">
                        <span className="tg-chat-title">{chat.title}</span>
                        {chat.verified && <Icons.Verified />}
                        {chat.muted && <Icons.Muted />}
                      </div>
                      <div className="tg-chat-meta">
                        {lastMsg?.senderId === 'me' &&
                          chat.type !== 'saved' &&
                          (lastMsg.status === 'read' ? <Icons.DoubleCheck /> : <Icons.SingleCheck />)}
                        <span className="tg-chat-time">{lastMsg?.time || ''}</span>
                      </div>
                    </div>

                    <div className="tg-chat-bottom">
                      <div className="tg-chat-preview">
                        {isTyping ? (
                          <span className="tg-typing-text">
                            typing
                            <span className="tg-typing-dots">
                              <span />
                              <span />
                              <span />
                            </span>
                          </span>
                        ) : lastMsg ? (
                          <>
                            {chat.type === 'group' && lastMsg.senderId !== 'me' && (
                              <span className="tg-preview-sender">
                                {lastMsg.senderName.split(' ')[0]}:{' '}
                              </span>
                            )}
                            {lastMsg.senderId === 'me' && chat.type !== 'saved' && (
                              <span className="tg-preview-sender">You: </span>
                            )}
                            {getMessagePreview(lastMsg)}
                          </>
                        ) : (
                          'No messages yet'
                        )}
                      </div>

                      <div className="tg-chat-badges">
                        {chat.pinned && chat.unreadCount === 0 && (
                          <span className="tg-pin-icon">
                            <Icons.Pin size={15} />
                          </span>
                        )}
                        {chat.unreadCount > 0 && (
                          <span className={`tg-unread-badge ${chat.muted ? 'muted' : ''}`}>
                            {chat.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* New Message FAB */}
        <button
          className="tg-fab"
          title="New Message"
          onClick={() => setNewChatModalOpen(true)}
        >
          <Icons.Edit size={22} />
        </button>
      </aside>

      {/* ==================== MAIN CHAT COLUMN ==================== */}
      <main className="tg-main">
        <div className="tg-wallpaper" />

        {!activeChat ? (
          <div className="tg-empty-chat">
            <div className="tg-empty-pill">Select a chat to start messaging</div>
          </div>
        ) : (
          <>
            {/* Top Chat Header */}
            <header className="tg-chat-header">
              <div className="tg-chat-header-left">
                <button
                  className="tg-icon-btn tg-mobile-back"
                  onClick={() => setMobileChatOpen(false)}
                  aria-label="Back to chats"
                >
                  <Icons.Back />
                </button>

                <div
                  className="tg-chat-header-info"
                  onClick={() => setInfoPanelOpen((v) => !v)}
                >
                  <Avatar chat={activeChat} size="sm" />
                  <div className="tg-chat-header-text">
                    <div className="tg-chat-header-title">
                      <span>{activeChat.title}</span>
                      {activeChat.verified && <Icons.Verified />}
                    </div>
                    <div
                      className={`tg-chat-header-status ${
                        activeChat.online || typingChatIds[activeChat.id] ? 'online' : ''
                      }`}
                    >
                      {typingChatIds[activeChat.id] ? (
                        <>
                          typing
                          <span className="tg-typing-dots">
                            <span />
                            <span />
                            <span />
                          </span>
                        </>
                      ) : (
                        activeChat.statusText
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="tg-chat-header-actions">
                <button
                  className={`tg-icon-btn ${inChatSearchOpen ? 'active' : ''}`}
                  title="Search in chat"
                  onClick={() => {
                    setInChatSearchOpen((v) => !v);
                    setInChatSearchQuery('');
                  }}
                >
                  <Icons.Search size={20} />
                </button>

                {activeChat.type === 'private' && (
                  <button
                    className="tg-icon-btn"
                    title="Voice Call"
                    onClick={() =>
                      setCallState({
                        chat: activeChat,
                        seconds: 0,
                        muted: false,
                        speaker: false,
                      })
                    }
                  >
                    <Icons.Phone size={20} />
                  </button>
                )}

                <div style={{ position: 'relative' }}>
                  <button
                    className="tg-icon-btn"
                    title="More actions"
                    onClick={(e) => {
                      e.stopPropagation();
                      setHeaderMenuOpen((v) => !v);
                    }}
                  >
                    <Icons.MoreVert />
                  </button>

                  {headerMenuOpen && (
                    <div
                      className="tg-context-menu"
                      style={{ position: 'absolute', top: '44px', right: 0 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        className="tg-menu-item"
                        onClick={() => {
                          setInfoPanelOpen((v) => !v);
                          setHeaderMenuOpen(false);
                        }}
                      >
                        <Icons.Info />
                        <span>{infoPanelOpen ? 'Hide Info' : 'View Profile'}</span>
                      </button>
                      <button
                        className="tg-menu-item"
                        onClick={() => {
                          setChats((prev) =>
                            prev.map((c) =>
                              c.id === activeChat.id ? { ...c, muted: !c.muted } : c
                            )
                          );
                          setHeaderMenuOpen(false);
                        }}
                      >
                        <Icons.Bell />
                        <span>{activeChat.muted ? 'Unmute' : 'Mute Notifications'}</span>
                      </button>
                      <button
                        className="tg-menu-item danger"
                        onClick={() => {
                          setChats((prev) =>
                            prev.map((c) =>
                              c.id === activeChat.id ? { ...c, messages: [], pinnedMessageId: null } : c
                            )
                          );
                          setHeaderMenuOpen(false);
                          showToast('Chat history cleared');
                        }}
                      >
                        <Icons.Trash />
                        <span>Clear History</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </header>

            {/* In-chat Search Bar */}
            {inChatSearchOpen && (
              <div className="tg-inchat-search">
                <Icons.Search size={18} />
                <input
                  autoFocus
                  placeholder="Search messages in this chat..."
                  value={inChatSearchQuery}
                  onChange={(e) => setInChatSearchQuery(e.target.value)}
                />
                {inChatSearchQuery && (
                  <span className="tg-inchat-count">{displayedMessages.length} found</span>
                )}
                <button
                  className="tg-icon-btn"
                  onClick={() => {
                    setInChatSearchOpen(false);
                    setInChatSearchQuery('');
                  }}
                >
                  <Icons.Close size={18} />
                </button>
              </div>
            )}

            {/* Pinned Message Banner */}
            {pinnedMessage && (
              <div
                className="tg-pinned-bar"
                onClick={() => jumpToMessage(pinnedMessage.id)}
              >
                <div className="tg-pinned-content">
                  <div className="tg-pinned-line" />
                  <div className="tg-pinned-text">
                    <span className="tg-pinned-label">Pinned Message</span>
                    <span className="tg-pinned-preview">{getMessagePreview(pinnedMessage)}</span>
                  </div>
                </div>
                <button
                  className="tg-icon-btn"
                  title="Unpin"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePinMessage(pinnedMessage.id);
                  }}
                >
                  <Icons.Close size={17} />
                </button>
              </div>
            )}

            {/* Messages Viewport */}
            <div className="tg-messages-wrap">
              <div
                className="tg-messages-scroll tg-scroll"
                ref={messagesScrollRef}
                onScroll={handleMessagesScroll}
              >
                <div className="tg-messages-container">
                  {displayedMessages.length === 0 ? (
                    <div className="tg-date-group">
                      <span className="tg-date-pill">
                        {inChatSearchQuery ? 'No matching messages' : 'No messages here yet...'}
                      </span>
                    </div>
                  ) : (
                    displayedMessages.map((msg, index) => {
                      const prev = displayedMessages[index - 1];
                      const next = displayedMessages[index + 1];
                      const showDate = !prev || prev.dateGroup !== msg.dateGroup;
                      const isOutgoing = msg.senderId === 'me';
                      const isFirstInGroup =
                        !prev || prev.senderId !== msg.senderId || prev.dateGroup !== msg.dateGroup;
                      const isLastInGroup =
                        !next || next.senderId !== msg.senderId || next.dateGroup !== msg.dateGroup;

                      const replyOrigin = msg.replyToId
                        ? activeChat.messages.find((m) => m.id === msg.replyToId)
                        : null;

                      const reactionsEntries = Object.entries(msg.reactions || {});

                      return (
                        <div key={msg.id}>
                          {showDate && (
                            <div className="tg-date-group">
                              <span className="tg-date-pill">{msg.dateGroup}</span>
                            </div>
                          )}

                          <div
                            id={`msg-${msg.id}`}
                            className={`tg-msg-row ${isOutgoing ? 'outgoing' : 'incoming'} ${
                              isLastInGroup ? 'group-end' : ''
                            } ${highlightedMsgId === msg.id ? 'highlighted' : ''}`}
                            onContextMenu={(e) => {
                              e.preventDefault();
                              const x = Math.min(e.clientX, window.innerWidth - 220);
                              const y = Math.min(e.clientY, window.innerHeight - 280);
                              setMsgMenu({ x, y, msg });
                            }}
                          >
                            {/* Group chat sender avatar on last message in group */}
                            {activeChat.type === 'group' && !isOutgoing && (
                              isLastInGroup ? (
                                <div
                                  className="tg-avatar xs"
                                  style={{
                                    background: msg.senderColor || '#65aadd',
                                  }}
                                >
                                  {msg.senderName.slice(0, 2).toUpperCase()}
                                </div>
                              ) : (
                                <div className="tg-msg-avatar-spacer" />
                              )
                            )}

                            {/* Hover quick actions for outgoing (on left side) */}
                            {isOutgoing && (
                              <div className="tg-msg-hover-actions">
                                <button
                                  className="tg-msg-hover-btn"
                                  title="Reply"
                                  onClick={() => setReplyTo(msg)}
                                >
                                  <Icons.Reply size={15} />
                                </button>
                              </div>
                            )}

                            <div
                              className={`tg-bubble ${isOutgoing ? 'outgoing' : 'incoming'} ${
                                msg.type === 'sticker' ? 'sticker' : ''
                              } ${msg.type === 'photo' ? 'has-media' : ''}`}
                            >
                              {isLastInGroup && msg.type !== 'sticker' && (
                                <BubbleTail side={isOutgoing ? 'right' : 'left'} />
                              )}

                              {/* Sender name in group chats */}
                              {activeChat.type === 'group' &&
                                !isOutgoing &&
                                isFirstInGroup &&
                                msg.type !== 'sticker' && (
                                  <div
                                    className="tg-msg-sender"
                                    style={{ color: msg.senderColor || '#3390ec' }}
                                  >
                                    {msg.senderName}
                                  </div>
                                )}

                              {msg.forwardedFrom && (
                                <div className="tg-msg-forwarded">
                                  Forwarded from {msg.forwardedFrom}
                                </div>
                              )}

                              {/* Reply Quote */}
                              {replyOrigin && (
                                <div
                                  className="tg-reply-box"
                                  onClick={() => jumpToMessage(replyOrigin.id)}
                                >
                                  <div className="tg-reply-content">
                                    <span className="tg-reply-author">
                                      {replyOrigin.senderName}
                                    </span>
                                    <span className="tg-reply-snippet">
                                      {getMessagePreview(replyOrigin)}
                                    </span>
                                  </div>
                                </div>
                              )}

                              {/* Message Content by Type */}
                              {msg.type === 'sticker' ? (
                                <div>
                                  <span
                                    className="tg-sticker-emoji"
                                    onClick={() => toggleReaction(msg.id, '❤️')}
                                  >
                                    {msg.text}
                                  </span>
                                  <span className="tg-sticker-meta">
                                    <span>{msg.time}</span>
                                    {isOutgoing && <Icons.DoubleCheck />}
                                  </span>
                                </div>
                              ) : msg.type === 'photo' ? (
                                <div>
                                  <div
                                    className="tg-media-wrap"
                                    onClick={() =>
                                      setLightbox({ url: msg.mediaUrl, caption: msg.text })
                                    }
                                  >
                                    <img src={msg.mediaUrl} alt="attachment" />
                                    {!msg.text && (
                                      <div className="tg-media-overlay-meta">
                                        <span>{msg.time}</span>
                                        {isOutgoing && <Icons.DoubleCheck />}
                                      </div>
                                    )}
                                  </div>
                                  {msg.text && (
                                    <div className="tg-media-caption">
                                      <span className="tg-msg-text">
                                        {renderFormattedText(msg.text)}
                                      </span>
                                      <span className="tg-msg-meta-inline">
                                        {msg.edited && <em className="tg-msg-edited">edited</em>}
                                        <span>{msg.time}</span>
                                        {isOutgoing &&
                                          (msg.status === 'read' ? (
                                            <Icons.DoubleCheck />
                                          ) : (
                                            <Icons.SingleCheck />
                                          ))}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              ) : msg.type === 'voice' ? (
                                <div>
                                  <VoiceMessage
                                    msg={msg}
                                    isPlaying={playingVoiceId === msg.id}
                                    progress={playingVoiceId === msg.id ? voiceProgress : 0}
                                    speed={voiceSpeed}
                                    onTogglePlay={() => {
                                      if (playingVoiceId === msg.id) {
                                        setPlayingVoiceId(null);
                                      } else {
                                        setPlayingVoiceId(msg.id);
                                        setVoiceProgress(0);
                                      }
                                    }}
                                    onSeek={(pct) => {
                                      setPlayingVoiceId(msg.id);
                                      setVoiceProgress(pct);
                                    }}
                                    onCycleSpeed={() =>
                                      setVoiceSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 2 : 1))
                                    }
                                  />
                                  <span className="tg-msg-meta-inline">
                                    <span>{msg.time}</span>
                                    {isOutgoing && <Icons.DoubleCheck />}
                                  </span>
                                </div>
                              ) : msg.type === 'file' ? (
                                <div>
                                  <div className="tg-file-card">
                                    <div className="tg-file-icon">
                                      <Icons.File />
                                    </div>
                                    <div className="tg-file-info">
                                      <div className="tg-file-name">{msg.fileName}</div>
                                      <div className="tg-file-size">{msg.fileSize}</div>
                                    </div>
                                  </div>
                                  <span className="tg-msg-meta-inline">
                                    <span>{msg.time}</span>
                                    {isOutgoing && <Icons.DoubleCheck />}
                                  </span>
                                </div>
                              ) : msg.type === 'poll' ? (
                                <div className="tg-poll-card">
                                  <div className="tg-poll-question">{msg.question}</div>
                                  {(() => {
                                    const totalVotes = msg.options.reduce(
                                      (s, o) => s + o.votes,
                                      0
                                    );
                                    return (
                                      <>
                                        <div className="tg-poll-subtitle">
                                          Anonymous Poll • {totalVotes} votes
                                        </div>
                                        <div className="tg-poll-options">
                                          {msg.options.map((opt) => {
                                            const pct =
                                              totalVotes > 0
                                                ? Math.round((opt.votes / totalVotes) * 100)
                                                : 0;
                                            const chosen = msg.votedOptionId === opt.id;
                                            return (
                                              <button
                                                key={opt.id}
                                                className="tg-poll-option"
                                                onClick={() => handlePollVote(msg.id, opt.id)}
                                              >
                                                {msg.votedOptionId && (
                                                  <div
                                                    className="tg-poll-fill"
                                                    style={{ width: `${pct}%` }}
                                                  />
                                                )}
                                                <span className="tg-poll-option-label">
                                                  <span>{chosen ? '✓' : '○'}</span>
                                                  <span>{opt.text}</span>
                                                </span>
                                                {msg.votedOptionId && (
                                                  <span className="tg-poll-option-pct">
                                                    {pct}%
                                                  </span>
                                                )}
                                              </button>
                                            );
                                          })}
                                        </div>
                                      </>
                                    );
                                  })()}
                                  <span className="tg-msg-meta-inline">
                                    <span>{msg.time}</span>
                                  </span>
                                </div>
                              ) : (
                                /* Standard Text Message */
                                <div>
                                  <span className="tg-msg-text">
                                    {renderFormattedText(msg.text)}
                                  </span>
                                  <span className="tg-msg-meta-inline">
                                    {msg.views && (
                                      <span className="tg-msg-views">
                                        <Icons.Eye />
                                        {msg.views}
                                      </span>
                                    )}
                                    {msg.edited && <em className="tg-msg-edited">edited</em>}
                                    <span>{msg.time}</span>
                                    {isOutgoing &&
                                      activeChat.type !== 'saved' &&
                                      (msg.status === 'read' ? (
                                        <Icons.DoubleCheck />
                                      ) : (
                                        <Icons.SingleCheck />
                                      ))}
                                  </span>
                                </div>
                              )}

                              {/* Reactions */}
                              {reactionsEntries.length > 0 && (
                                <div className="tg-reactions-row">
                                  {reactionsEntries.map(([emoji, data]) => (
                                    <button
                                      key={emoji}
                                      className={`tg-reaction-pill ${data.me ? 'reacted' : ''}`}
                                      onClick={() => toggleReaction(msg.id, emoji)}
                                    >
                                      <span>{emoji}</span>
                                      <span>{data.count}</span>
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Hover quick actions for incoming (on right side) */}
                            {!isOutgoing && (
                              <div className="tg-msg-hover-actions">
                                <button
                                  className="tg-msg-hover-btn"
                                  title="Reply"
                                  onClick={() => setReplyTo(msg)}
                                >
                                  <Icons.Reply size={15} />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {showScrollBottom && (
                <button
                  className="tg-scroll-bottom-btn"
                  onClick={() => scrollToBottom('smooth')}
                  aria-label="Scroll to bottom"
                >
                  <Icons.Down />
                </button>
              )}
            </div>

            {/* Bottom Composer or Channel Mute Footer */}
            <div className="tg-composer-outer">
              {activeChat.type === 'channel' ? (
                <button
                  className="tg-channel-footer"
                  onClick={() =>
                    setChats((prev) =>
                      prev.map((c) =>
                        c.id === activeChat.id ? { ...c, muted: !c.muted } : c
                      )
                    )
                  }
                >
                  {activeChat.muted ? 'UNMUTE' : 'MUTE'}
                </button>
              ) : (
                <div className="tg-composer-inner">
                  {/* Emoji & Sticker Popover */}
                  {emojiOpen && (
                    <div
                      className="tg-popover tg-emoji-picker"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="tg-picker-tabs">
                        <button
                          className={`tg-picker-tab ${pickerTab === 'emoji' ? 'active' : ''}`}
                          onClick={() => setPickerTab('emoji')}
                        >
                          Emoji
                        </button>
                        <button
                          className={`tg-picker-tab ${pickerTab === 'stickers' ? 'active' : ''}`}
                          onClick={() => setPickerTab('stickers')}
                        >
                          Stickers
                        </button>
                      </div>
                      <div className="tg-picker-body tg-scroll">
                        {pickerTab === 'emoji' ? (
                          EMOJI_GROUPS.map((grp) => (
                            <div key={grp.title}>
                              <div className="tg-emoji-section-title">{grp.title}</div>
                              <div className="tg-emoji-grid">
                                {grp.items.map((emo) => (
                                  <button
                                    key={emo}
                                    className="tg-emoji-btn"
                                    onClick={() => {
                                      setDraft((d) => d + emo);
                                      textareaRef.current?.focus();
                                    }}
                                  >
                                    {emo}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="tg-sticker-grid">
                            {STICKERS.map((st) => (
                              <button
                                key={st}
                                className="tg-sticker-btn"
                                onClick={() => sendMessage({ type: 'sticker', text: st })}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Attachment Popover */}
                  {attachOpen && (
                    <div
                      className="tg-popover tg-attach-menu"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        className="tg-menu-item"
                        onClick={() => {
                          setAttachOpen(false);
                          photoInputRef.current?.click();
                        }}
                      >
                        <Icons.Image />
                        <span>Photo or Image</span>
                      </button>
                      <button
                        className="tg-menu-item"
                        onClick={() => {
                          setAttachOpen(false);
                          fileInputRef.current?.click();
                        }}
                      >
                        <Icons.File />
                        <span>File</span>
                      </button>
                      <button
                        className="tg-menu-item"
                        onClick={() => {
                          setAttachOpen(false);
                          setPollModalOpen(true);
                        }}
                      >
                        <Icons.Poll />
                        <span>Poll</span>
                      </button>
                    </div>
                  )}

                  <div className="tg-composer-box">
                    <BubbleTail side="right" className="tg-composer-tail" />

                    {/* Reply or Edit Preview */}
                    {(replyTo || editingMsg) && (
                      <div className="tg-reply-banner">
                        <div className="tg-reply-banner-left">
                          <div className="tg-reply-banner-line" />
                          <div style={{ minWidth: 0 }}>
                            <div className="tg-reply-banner-title">
                              {editingMsg ? 'Edit Message' : `Reply to ${replyTo.senderName}`}
                            </div>
                            <div className="tg-reply-banner-text">
                              {editingMsg ? editingMsg.text : getMessagePreview(replyTo)}
                            </div>
                          </div>
                        </div>
                        <button
                          className="tg-icon-btn"
                          onClick={() => {
                            setReplyTo(null);
                            setEditingMsg(null);
                            if (editingMsg) setDraft('');
                          }}
                        >
                          <Icons.Close size={18} />
                        </button>
                      </div>
                    )}

                    <div className="tg-composer-row">
                      {isRecording ? (
                        <div className="tg-recording-bar">
                          <div className="tg-recording-left">
                            <span className="tg-rec-dot" />
                            <span>{formatDuration(recordSeconds)}</span>
                            <span style={{ fontSize: 13, color: 'var(--tg-text-secondary)' }}>
                              Recording voice message...
                            </span>
                          </div>
                          <button
                            className="tg-rec-cancel"
                            onClick={() => {
                              setIsRecording(false);
                              setRecordSeconds(0);
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            className={`tg-icon-btn ${emojiOpen ? 'active' : ''}`}
                            title="Emoji & Stickers"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEmojiOpen((v) => !v);
                              setAttachOpen(false);
                            }}
                          >
                            <Icons.Smile />
                          </button>

                          <textarea
                            ref={textareaRef}
                            className="tg-composer-textarea tg-scroll"
                            rows={1}
                            placeholder="Message"
                            value={draft}
                            onChange={handleDraftChange}
                            onKeyDown={handleKeyDown}
                          />

                          <button
                            className={`tg-icon-btn ${attachOpen ? 'active' : ''}`}
                            title="Attach"
                            onClick={(e) => {
                              e.stopPropagation();
                              setAttachOpen((v) => !v);
                              setEmojiOpen(false);
                            }}
                          >
                            <Icons.Attach />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Send / Voice Record Action Button */}
                  {isRecording ? (
                    <button
                      className="tg-send-btn recording"
                      title="Send voice message"
                      onClick={handleStopAndSendVoice}
                    >
                      <Icons.Send />
                    </button>
                  ) : draft.trim() || editingMsg ? (
                    <button
                      className="tg-send-btn"
                      title={editingMsg ? 'Save' : 'Send'}
                      onClick={() => sendMessage()}
                    >
                      {editingMsg ? <Icons.SingleCheck /> : <Icons.Send />}
                    </button>
                  ) : (
                    <button
                      className="tg-send-btn"
                      title="Record voice message"
                      onClick={handleStartRecording}
                    >
                      <Icons.Mic />
                    </button>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* ==================== RIGHT INFO PANEL ==================== */}
      {infoPanelOpen && activeChat && (
        <aside className="tg-info-panel">
          <div className="tg-info-header">
            <button className="tg-icon-btn" onClick={() => setInfoPanelOpen(false)}>
              <Icons.Close size={20} />
            </button>
            <span>
              {activeChat.type === 'group'
                ? 'Group Info'
                : activeChat.type === 'channel'
                  ? 'Channel Info'
                  : 'User Info'}
            </span>
          </div>

          <div className="tg-scroll" style={{ flex: 1 }}>
            <div className="tg-info-hero">
              <Avatar chat={activeChat} size="lg" />
              <div className="tg-info-name">
                <span>{activeChat.title}</span>
                {activeChat.verified && <Icons.Verified />}
              </div>
              <div className={`tg-info-status ${activeChat.online ? 'online' : ''}`}>
                {activeChat.statusText}
              </div>
            </div>

            <div className="tg-info-section">
              {activeChat.phone && (
                <div className="tg-info-row">
                  <Icons.Phone size={19} />
                  <div>
                    <div className="tg-info-row-val">{activeChat.phone}</div>
                    <div className="tg-info-row-label">Mobile</div>
                  </div>
                </div>
              )}

              {activeChat.username && (
                <div className="tg-info-row">
                  <span style={{ width: 19, textAlign: 'center', fontWeight: 700, color: 'var(--tg-text-secondary)' }}>@</span>
                  <div>
                    <div className="tg-info-row-val" style={{ color: 'var(--tg-accent)' }}>
                      {activeChat.username}
                    </div>
                    <div className="tg-info-row-label">Username</div>
                  </div>
                </div>
              )}

              {activeChat.bio && (
                <div className="tg-info-row">
                  <Icons.Info />
                  <div>
                    <div className="tg-info-row-val">{activeChat.bio}</div>
                    <div className="tg-info-row-label">Bio</div>
                  </div>
                </div>
              )}

              <div
                className="tg-info-row"
                style={{ alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
                onClick={() =>
                  setChats((prev) =>
                    prev.map((c) => (c.id === activeChat.id ? { ...c, muted: !c.muted } : c))
                  )
                }
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <Icons.Bell />
                  <span className="tg-info-row-val">Notifications</span>
                </div>
                <div className={`tg-switch ${!activeChat.muted ? 'on' : ''}`}>
                  <div className="tg-switch-thumb" />
                </div>
              </div>
            </div>

            {activeChat.members && (
              <div className="tg-info-section">
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--tg-accent)' }}>
                  {activeChat.members.length} MEMBERS
                </div>
                {activeChat.members.map((mem) => (
                  <div key={mem.name} className="tg-info-row" style={{ alignItems: 'center' }}>
                    <div className="tg-avatar sm" style={{ background: mem.color }}>
                      {mem.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="tg-info-row-val" style={{ fontWeight: 500 }}>
                        {mem.name}
                      </div>
                      <div className="tg-info-row-label">{mem.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeMediaMessages.length > 0 && (
              <div>
                <div
                  style={{
                    padding: '12px 16px 4px',
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--tg-accent)',
                  }}
                >
                  SHARED MEDIA ({activeMediaMessages.length})
                </div>
                <div className="tg-info-media-grid">
                  {activeMediaMessages.map((m) => (
                    <div
                      key={m.id}
                      className="tg-info-media-tile"
                      onClick={() => setLightbox({ url: m.mediaUrl, caption: m.text })}
                    >
                      <img src={m.mediaUrl} alt="shared" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* ==================== LEFT DRAWER MENU ==================== */}
      {drawerOpen && (
        <>
          <div className="tg-drawer-backdrop" onClick={() => setDrawerOpen(false)} />
          <div className="tg-drawer">
            <div className="tg-drawer-profile">
              <div className="tg-drawer-profile-top">
                <div className="tg-avatar" style={{ background: CURRENT_USER.color }}>
                  MA
                </div>
                <button
                  className="tg-icon-btn"
                  title="Toggle Night Mode"
                  onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
                >
                  <Icons.Moon />
                </button>
              </div>
              <div>
                <div className="tg-drawer-name">{CURRENT_USER.name}</div>
                <div className="tg-drawer-phone">{CURRENT_USER.phone}</div>
              </div>
            </div>

            <div className="tg-drawer-list tg-scroll">
              <button
                className="tg-drawer-item"
                onClick={() => {
                  setDrawerOpen(false);
                  handleSelectChat('saved');
                }}
              >
                <span className="tg-drawer-item-left">
                  <Icons.Bookmark size={20} />
                  <span>Saved Messages</span>
                </span>
              </button>

              <button
                className="tg-drawer-item"
                onClick={() => {
                  setDrawerOpen(false);
                  setNewChatType('group');
                  setNewChatModalOpen(true);
                }}
              >
                <span className="tg-drawer-item-left">
                  <Icons.Users />
                  <span>New Group</span>
                </span>
              </button>

              <button
                className="tg-drawer-item"
                onClick={() => {
                  setDrawerOpen(false);
                  setNewChatType('private');
                  setNewChatModalOpen(true);
                }}
              >
                <span className="tg-drawer-item-left">
                  <Icons.Edit size={20} />
                  <span>New Chat</span>
                </span>
              </button>

              <button
                className="tg-drawer-item"
                onClick={() => {
                  setDrawerOpen(false);
                  setSettingsOpen(true);
                }}
              >
                <span className="tg-drawer-item-left">
                  <Icons.Settings />
                  <span>Settings</span>
                </span>
              </button>

              <button
                className="tg-drawer-item"
                onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              >
                <span className="tg-drawer-item-left">
                  <Icons.Moon />
                  <span>Night Mode</span>
                </span>
                <div className={`tg-switch ${theme === 'dark' ? 'on' : ''}`}>
                  <div className="tg-switch-thumb" />
                </div>
              </button>
            </div>

            <div className="tg-drawer-footer">Telegram Web React • v10.9</div>
          </div>
        </>
      )}

      {/* ==================== MESSAGE CONTEXT MENU ==================== */}
      {msgMenu && (
        <div
          className="tg-context-menu"
          style={{ left: msgMenu.x, top: msgMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="tg-quick-reactions">
            {QUICK_REACTIONS.map((emoji) => (
              <button
                key={emoji}
                className="tg-quick-react-btn"
                onClick={() => {
                  toggleReaction(msgMenu.msg.id, emoji);
                  setMsgMenu(null);
                }}
              >
                {emoji}
              </button>
            ))}
          </div>

          <button
            className="tg-menu-item"
            onClick={() => {
              setReplyTo(msgMenu.msg);
              setMsgMenu(null);
              textareaRef.current?.focus();
            }}
          >
            <Icons.Reply />
            <span>Reply</span>
          </button>

          {msgMenu.msg.type === 'text' && (
            <button
              className="tg-menu-item"
              onClick={() => {
                navigator.clipboard?.writeText(msgMenu.msg.text);
                setMsgMenu(null);
                showToast('Text copied to clipboard');
              }}
            >
              <Icons.Copy />
              <span>Copy Text</span>
            </button>
          )}

          <button
            className="tg-menu-item"
            onClick={() => {
              setForwardMsg(msgMenu.msg);
              setMsgMenu(null);
            }}
          >
            <Icons.Forward />
            <span>Forward</span>
          </button>

          <button
            className="tg-menu-item"
            onClick={() => {
              handlePinMessage(msgMenu.msg.id);
              setMsgMenu(null);
            }}
          >
            <Icons.Pin size={17} />
            <span>
              {activeChat?.pinnedMessageId === msgMenu.msg.id ? 'Unpin' : 'Pin'}
            </span>
          </button>

          {msgMenu.msg.senderId === 'me' && msgMenu.msg.type === 'text' && (
            <button
              className="tg-menu-item"
              onClick={() => {
                setEditingMsg(msgMenu.msg);
                setDraft(msgMenu.msg.text);
                setReplyTo(null);
                setMsgMenu(null);
                textareaRef.current?.focus();
              }}
            >
              <Icons.Edit size={17} />
              <span>Edit</span>
            </button>
          )}

          <button
            className="tg-menu-item danger"
            onClick={() => {
              handleDeleteMessage(msgMenu.msg.id);
              setMsgMenu(null);
            }}
          >
            <Icons.Trash />
            <span>Delete</span>
          </button>
        </div>
      )}

      {/* ==================== CHAT LIST CONTEXT MENU ==================== */}
      {chatMenu && (
        <div
          className="tg-context-menu"
          style={{
            left: Math.min(chatMenu.x, window.innerWidth - 215),
            top: Math.min(chatMenu.y, window.innerHeight - 200),
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="tg-menu-item"
            onClick={() => {
              setChats((prev) =>
                prev.map((c) =>
                  c.id === chatMenu.chat.id ? { ...c, pinned: !c.pinned } : c
                )
              );
              setChatMenu(null);
            }}
          >
            <Icons.Pin size={17} />
            <span>{chatMenu.chat.pinned ? 'Unpin from top' : 'Pin to top'}</span>
          </button>

          <button
            className="tg-menu-item"
            onClick={() => {
              setChats((prev) =>
                prev.map((c) =>
                  c.id === chatMenu.chat.id ? { ...c, muted: !c.muted } : c
                )
              );
              setChatMenu(null);
            }}
          >
            <Icons.Bell />
            <span>{chatMenu.chat.muted ? 'Unmute' : 'Mute'}</span>
          </button>

          <button
            className="tg-menu-item"
            onClick={() => {
              setChats((prev) =>
                prev.map((c) =>
                  c.id === chatMenu.chat.id
                    ? { ...c, unreadCount: c.unreadCount > 0 ? 0 : 1 }
                    : c
                )
              );
              setChatMenu(null);
            }}
          >
            <Icons.DoubleCheck />
            <span>{chatMenu.chat.unreadCount > 0 ? 'Mark as Read' : 'Mark as Unread'}</span>
          </button>

          {chatMenu.chat.id !== 'saved' && (
            <button
              className="tg-menu-item danger"
              onClick={() => {
                setChats((prev) => prev.filter((c) => c.id !== chatMenu.chat.id));
                if (activeChatId === chatMenu.chat.id) setActiveChatId(null);
                setChatMenu(null);
                showToast('Chat deleted');
              }}
            >
              <Icons.Trash />
              <span>Delete Chat</span>
            </button>
          )}
        </div>
      )}

      {/* ==================== FORWARD MODAL ==================== */}
      {forwardMsg && (
        <div className="tg-modal-backdrop" onClick={() => setForwardMsg(null)}>
          <div className="tg-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tg-modal-header">
              <span>Forward to...</span>
              <button className="tg-icon-btn" onClick={() => setForwardMsg(null)}>
                <Icons.Close />
              </button>
            </div>
            <div className="tg-modal-body" style={{ padding: '8px' }}>
              {chats.map((c) => (
                <div
                  key={c.id}
                  className="tg-chat-item"
                  onClick={() => handleForwardToChat(c.id)}
                >
                  <Avatar chat={c} size="sm" />
                  <div className="tg-chat-content">
                    <div className="tg-chat-title">{c.title}</div>
                    <div className="tg-chat-preview" style={{ fontSize: 12.5 }}>
                      {c.statusText}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== NEW CHAT / GROUP MODAL ==================== */}
      {newChatModalOpen && (
        <div className="tg-modal-backdrop" onClick={() => setNewChatModalOpen(false)}>
          <div className="tg-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tg-modal-header">
              <span>{newChatType === 'group' ? 'New Group' : 'New Chat'}</span>
              <button className="tg-icon-btn" onClick={() => setNewChatModalOpen(false)}>
                <Icons.Close />
              </button>
            </div>
            <form className="tg-modal-body" onSubmit={handleCreateChat}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className={`tg-picker-tab ${newChatType === 'private' ? 'active' : ''}`}
                  onClick={() => setNewChatType('private')}
                >
                  Contact
                </button>
                <button
                  type="button"
                  className={`tg-picker-tab ${newChatType === 'group' ? 'active' : ''}`}
                  onClick={() => setNewChatType('group')}
                >
                  Group
                </button>
              </div>

              <input
                autoFocus
                className="tg-field-input"
                placeholder={newChatType === 'group' ? 'Group name...' : 'Contact name...'}
                value={newChatName}
                onChange={(e) => setNewChatName(e.target.value)}
              />

              <button
                type="submit"
                className="tg-btn-primary"
                disabled={!newChatName.trim()}
              >
                Create
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== CREATE POLL MODAL ==================== */}
      {pollModalOpen && (
        <div className="tg-modal-backdrop" onClick={() => setPollModalOpen(false)}>
          <div className="tg-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tg-modal-header">
              <span>New Poll</span>
              <button className="tg-icon-btn" onClick={() => setPollModalOpen(false)}>
                <Icons.Close />
              </button>
            </div>
            <form className="tg-modal-body" onSubmit={handleCreatePoll}>
              <input
                autoFocus
                className="tg-field-input"
                placeholder="Ask a question..."
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
              />
              {pollOptions.map((opt, idx) => (
                <input
                  key={idx}
                  className="tg-field-input"
                  placeholder={`Option ${idx + 1}`}
                  value={opt}
                  onChange={(e) =>
                    setPollOptions((prev) =>
                      prev.map((v, i) => (i === idx ? e.target.value : v))
                    )
                  }
                />
              ))}
              {pollOptions.length < 5 && (
                <button
                  type="button"
                  style={{ color: 'var(--tg-accent)', textAlign: 'left', fontWeight: 600 }}
                  onClick={() => setPollOptions((prev) => [...prev, ''])}
                >
                  + Add an option
                </button>
              )}
              <button
                type="submit"
                className="tg-btn-primary"
                disabled={
                  !pollQuestion.trim() || pollOptions.filter((o) => o.trim()).length < 2
                }
              >
                Create Poll
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== SETTINGS MODAL ==================== */}
      {settingsOpen && (
        <div className="tg-modal-backdrop" onClick={() => setSettingsOpen(false)}>
          <div className="tg-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tg-modal-header">
              <span>Settings</span>
              <button className="tg-icon-btn" onClick={() => setSettingsOpen(false)}>
                <Icons.Close />
              </button>
            </div>
            <div className="tg-modal-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="tg-avatar" style={{ background: CURRENT_USER.color }}>
                  MA
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600 }}>{CURRENT_USER.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--tg-accent)' }}>online</div>
                </div>
              </div>
              <div className="tg-info-row">
                <Icons.Phone size={18} />
                <div>
                  <div className="tg-info-row-val">{CURRENT_USER.phone}</div>
                  <div className="tg-info-row-label">Phone</div>
                </div>
              </div>
              <div className="tg-info-row">
                <span style={{ width: 18, textAlign: 'center', fontWeight: 700, color: 'var(--tg-text-secondary)' }}>@</span>
                <div>
                  <div className="tg-info-row-val">{CURRENT_USER.username}</div>
                  <div className="tg-info-row-label">Username</div>
                </div>
              </div>
              <div className="tg-info-row">
                <Icons.Info />
                <div>
                  <div className="tg-info-row-val">{CURRENT_USER.bio}</div>
                  <div className="tg-info-row-label">Bio</div>
                </div>
              </div>
              <div
                className="tg-drawer-item"
                style={{ padding: '8px 0' }}
                onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              >
                <span className="tg-drawer-item-left">
                  <Icons.Moon />
                  <span>Night Mode</span>
                </span>
                <div className={`tg-switch ${theme === 'dark' ? 'on' : ''}`}>
                  <div className="tg-switch-thumb" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== VOICE CALL OVERLAY ==================== */}
      {callState && (
        <div className="tg-modal-backdrop">
          <div className="tg-call-card">
            <div className="tg-call-ring">
              <Avatar chat={callState.chat} size="lg" />
            </div>
            <div style={{ fontSize: 22, fontWeight: 600 }}>{callState.chat.title}</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>
              {callState.seconds < 2
                ? 'Ringing...'
                : formatDuration(callState.seconds - 1)}
            </div>

            <div className="tg-call-actions">
              <button
                className={`tg-call-btn ${callState.speaker ? 'active' : ''}`}
                title="Speaker"
                onClick={() =>
                  setCallState((prev) => ({ ...prev, speaker: !prev.speaker }))
                }
              >
                <Icons.Volume />
              </button>

              <button
                className={`tg-call-btn ${callState.muted ? 'active' : ''}`}
                title="Mute"
                onClick={() =>
                  setCallState((prev) => ({ ...prev, muted: !prev.muted }))
                }
              >
                {callState.muted ? <Icons.MicOff /> : <Icons.Mic />}
              </button>

              <button
                className="tg-call-btn end"
                title="End Call"
                onClick={() => {
                  setCallState(null);
                  showToast('Call ended');
                }}
              >
                <Icons.Phone size={22} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PHOTO LIGHTBOX ==================== */}
      {lightbox && (
        <div className="tg-lightbox" onClick={() => setLightbox(null)}>
          <button className="tg-lightbox-close" onClick={() => setLightbox(null)}>
            <Icons.Close size={22} />
          </button>
          <img
            src={lightbox.url}
            alt="Full view"
            onClick={(e) => e.stopPropagation()}
          />
          {lightbox.caption && (
            <div className="tg-lightbox-caption">{lightbox.caption}</div>
          )}
        </div>
      )}

      {/* Toast */}
      {toast && <div className="tg-toast">{toast}</div>}
    </div>
  );
}
