// @ts-nocheck
import React, { useEffect, useRef, useState, useCallback } from "react";

/* ============================================================
   INLINE SVG ICONS
   ============================================================ */
interface SVGIconProps extends React.SVGProps<SVGSVGElement> {}

const ArrowRight: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);
const ArrowLeft: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
);
const ArrowUpRight: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
);
const ExternalLink: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" x2="21" y1="14" y2="3" /></svg>
);
const Target: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
);
const Lightbulb: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></svg>
);
const Users: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
);
const Zap: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
);
const Code2: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>
);
const FileSearch: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3" /><path d="m9 18-1.5-1.5" /><circle cx="5" cy="14" r="3" /></svg>
);
const Settings: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
);
const Palette: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" /></svg>
);
const ShoppingBag: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
);
const Stethoscope: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 4v3a8 8 0 0 0 8 8v0a8 8 0 0 0 8-8V4" /><path d="M12 15v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-3" /><circle cx="6" cy="16" r="2" /></svg>
);
const Mountain: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m8 3 4 8 5-5 5 15H2L8 3z" /></svg>
);
const Store: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" /><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" /><path d="M2 7h20" /><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 10V7" /></svg>
);
const Home: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></svg>
);
const Dumbbell: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14.4 14.4 9.6 9.6" /><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.767a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.829 2.828z" /><path d="m21.5 21.5-1.4-1.4" /><path d="M3.9 3.9 2.5 2.5" /><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.767-1.767a2 2 0 1 1 2.829-2.829l6.364 6.364a2 2 0 1 1-2.829 2.829l-1.767 1.767a2 2 0 1 1-2.829-2.829z" /></svg>
);
const Mail: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
);
const MapPin: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
);
const Send: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="22" x2="11" y1="2" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
);
const LinkedIn: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);
const QrCode: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="5" height="5" x="3" y="3" rx="1" /><rect width="5" height="5" x="16" y="3" rx="1" /><rect width="5" height="5" x="3" y="16" rx="1" />
    <path d="M21 16h-3a2 2 0 0 0-2 2v3" /><path d="M21 21v.01" /><path d="M12 7v3a2 2 0 0 1-2 2H7" />
    <path d="M3 12h.01" /><path d="M12 3h.01" /><path d="M12 16v.01" /><path d="M16 12h1" /><path d="M21 12v.01" /><path d="M12 21v-1" />
  </svg>
);
const Coffee: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M10 2v2" /><path d="M14 2v2" /><path d="M6 2v2" />
    <path d="M16 8a1 1 0 0 1 1 1v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h12z" /><path d="M17 11h1a3 3 0 0 1 0 6h-1" />
  </svg>
);
const Gamepad2: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="6" x2="10" y1="11" y2="11" /><line x1="8" x2="8" y1="9" y2="13" />
    <line x1="15" x2="15.01" y1="12" y2="12" /><line x1="18" x2="18.01" y1="10" y2="10" />
    <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
  </svg>
);
const Keyboard: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M10 8h.01" /><path d="M12 12h.01" /><path d="M14 8h.01" /><path d="M16 12h.01" /><path d="M18 8h.01" /><path d="M6 8h.01" /><path d="M7 16h10" /><path d="M8 12h.01" /><rect width="20" height="16" x="2" y="4" rx="2" /></svg>
);
const FileCode: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m10 12.5-2 2.5 2 2.5" /><path d="m14 12.5 2 2.5-2 2.5" /></svg>
);
const Braces: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" /><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" /></svg>
);
const Database: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" /></svg>
);
const Terminal: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="4 17 10 11 4 5" /><line x1="12" x2="20" y1="19" y2="19" /></svg>
);
const Plug: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22v-5" /><path d="M9 8V2" /><path d="M15 8V2" /><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" /></svg>
);
const Smartphone: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
);
const LayoutDashboard: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>
);
const Gauge: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg>
);
const Search: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
);
const ClipboardCheck: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" /></svg>
);
const Hash: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 9h16" /><path d="M4 15h16" /><path d="M10 3 8 21" /><path d="M16 3l-2 18" /></svg>
);
const Pencil: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
);
const Sparkles: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" /></svg>
);
const TrendingUp: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>
);

/* ============================================================
   DATA
   ============================================================ */
const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const SKILL_GROUPS = [
  {
    key: "dev",
    title: "Development",
    tagline: "Clean, fast and maintainable code",
    icon: Code2,
    skills: [
      { icon: FileCode, title: "HTML5 & CSS3", desc: "Semantic markup and modern styling with Flexbox, Grid and animations.", level: 95 },
      { icon: Braces, title: "JavaScript & TypeScript", desc: "Interactive, type-safe front-end logic and modern ES features.", level: 90 },
      { icon: Database, title: "PHP & MySQL", desc: "Dynamic, database-driven websites and server-side applications.", level: 85 },
      { icon: Terminal, title: "Python", desc: "Scripting, automation and data tasks that save hours of manual work.", level: 80 },
      { icon: Plug, title: "API Integration", desc: "Connecting third-party services and REST APIs into your website.", level: 88 },
    ],
  },
  {
    key: "design",
    title: "Design & Performance",
    tagline: "Beautiful on every screen, quick to load",
    icon: Palette,
    skills: [
      { icon: Smartphone, title: "Responsive Web Design", desc: "Layouts that adapt perfectly from mobile to widescreen.", level: 94 },
      { icon: LayoutDashboard, title: "UI/UX Design", desc: "Intuitive interfaces focused on usability and conversions.", level: 86 },
      { icon: Gauge, title: "Website Performance Optimization", desc: "Faster load times, better Core Web Vitals and smoother UX.", level: 85 },
    ],
  },
  {
    key: "seo",
    title: "Search Engine Optimization",
    tagline: "Rank higher, get found, grow organic traffic",
    icon: Search,
    skills: [
      { icon: Settings, title: "Technical SEO", desc: "Crawlability, indexing, site speed and structured data.", level: 92 },
      { icon: FileSearch, title: "On-Page SEO", desc: "Titles, meta tags, headings and content that match search intent.", level: 90 },
      { icon: ClipboardCheck, title: "SEO Auditing", desc: "In-depth site audits that uncover issues and growth opportunities.", level: 88 },
      { icon: Hash, title: "Keyword Research", desc: "Finding high-value keywords your customers actually search for.", level: 90 },
      { icon: ShoppingBag, title: "E-commerce SEO", desc: "Product and category optimization that turns searches into sales.", level: 87 },
    ],
  },
  {
    key: "marketing",
    title: "Marketing & AI",
    tagline: "Strategy, content and smart automation",
    icon: Sparkles,
    skills: [
      { icon: TrendingUp, title: "SEO & Digital Marketing", desc: "Campaigns and strategy aligned with measurable business goals.", level: 85 },
      { icon: Pencil, title: "Content Writing", desc: "Clear, engaging, search-friendly copy for web and brands.", level: 90 },
      { icon: Sparkles, title: "AI Tools & Prompt Engineering", desc: "Using AI to speed up research, content and development work.", level: 92 },
    ],
  },
];

const TOTAL_SKILLS = SKILL_GROUPS.reduce((n, g) => n + g.skills.length, 0);

const SEO_PROJECTS = [
  {
    url: "https://www.ninja-vapes.co.uk/",
    domain: "ninja-vapes.co.uk",
    name: "Ninja Vapes UK",
    desc: "UK online vape store design — e-liquids, pod kits, fast browsing layout, and user experience.",
    img: "images/Ninja Vapes card image.png",
    imgFit: "contain",
    icon: Store,
    tags: ["E-commerce", "UI Design"],
  },
  {
    url: "https://www.vapesuite.co.uk",
    domain: "vapesuite.co.uk",
    name: "Vapesuite",
    desc: "Boosted organic website traffic and engagement through strategic SEO campaigns.",
    img: "https://www.webcomforts.com/mtill-uploads/files/vapesuite-web-design-191.webp",
    imgFit: "cover",
    icon: Store,
    tags: ["E-commerce", "SEO Optimization", "United Kingdom"],
  },
  {
    url: "https://www.webcomforts.com",
    domain: "webcomforts.com",
    name: "Webcomforts",
    desc: "SEO strategies to improve website rankings, increase organic traffic",
    img: "images/Webcomforts.png",
    imgFit: "contain",
    icon: Store,
    tags: ["Web Design", "Development"],
  },
  {
    url: "https://bedsuite.co.uk/",
    domain: "bedsuite.co.uk",
    name: "bedsuite.co.uk",
    desc: "Furniture & home furnishings e-commerce, UK — strategic SEO, content strategy, and meta optimization.",
    img: "https://www.webcomforts.com/mtill-uploads/files/e-commerce-web-design-59.webp",
    imgFit: "cover",
    icon: ShoppingBag,
    tags: ["E-commerce", "On-Page SEO"],
  },
  {
    url: "https://www.kdicislamabad.com/",
    domain: "kdicislamabad.com",
    name: "KDIC Islamabad",
    desc: "UK-standard dental clinic in Islamabad — Local SEO strategy, keyword optimization, and search rankings.",
    img: "https://www.webcomforts.com/mtill-uploads/files/dental-web-design-61.webp",
    imgFit: "cover",
    icon: Stethoscope,
    tags: ["Healthcare", "Local SEO"],
  },
  {
    url: "https://www.naataudio.com",
    domain: "naataudio.com",
    name: "NaatAudio",
    desc: "Optimized an Islamic audio streaming platform, enhancing search engine visibility, SEO keywords, and user reach.",
    img: "https://www.naataudio.com/assets/img/new-logo/naat_audio_Logo_up.svg",
    imgFit: "contain",
    icon: Store,
    tags: ["Audio Streaming", "Technical SEO"],
  },
  {
    url: "https://www.epoxyres-it.co.uk/",
    domain: "epoxyres-it.co.uk",
    name: "Epoxy Res-IT",
    desc: "Optimized a UK epoxy resin e-commerce store, enhancing search discovery, organic reach, and conversions.",
    img: "https://www.webcomforts.com/mtill-uploads/files/epoxy-res-it-293.webp",
    imgFit: "cover",
    icon: Store,
    tags: ["E-commerce", "SEO Strategy"],
  },
  {
    url: "https://www.hiddenhills.pk/",
    domain: "hiddenhills.pk",
    name: "Hidden Hills",
    desc: "Luxury hotel & resort website design in Mansehra, KPK — accommodations, dining, events, and booking flow.",
    img: "https://www.webcomforts.com/mtill-uploads/files/hotel-web-design-60.webp",
    imgFit: "cover",
    icon: Mountain,
    tags: ["Hospitality", "Booking Site"],
  },
];

const WEB_DESIGN_PROJECTS = [
  {
    url: "https://aashir-nova-estates.vercel.app/",
    domain: "aashir-nova-estates.vercel.app",
    name: "Nova Estates",
    desc: "Modern real estate showcase site — property listings, agent branding, and a clean browsing experience.",
    img: "images/nova-estates-profile.png",
    imgFit: "cover",
    icon: Home,
    tags: ["Real Estate", "Web Design"],
  },
  {
    url: "https://aashir-luxefit.vercel.app/",
    domain: "aashir-luxefit.vercel.app",
    name: "Luxe Fit",
    desc: "Bold, energetic gym and fitness brand website with class schedules, membership plans, and visual identity.",
    img: "images/luxefite-profile.png",
    imgFit: "cover",
    icon: Dumbbell,
    tags: ["Gym", "Web Design"],
  },
  {
    url: "https://aashir-aura-coffee.vercel.app",
    domain: "aashir-aura-coffee.vercel.app",
    name: "Aura Coffee",
    desc: "Designed and developed a modern, responsive web application and branding experience for a premium coffee shop.",
    img: "/images/aura-coffee-profile.png",
    imgFit: "cover",
    icon: Coffee,
    tags: ["Web Design", "React", "E-commerce"],
  },
  {
    url: "https://zaheer-sports-and-uniforms.vercel.app",
    domain: "zaheer-sports-and-uniforms.vercel.app",
    name: "Zaheer Sports & Uniforms",
    desc: "Professional e-commerce web development and UI/UX design solutions.",
    img: "images/Zaheer Sports profile.png",
    imgFit: "scale-down",
    icon: Store,
    tags: ["Design E-commerce Store", "Development"],
  },
];

const WEB_GAMES_PROJECTS = [
  {
    url: "https://flappy-bird-by-aashir.vercel.app/",
    domain: "flappy-bird-by-aashir.vercel.app",
    name: "Flappy Bird",
    desc: "A playable browser remake of the classic Flappy Bird — tap or click to flap, dodge the pipes, and beat your high score.",
    img: "/images/flappy-birds-icon.jfif",
    imgFit: "cover",
    icon: Gamepad2,
    tags: ["Web Game", "JavaScript", "Playable"],
  },
];

const TOOLS_PROJECTS = [
  {
    url: "https://aashir-qr-generator.vercel.app/",
    domain: "aashir-qr-generator.vercel.app",
    name: "QR Generator",
    desc: "A fast and customizable QR code generator — create, style, and download QR codes instantly for URLs, text, and more.",
    img: "images/Qr gen icon.png",
    imgFit: "contain",
    icon: QrCode,
    tags: ["Tool", "Web App"],
  },
  {
    url: "https://typemaster-pro-by-aashir.vercel.app",
    domain: "typemaster-pro-by-aashir.vercel.app",
    name: "Type Master Pro",
    desc: "A typing speed and accuracy trainer — practice, track your WPM, and sharpen your typing skills right in the browser.",
    img: "images/typemaster pro icon.png",
    imgFit: "contain",
    icon: Keyboard,
    tags: ["Tool", "Web App", "Typing"],
  },
];

const PROJECT_GROUPS = [
  { key: "seo", tab: "SEO", title: "SEO", accent: "Projects", desc: "Rankings, organic traffic and technical optimization for real client sites.", icon: FileSearch, label: "SEO", items: SEO_PROJECTS },
  { key: "web", tab: "Web Design", title: "Web Design &", accent: "Development", desc: "Live websites designed and built from scratch — from concept to deployment.", icon: Code2, label: "Web", items: WEB_DESIGN_PROJECTS },
  { key: "games", tab: "Web Games", title: "Web", accent: "Games", desc: "Browser games I developed — click a card to play instantly.", icon: Gamepad2, label: "Game", items: WEB_GAMES_PROJECTS },
  { key: "tools", tab: "Tools", title: "Tools I", accent: "Built", desc: "Handy web tools and utilities I designed, built and shipped.", icon: Settings, label: "Tool", items: TOOLS_PROJECTS },
];

const WHATSAPP_IMG = "/images/whatsapp.svg";
const PROFILE_IMG = "https://z-cdn-media.chatglm.cn/files/20f88d85-236a-491b-9288-11ede87d363f.png?auth_key=1882906137-c210396973e54324af80563658ce48c0-0-f125cb28b7727a158eaf54bbff4f435b";

/* ============================================================
   GLOBAL STYLES — CAMERA SCROLL + ULTRA ANIMATION SYSTEM
   ============================================================ */
const GlobalStyles: React.FC = () => (
  <style>{`
    :root {
      --accent: #6c5ce7;
      --accent-soft: rgba(108, 92, 231, 0.12);
      --accent-glow: rgba(108, 92, 231, 0.35);
      --bg: #05050a;
      --bg-elevated: #0c0c14;
      --bg-card: #11111b;
      --border: rgba(255,255,255,0.08);
      --text: #f1f5f9;
      --text-muted: #94a3b8;
      --text-dim: #64748b;
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; background: var(--bg); color: var(--text); }

    .pf-root {
      font-family: 'Geist', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      overflow-x: hidden;
      position: relative;
      min-height: 100vh;
      perspective: 1200px;
    }

    /* ===== SCROLL PROGRESS ===== */
    .scroll-progress {
      position: fixed;
      top: 0; left: 0;
      height: 3px;
      background: linear-gradient(90deg, #6c5ce7, #a78bfa, #c4b5fd);
      z-index: 9999;
      width: 0%;
      box-shadow: 0 0 20px var(--accent-glow);
      transition: width 0.08s linear;
    }

    /* ===== CURSOR GLOW ===== */
    .cursor-glow {
      position: fixed;
      top: 0; left: 0;
      width: 600px; height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(108,92,231,0.12) 0%, transparent 65%);
      pointer-events: none;
      z-index: 5;
      transform: translate(-1000px, -1000px);
      transition: transform 0.08s linear;
      mix-blend-mode: screen;
    }
    @media (max-width: 1024px) { .cursor-glow { display: none; } }

    /* ===== CAMERA SCENE ===== */
    .camera-scene {
      position: relative;
      transform-style: preserve-3d;
    }

    /* ===== NAV ===== */
    .nav {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 50;
      transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
      background: transparent;
      border-bottom: 1px solid transparent;
    }
    .nav.scrolled {
      background: rgba(5,5,10,0.75);
      backdrop-filter: blur(20px) saturate(1.4);
      border-bottom-color: var(--border);
      box-shadow: 0 10px 40px -10px rgba(0,0,0,0.5);
    }
    .nav-link {
      position: relative;
      padding: 0.4rem 0;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-muted);
      transition: color 0.3s;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -2px; left: 50%;
      width: 0; height: 2px;
      background: var(--accent);
      transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
      transform: translateX(-50%);
      border-radius: 2px;
    }
    .nav-link:hover, .nav-link.active { color: #fff; }
    .nav-link:hover::after, .nav-link.active::after { width: 100%; }

    /* ===== BUTTONS ===== */
    .btn-primary {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #6c5ce7, #8b7cf0);
      color: #fff;
      font-weight: 600;
      letter-spacing: 0.04em;
      border: none;
      border-radius: 12px;
      transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
      box-shadow: 0 8px 30px -8px var(--accent-glow);
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 40px -8px var(--accent-glow);
    }
    .btn-primary::before {
      content: '';
      position: absolute;
      top: 0; left: -120%;
      width: 60%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
      transform: skewX(-25deg);
    }
    .btn-primary:hover::before { animation: shine 0.7s ease; }
    @keyframes shine { 100% { left: 160%; } }

    .btn-ghost {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 12px;
      font-weight: 600;
      transition: all 0.3s;
    }
    .btn-ghost:hover {
      border-color: var(--accent);
      background: var(--accent-soft);
      transform: translateY(-2px);
    }

    /* ===== HERO ===== */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      position: relative;
      overflow: hidden;
      padding-top: 80px;
    }
    .hero-bg-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
      pointer-events: none;
      will-change: transform;
    }
    .hero-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(108,92,231,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(108,92,231,0.03) 1px, transparent 1px);
      background-size: 60px 60px;
      mask-image: radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent);
      pointer-events: none;
    }

    /* Word reveal */
    .word-in {
      display: inline-block;
      opacity: 0;
      transform: translateY(40px) rotateX(40deg);
      animation: wordReveal 0.9s cubic-bezier(0.16,1,0.3,1) forwards;
      transform-origin: center bottom;
    }
    @keyframes wordReveal {
      to { opacity: 1; transform: translateY(0) rotateX(0); }
    }

    /* Profile card 3D */
    .profile-card {
      position: relative;
      border-radius: 24px;
      overflow: hidden;
      background: var(--bg-card);
      border: 1px solid var(--border);
      box-shadow:
        0 40px 80px -20px rgba(0,0,0,0.6),
        0 0 0 1px rgba(255,255,255,0.04),
        inset 0 1px 0 rgba(255,255,255,0.06);
      transition: transform 0.15s ease-out;
      will-change: transform;
    }
    .profile-ring {
      position: absolute;
      inset: -3px;
      border-radius: 26px;
      background: conic-gradient(from 0deg, #6c5ce7, transparent 40%, transparent 60%, #a78bfa, #6c5ce7);
      opacity: 0.5;
      animation: spinSlow 18s linear infinite;
      z-index: -1;
      filter: blur(1px);
    }
    @keyframes spinSlow { to { transform: rotate(360deg); } }

    /* Floating particles */
    .particle {
      position: absolute;
      width: 4px; height: 4px;
      background: var(--accent);
      border-radius: 50%;
      opacity: 0.4;
      animation: floatParticle 8s ease-in-out infinite;
    }
    @keyframes floatParticle {
      0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
      50% { transform: translateY(-30px) scale(1.3); opacity: 0.7; }
    }

    /* ===== MARQUEE ===== */
    .marquee {
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      background: var(--bg-elevated);
      padding: 18px 0;
      overflow: hidden;
    }
    .marquee-track {
      display: flex;
      width: max-content;
      animation: marquee 28s linear infinite;
    }
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    /* ===== SECTION BASE ===== */
    .section {
      position: relative;
      padding: 120px 0;
      overflow: hidden;
    }
    .section-label {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 16px;
      display: block;
    }

    /* ===== CAMERA REVEAL ===== */
    .cam-reveal {
      opacity: 0;
      transform: translateY(60px) scale(0.96);
      transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1);
      will-change: opacity, transform;
    }
    .cam-reveal.revealed {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    .cam-reveal-left {
      opacity: 0;
      transform: translateX(-80px) rotateY(12deg);
      transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1);
    }
    .cam-reveal-left.revealed {
      opacity: 1;
      transform: translateX(0) rotateY(0);
    }
    .cam-reveal-right {
      opacity: 0;
      transform: translateX(80px) rotateY(-12deg);
      transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1);
    }
    .cam-reveal-right.revealed {
      opacity: 1;
      transform: translateX(0) rotateY(0);
    }

    /* Parallax layers */
    .parallax-slow { will-change: transform; }
    .parallax-fast { will-change: transform; }

    /* ===== ABOUT ===== */
    .about-img-wrap {
      position: relative;
      border-radius: 24px;
      overflow: hidden;
      border: 1px solid var(--border);
      box-shadow: 0 30px 60px -20px rgba(0,0,0,0.5);
      transition: transform 0.2s ease-out;
      will-change: transform;
    }
    .about-badge {
      position: absolute;
      bottom: 24px; left: 24px;
      background: linear-gradient(135deg, #6c5ce7, #8b7cf0);
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 10px 18px;
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(108,92,231,0.4);
    }

    .trait-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 22px;
      transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
      position: relative;
      overflow: hidden;
    }
    .trait-card:hover {
      border-color: rgba(108,92,231,0.4);
      transform: translateY(-6px);
      box-shadow: 0 20px 40px -15px rgba(108,92,231,0.25);
    }
    .trait-card:hover .trait-icon {
      background: var(--accent);
      color: #fff;
      transform: scale(1.08);
    }
    .trait-icon {
      width: 44px; height: 44px;
      border-radius: 12px;
      background: var(--accent-soft);
      color: var(--accent);
      display: flex; align-items: center; justify-content: center;
      margin-bottom: 14px;
      transition: all 0.35s;
    }

    /* ===== SKILLS ===== */
    .skill-tab {
      display: flex;
      align-items: center;
      gap: 14px;
      width: 100%;
      text-align: left;
      padding: 16px 18px;
      border-radius: 16px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      cursor: pointer;
      transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
      color: inherit;
    }
    .skill-tab:hover {
      border-color: rgba(108,92,231,0.35);
      transform: translateX(6px);
    }
    .skill-tab.active {
      border-color: var(--accent);
      background: linear-gradient(135deg, rgba(108,92,231,0.15), rgba(108,92,231,0.04));
      box-shadow: 0 12px 30px -12px var(--accent-glow);
    }
    .skill-tab-icon {
      width: 44px; height: 44px;
      border-radius: 12px;
      background: var(--accent-soft);
      color: var(--accent);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      transition: all 0.3s;
    }
    .skill-tab.active .skill-tab-icon {
      background: var(--accent);
      color: #fff;
      box-shadow: 0 8px 20px -6px var(--accent-glow);
    }

    .skill-panel {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 28px;
      position: relative;
      overflow: hidden;
      animation: panelIn 0.5s cubic-bezier(0.16,1,0.3,1);
    }
    .skill-panel::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(90deg, #6c5ce7, #a78bfa, transparent);
    }
    @keyframes panelIn {
      from { opacity: 0; transform: translateY(20px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .skill-row {
      display: flex;
      gap: 16px;
      padding: 14px 10px;
      border-radius: 14px;
      transition: background 0.25s;
    }
    .skill-row:hover { background: rgba(108,92,231,0.06); }
    .skill-row + .skill-row { border-top: 1px solid rgba(255,255,255,0.04); }

    .skill-bar {
      height: 6px;
      background: rgba(255,255,255,0.06);
      border-radius: 99px;
      overflow: hidden;
      margin-top: 10px;
    }
    .skill-bar-fill {
      height: 100%;
      border-radius: 99px;
      background: linear-gradient(90deg, #6c5ce7, #a78bfa);
      transform-origin: left;
      animation: barGrow 1.1s cubic-bezier(0.16,1,0.3,1) both;
    }
    @keyframes barGrow {
      from { transform: scaleX(0); }
    }

    /* ===== PROJECTS ===== */
    .pj-tabs {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 6px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      padding: 6px;
      border-radius: 999px;
    }
    .pj-tab {
      font-size: 13px;
      font-weight: 600;
      padding: 10px 18px;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: var(--text-muted);
      cursor: pointer;
      transition: all 0.3s;
    }
    .pj-tab:hover { color: #fff; background: rgba(108,92,231,0.1); }
    .pj-tab.active {
      background: var(--accent);
      color: #fff;
      box-shadow: 0 6px 20px -6px var(--accent-glow);
    }

    .fw-card {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 20px;
      overflow: hidden;
      text-decoration: none;
      color: inherit;
      transition: all 0.45s cubic-bezier(0.16,1,0.3,1);
      position: relative;
    }
    .fw-card:hover {
      transform: translateY(-10px) scale(1.02);
      border-color: rgba(108,92,231,0.4);
      box-shadow: 0 30px 60px -20px rgba(108,92,231,0.3);
    }
    .fw-media {
      position: relative;
      height: 200px;
      overflow: hidden;
      background: #0a0a12;
    }
    .fw-media img {
      width: 100%; height: 100%;
      transition: transform 0.7s cubic-bezier(0.16,1,0.3,1);
    }
    .fw-card:hover .fw-media img { transform: scale(1.08); }
    .fw-media-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(5,5,10,0.7), transparent 55%);
      opacity: 0;
      transition: opacity 0.4s;
    }
    .fw-card:hover .fw-media-overlay { opacity: 1; }

    .fw-badge {
      position: absolute;
      top: 14px; left: 14px;
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(0,0,0,0.6);
      backdrop-filter: blur(8px);
      color: #fff;
      font-size: 10px; font-weight: 700;
      letter-spacing: 0.1em; text-transform: uppercase;
      padding: 6px 12px;
      border-radius: 999px;
      z-index: 2;
    }
    .fw-badge i {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: #22c55e;
      animation: pulseDot 1.6s infinite;
    }
    @keyframes pulseDot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.3); }
    }

    .fw-domain {
      position: absolute;
      bottom: 14px; left: 14px;
      max-width: calc(100% - 28px);
      background: rgba(255,255,255,0.92);
      color: #1e293b;
      font-size: 11px; font-weight: 600;
      font-family: monospace;
      padding: 5px 12px;
      border-radius: 8px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      z-index: 2;
    }

    /* ===== CONTACT ===== */
    .contact-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 36px;
      box-shadow: 0 30px 60px -25px rgba(0,0,0,0.5);
    }
    .input-field {
      width: 100%;
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px 18px;
      color: var(--text);
      font-size: 14px;
      transition: all 0.3s;
      outline: none;
    }
    .input-field:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 4px rgba(108,92,231,0.15);
      background: rgba(108,92,231,0.04);
    }
    .input-field::placeholder { color: var(--text-dim); }

    /* ===== FOOTER ===== */
    .footer {
      border-top: 1px solid var(--border);
      background: var(--bg-elevated);
      padding: 80px 0 40px;
    }

    /* ===== WHATSAPP FLOAT ===== */
    .wa-float {
      position: fixed;
      bottom: 28px; left: 28px;
      z-index: 40;
      animation: floatY 3.5s ease-in-out infinite;
    }
    @keyframes floatY {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    .wa-btn {
      width: 56px; height: 56px;
      border-radius: 18px;
      background: #25D366;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 12px 30px -8px rgba(37,211,102,0.5);
      transition: all 0.3s;
    }
    .wa-btn:hover { transform: scale(1.1); }

    /* ===== TOAST ===== */
    .toast {
      position: fixed;
      bottom: 32px; right: 32px;
      z-index: 60;
      background: var(--bg-card);
      border: 1px solid rgba(108,92,231,0.3);
      padding: 16px 24px;
      border-radius: 14px;
      box-shadow: 0 20px 40px -15px rgba(0,0,0,0.5);
      transform: translateY(100px);
      opacity: 0;
      transition: all 0.45s cubic-bezier(0.16,1,0.3,1);
      display: flex; align-items: center; gap: 12px;
    }
    .toast.show { transform: translateY(0); opacity: 1; }

    /* ===== STATS ===== */
    .stat-num {
      font-size: 2.5rem;
      font-weight: 700;
      letter-spacing: -0.03em;
      background: linear-gradient(135deg, #fff, #a78bfa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* ===== UTILS ===== */
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }
    @media (min-width: 1280px) {
      .container { max-width: 1280px; }
    }

    /* Reduce motion */
    @media (prefers-reduced-motion: reduce) {
      .cam-reveal, .cam-reveal-left, .cam-reveal-right,
      .word-in, .skill-bar-fill, .profile-ring {
        animation: none !important;
        transition: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `}</style>
);

/* ============================================================
   HELPERS
   ============================================================ */
const WordReveal: React.FC<{ text: string; delay?: number; className?: string }> = ({ text, delay = 0, className = "" }) => {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span
          key={i}
          className={`word-in ${className}`}
          style={{ animationDelay: `${delay + i * 0.09}s`, marginRight: "0.3em" }}
        >
          {w}
        </span>
      ))}
    </>
  );
};

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <LinkedIn className={className} strokeWidth={1.8} />
);

/* Project Card */
interface ProjectCardProps {
  p: any;
  label: string;
  index: number;
  total: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ p, label, index, total }) => {
  const Icon = p.icon;
  const cover = p.imgFit === "cover";
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      title={`View ${p.name}`}
      className="fw-card group"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className="fw-media" style={cover ? {} : { background: "#0a0a12", padding: "20px" }}>
        <img
          src={p.img}
          alt={p.name}
          width={480}
          height={260}
          draggable={false}
          style={{ objectFit: cover ? "cover" : p.imgFit === "scale-down" ? "scale-down" : "contain" }}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="fw-media-overlay" />
        <div className="fw-badge"><i aria-hidden="true" />Live</div>
        <div className="fw-domain">{p.domain}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "22px 22px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-dim)", fontWeight: 600 }}>
            {label} · {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span style={{ width: 28, height: 28, borderRadius: 8, background: "var(--accent-soft)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>

        <h4 style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 17, fontWeight: 600, marginBottom: 8, color: "#f1f5f9", transition: "color 0.3s" }}>
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</span>
          <ArrowUpRight style={{ width: 15, height: 15, color: "var(--text-dim)", flexShrink: 0, transition: "all 0.3s" }} />
        </h4>

        <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-muted)", marginBottom: 16, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {p.desc}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
          {p.tags.map((tag: string) => (
            <span key={tag} style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, color: "var(--accent)", background: "var(--accent-soft)", border: "1px solid rgba(108,92,231,0.2)", padding: "4px 10px", borderRadius: 999 }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent)" }}>
            View Project <ArrowRight style={{ width: 13, height: 13 }} />
          </span>
          <span style={{ width: 32, height: 32, borderRadius: "50%", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-dim)", transition: "all 0.3s" }}>
            <ArrowUpRight style={{ width: 13, height: 13 }} />
          </span>
        </div>
      </div>
    </a>
  );
};

/* ============================================================
   MAIN APP
   ============================================================ */
export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [projectTab, setProjectTab] = useState("all");
  const [activeSkillGroup, setActiveSkillGroup] = useState(SKILL_GROUPS[0].key);

  const activeSkill = SKILL_GROUPS.find((g) => g.key === activeSkillGroup) || SKILL_GROUPS[0];

  const progressBarRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const aboutImgRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  /* ---- Camera scroll + progress + nav ---- */
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (progressBarRef.current) {
          progressBarRef.current.style.width = pct + "%";
        }
        setNavScrolled(scrollTop > 40);

        // Active section
        let current = "";
        sections.forEach((section) => {
          const top = (section as HTMLElement).offsetTop - 220;
          if (scrollTop >= top) {
            const id = section.getAttribute("id");
            if (id) current = id;
          }
        });
        setActiveSection(current);

        // Parallax orbs
        document.querySelectorAll(".parallax-slow").forEach((el) => {
          (el as HTMLElement).style.transform = `translateY(${scrollTop * 0.15}px)`;
        });
        document.querySelectorAll(".parallax-fast").forEach((el) => {
          (el as HTMLElement).style.transform = `translateY(${scrollTop * 0.28}px)`;
        });

        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- Cursor glow ---- */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* ---- Camera reveal observer ---- */
  useEffect(() => {
    const els = document.querySelectorAll(".cam-reveal, .cam-reveal-left, .cam-reveal-right");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [projectTab, activeSkillGroup]);

  /* ---- 3D tilt helpers ---- */
  const handleTilt = useCallback((e: React.MouseEvent<HTMLDivElement>, ref: React.RefObject<HTMLDivElement>, intensity = 10) => {
    const card = ref.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${px * intensity}deg) rotateX(${-py * intensity}deg) scale(1.03)`;
  }, []);

  const resetTilt = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) ref.current.style.transform = "";
  }, []);

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 4000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast("Please fill in all required fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      const endpoint = (import.meta as any).env?.VITE_CONTACT_FORM_ENDPOINT;
      if (!endpoint || endpoint.includes("YOUR_FORM_ID")) {
        throw new Error("Form endpoint not configured");
      }
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Request failed");
      showToast("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      showToast("Couldn't send right now — please email me directly instead.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToHash = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="pf-root">
      <GlobalStyles />

      <div ref={progressBarRef} className="scroll-progress" />
      <div ref={cursorGlowRef} className="cursor-glow" />

      {/* ========== NAV ========== */}
      <nav className={`nav ${navScrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", height: 72 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,#6c5ce7,#8b7cf0)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", boxShadow: "0 4px 16px rgba(108,92,231,0.4)" }}>
                <img src="images/updated img logo.webp" alt="Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <span style={{ fontWeight: 600, letterSpacing: "-0.02em", display: "none" }} className="sm:block">
                Muhammad Aashir
              </span>
            </div>

            <div style={{ display: "none", alignItems: "center", gap: 32 }} className="md:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToHash(e, link.href)}
                  className={`nav-link ${activeSection === link.href.slice(1) ? "active" : ""}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10 }}>
              <a
                href="https://wa.me/923203530366"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-muted)", fontWeight: 500, padding: "8px 12px", borderRadius: 10, transition: "color 0.3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                <img src={WHATSAPP_IMG} alt="WhatsApp" style={{ width: 16, height: 16 }} loading="lazy" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-muted)", fontWeight: 500, padding: "8px 12px", borderRadius: 10, transition: "color 0.3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                <LinkedInIcon className="w-4 h-4" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToHash(e, "#contact")}
                className="btn-primary"
                style={{ fontSize: 12, padding: "11px 22px", textTransform: "uppercase" }}
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-bg-orb parallax-slow" style={{ top: -80, right: -100, width: 520, height: 520, background: "#6c5ce7", opacity: 0.18 }} />
        <div className="hero-bg-orb parallax-fast" style={{ bottom: -60, left: -80, width: 420, height: 420, background: "#16a34a", opacity: 0.1 }} />

        {/* floating particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              top: `${15 + i * 10}%`,
              left: `${8 + (i % 4) * 22}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + i}s`,
            }}
          />
        ))}

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48, alignItems: "center" }} className="lg:grid-cols-2">
            <div style={{ order: 2 }} className="lg:order-1">
              <div className="cam-reveal" style={{ transitionDelay: "0.05s" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "var(--accent-soft)", border: "1px solid rgba(108,92,231,0.3)", borderRadius: 999, padding: "8px 16px", marginBottom: 28 }}>
                  <span style={{ width: 8, height: 8, background: "var(--accent)", borderRadius: "50%", boxShadow: "0 0 0 0 rgba(108,92,231,0.5)", animation: "pulseDot 2s infinite" }} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#c4b5fd", letterSpacing: "0.04em" }}>Available for Work</span>
                </div>
              </div>

              <h1 style={{ fontWeight: 700, lineHeight: 1.05, marginBottom: 24, perspective: 800 }}>
                <div style={{ fontSize: "clamp(1.4rem, 3vw, 1.8rem)", color: "var(--text-muted)", marginBottom: 4 }}>
                  <WordReveal text="Hi, I'm" delay={0.15} />
                </div>
                <div style={{ fontSize: "clamp(2.8rem, 7vw, 4.5rem)", background: "linear-gradient(135deg, #fff 30%, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  <WordReveal text="Muhammad" delay={0.35} />
                </div>
                <div style={{ fontSize: "clamp(2.2rem, 5.5vw, 3.6rem)", color: "#e2e8f0" }}>
                  <WordReveal text="Aashir" delay={0.55} />
                </div>
              </h1>

              <p className="cam-reveal" style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "var(--text-muted)", lineHeight: 1.7, maxWidth: 480, marginBottom: 36, transitionDelay: "0.7s" }}>
                A passionate professional dedicated to creating impactful solutions and driving innovation through technology and creativity.
              </p>

              <div className="cam-reveal" style={{ display: "flex", flexWrap: "wrap", gap: 14, transitionDelay: "0.85s" }}>
                <a
                  href="#projects"
                  onClick={(e) => scrollToHash(e, "#projects")}
                  className="btn-primary"
                  style={{ fontSize: 13, padding: "16px 28px", display: "inline-flex", alignItems: "center", gap: 10, textTransform: "uppercase" }}
                >
                  View My Work
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  style={{ fontSize: 13, padding: "16px 28px", display: "inline-flex", alignItems: "center", gap: 10, textTransform: "uppercase" }}
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn Profile
                </a>
              </div>

              <div className="cam-reveal" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 56, paddingTop: 40, borderTop: "1px solid var(--border)", transitionDelay: "1s" }}>
                {[
                  ["2+", "Years Exp."],
                  ["10+", "Projects"],
                  ["100%", "Dedication"],
                ].map(([num, label]) => (
                  <div key={label}>
                    <div className="stat-num">{num}</div>
                    <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile */}
            <div style={{ order: 1, display: "flex", justifyContent: "center" }} className="lg:order-2 lg:justify-end">
              <div className="cam-reveal" style={{ position: "relative", transitionDelay: "0.25s" }}>
                <div className="profile-ring" />
                <div
                  ref={heroImgRef}
                  className="profile-card"
                  onMouseMove={(e) => handleTilt(e, heroImgRef, 12)}
                  onMouseLeave={() => resetTilt(heroImgRef)}
                  style={{ width: "min(380px, 85vw)", height: "min(440px, 95vw)" }}
                >
                  <img
                    src="images/flipped Blue coloured profile img.jpg"
                    alt="Muhammad Aashir"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "35%", background: "linear-gradient(to top, rgba(5,5,10,0.95), transparent)" }} />
                  <div style={{ position: "absolute", bottom: 22, left: 22, right: 22 }}>
                    <div style={{ background: "rgba(17,17,27,0.85)", backdropFilter: "blur(12px)", border: "1px solid var(--border)", borderRadius: 14, padding: "14px 18px" }}>
                      <div style={{ fontSize: 15, fontWeight: 600 }}>Muhammad Aashir</div>
                      <div style={{ fontSize: 12, color: "var(--accent)", marginTop: 2, fontWeight: 500 }}>Professional · Creative · Innovative</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== MARQUEE ========== */}
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((rep) => (
            <div key={rep} style={{ display: "flex", alignItems: "center", gap: 32, padding: "0 16px" }}>
              {["WEB DEVELOPMENT", "SEO OPTIMIZATION", "PROBLEM SOLVING", "CREATIVE DESIGN", "TEAM COLLABORATION", "STRATEGIC THINKING", "TECHNOLOGY"].map((word) => (
                <React.Fragment key={word}>
                  <span style={{ fontSize: 13, color: "var(--text-dim)", fontWeight: 500, letterSpacing: "0.12em" }}>{word}</span>
                  <span style={{ color: "var(--accent)", fontSize: 10 }}>✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ========== ABOUT ========== */}
      <section id="about" className="section" style={{ background: "var(--bg)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 64, alignItems: "center" }} className="lg:grid-cols-2">
            <div className="cam-reveal-left">
              <div
                ref={aboutImgRef}
                className="about-img-wrap"
                onMouseMove={(e) => handleTilt(e, aboutImgRef, 8)}
                onMouseLeave={() => resetTilt(aboutImgRef)}
                style={{ aspectRatio: "4/5" }}
              >
                <img
                  src="images/Blue coloured profile img.jfif"
                  alt="Muhammad Aashir"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                  referrerPolicy="no-referrer"
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent 50%)" }} />
                <div className="about-badge">Web Strategist & Architect</div>
              </div>
            </div>

            <div>
              <div className="cam-reveal">
                <span className="section-label">About Me</span>
                <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: 28, letterSpacing: "-0.02em" }}>
                  Driven by curiosity,<br />
                  powered by <span style={{ color: "var(--accent)" }}>passion</span>
                </h2>
              </div>

              <div className="cam-reveal" style={{ transitionDelay: "0.1s" }}>
                <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.75, marginBottom: 18 }}>
                  I'm Muhammad Aashir — a motivated professional with a keen eye for detail and a deep commitment to excellence. I believe in continuous learning and pushing boundaries to deliver outstanding results.
                </p>
                <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.75, marginBottom: 36 }}>
                  With a strong foundation in technology and a creative mindset, I strive to build solutions that make a real difference. Whether it's developing web applications, optimizing search visibility, or collaborating with teams — I bring energy and dedication to everything I do.
                </p>
              </div>

              <div className="cam-reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, transitionDelay: "0.2s" }}>
                {[
                  [Target, "Goal-Oriented", "Focused on delivering measurable results"],
                  [Lightbulb, "Innovative", "Always exploring new approaches"],
                  [Users, "Team Player", "Thriving in collaborative environments"],
                  [Zap, "Fast Learner", "Quick to adapt and grow"],
                ].map(([IconComponent, title, desc], idx) => {
                  const Icon = IconComponent as React.ComponentType<SVGIconProps>;
                  return (
                    <div key={idx} className="trait-card">
                      <div className="trait-icon">
                        <Icon style={{ width: 20, height: 20 }} />
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{title}</div>
                      <div style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5 }}>{desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SKILLS ========== */}
      <section id="skills" className="section" style={{ background: "var(--bg-elevated)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="hero-bg-orb parallax-slow" style={{ top: -120, right: -80, width: 480, height: 480, background: "#6c5ce7", opacity: 0.08 }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="cam-reveal" style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="section-label">Skills & Expertise</span>
            <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: 16, letterSpacing: "-0.02em" }}>
              What I bring to the <span style={{ color: "var(--accent)" }}>table</span>
            </h2>
            <p style={{ fontSize: 16, color: "var(--text-muted)", maxWidth: 560, margin: "0 auto 28px", lineHeight: 1.7 }}>
              A blend of engineering, design and marketing disciplines — every skill backed by hands-on, real-world project experience.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
              <span style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 999, padding: "7px 16px", fontSize: 12, fontWeight: 600, color: "var(--text-muted)" }}>
                <b style={{ color: "var(--accent)", fontSize: 14 }}>{TOTAL_SKILLS}</b> Core Skills
              </span>
              <span style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 999, padding: "7px 16px", fontSize: 12, fontWeight: 600, color: "var(--text-muted)" }}>
                <b style={{ color: "var(--accent)", fontSize: 14 }}>{SKILL_GROUPS.length}</b> Disciplines
              </span>
              <span style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 999, padding: "7px 16px", fontSize: 12, fontWeight: 600, color: "var(--text-muted)" }}>
                <b style={{ color: "var(--accent)", fontSize: 14 }}>2+</b> Years Experience
              </span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 28 }} className="lg:grid-cols-12">
            <div className="cam-reveal-left lg:col-span-4" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {SKILL_GROUPS.map((group) => {
                const GroupIcon = group.icon;
                const isActive = activeSkillGroup === group.key;
                return (
                  <button
                    key={group.key}
                    type="button"
                    onClick={() => setActiveSkillGroup(group.key)}
                    className={`skill-tab ${isActive ? "active" : ""}`}
                  >
                    <span className="skill-tab-icon">
                      <GroupIcon style={{ width: 20, height: 20 }} />
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: isActive ? "var(--accent)" : "#f1f5f9" }}>{group.title}</span>
                      <span style={{ display: "block", fontSize: 12, color: "var(--text-dim)", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{group.tagline}</span>
                    </span>
                    <span style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 700, color: "var(--accent)", background: "var(--accent-soft)", padding: "3px 9px", borderRadius: 999 }}>
                      {String(group.skills.length).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="cam-reveal-right lg:col-span-8">
              <div key={activeSkill.key} className="skill-panel">
                <div style={{ display: "flex", alignItems: "center", gap: 16, paddingBottom: 18, marginBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#6c5ce7,#8b7cf0)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 24px -8px var(--accent-glow)" }}>
                    {React.createElement(activeSkill.icon, { style: { width: 22, height: 22 } })}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{activeSkill.title}</h3>
                    <p style={{ fontSize: 13, color: "var(--text-dim)", margin: "2px 0 0" }}>{activeSkill.tagline}</p>
                  </div>
                  <span style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 700, color: "var(--accent)", background: "var(--accent-soft)", padding: "5px 12px", borderRadius: 999 }}>
                    {activeSkill.skills.length} skills
                  </span>
                </div>

                {activeSkill.skills.map((s, i) => {
                  const SkillIcon = s.icon;
                  return (
                    <div key={s.title} className="skill-row">
                      <div style={{ width: 40, height: 40, borderRadius: 11, background: "rgba(255,255,255,0.05)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <SkillIcon style={{ width: 18, height: 18 }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                          <span style={{ fontSize: 14, fontWeight: 600 }}>{s.title}</span>
                          <span style={{ fontFamily: "monospace", fontSize: 12, fontWeight: 700, color: "var(--accent)" }}>{s.level}%</span>
                        </div>
                        <p style={{ fontSize: 12, color: "var(--text-dim)", margin: "3px 0 0", lineHeight: 1.45 }}>{s.desc}</p>
                        <div className="skill-bar">
                          <div className="skill-bar-fill" style={{ width: `${s.level}%`, animationDelay: `${0.12 + i * 0.08}s` }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PROJECTS ========== */}
      <section id="projects" className="section" style={{ background: "var(--bg)" }}>
        <div className="container">
          <div className="cam-reveal" style={{ marginBottom: 48, display: "flex", flexDirection: "column", gap: 32 }} className="lg:flex-row lg:items-end lg:justify-between">
            <div style={{ maxWidth: 520 }}>
              <span className="section-label">Portfolio — live in production</span>
              <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
                Featured Work & <span style={{ color: "var(--accent)" }}>Case Studies</span>
              </h2>
              <p style={{ fontSize: 15, color: "var(--text-muted)", marginTop: 14, lineHeight: 1.7 }}>
                A curated selection of client projects, personal builds and tools — each one designed, developed and shipped with a focus on results.
              </p>
            </div>

            <div className="pj-tabs" role="tablist">
              <button type="button" className={`pj-tab ${projectTab === "all" ? "active" : ""}`} onClick={() => setProjectTab("all")}>
                All
              </button>
              {PROJECT_GROUPS.map((g) => (
                <button key={g.key} type="button" className={`pj-tab ${projectTab === g.key ? "active" : ""}`} onClick={() => setProjectTab(g.key)}>
                  {g.tab}
                  <span style={{ opacity: 0.6, marginLeft: 6, fontFamily: "monospace", fontSize: 11 }}>{g.items.length}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
            {PROJECT_GROUPS.filter((g) => projectTab === "all" || projectTab === g.key).map((g) => {
              const GIcon = g.icon;
              return (
                <div key={g.key} className="cam-reveal">
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(135deg,#6c5ce7,#8b7cf0)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px -6px var(--accent-glow)", flexShrink: 0 }}>
                      <GIcon style={{ width: 20, height: 20 }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0 }}>
                        {g.title} <span style={{ color: "var(--accent)" }}>{g.accent}</span>
                      </h3>
                      <p style={{ fontSize: 13, color: "var(--text-dim)", margin: "2px 0 0" }}>{g.desc}</p>
                    </div>
                    <span style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 700, color: "var(--accent)", background: "var(--accent-soft)", padding: "5px 12px", borderRadius: 999, whiteSpace: "nowrap" }}>
                      {g.items.length} {g.items.length === 1 ? "project" : "projects"}
                    </span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 22 }} className="md:grid-cols-2 xl:grid-cols-3">
                    {g.items.map((p, i) => (
                      <ProjectCard key={p.name} p={p} label={g.label} index={i} total={g.items.length} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== LINKEDIN CTA ========== */}
      <section className="section" style={{ background: "var(--bg-elevated)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", textAlign: "center" }}>
        <div className="hero-bg-orb" style={{ top: "50%", left: "50%", width: 600, height: 600, background: "#6c5ce7", opacity: 0.08, transform: "translate(-50%, -50%)", animation: "spinSlow 24s linear infinite" }} />
        <div className="container" style={{ position: "relative", zIndex: 2, maxWidth: 720 }}>
          <div className="cam-reveal">
            <span className="section-label">Let's Connect</span>
            <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: 20, letterSpacing: "-0.02em" }}>
              Find me on <span style={{ color: "var(--accent)" }}>LinkedIn</span>
            </h2>
            <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.7, marginBottom: 40, maxWidth: 520, marginLeft: "auto", marginRight: "auto" }}>
              Stay updated with my professional journey, connect for opportunities, or simply say hello. I'm always open to meaningful conversations and collaborations.
            </p>
          </div>

          <div className="cam-reveal" style={{ transitionDelay: "0.15s" }}>
            <a
              href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: "inline-flex", alignItems: "center", gap: 14, fontSize: 14, padding: "16px 36px", background: "linear-gradient(135deg, #0A66C2, #004182)", boxShadow: "0 12px 32px -8px rgba(10,102,194,0.4)" }}
            >
              <LinkedInIcon className="w-5 h-5" />
              Visit My LinkedIn Profile
              <ExternalLink style={{ width: 16, height: 16 }} />
            </a>
          </div>

          <div className="cam-reveal" style={{ marginTop: 56, maxWidth: 340, marginLeft: "auto", marginRight: "auto", transitionDelay: "0.25s" }}>
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: 28, textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, overflow: "hidden", border: "1px solid var(--border)" }}>
                  <img src={PROFILE_IMG} alt="Muhammad Aashir" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>Muhammad Aashir</div>
                  <div style={{ fontSize: 12, color: "var(--accent)", marginTop: 2 }}>LinkedIn Member</div>
                </div>
              </div>
              <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text-dim)" }}>
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>linkedin.com/in/muhammad-aashir-a8328a355</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section id="contact" className="section" style={{ background: "var(--bg)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 56 }} className="lg:grid-cols-2">
            <div>
              <div className="cam-reveal">
                <span className="section-label">Get In Touch</span>
                <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: 24, letterSpacing: "-0.02em" }}>
                  Let's work<br /><span style={{ color: "var(--accent)" }}>together</span>
                </h2>
                <p style={{ fontSize: 16, color: "var(--text-muted)", lineHeight: 1.7, marginBottom: 40 }}>
                  Have a project in mind or want to collaborate? I'd love to hear from you. Drop me a message and I'll get back to you as soon as possible.
                </p>
              </div>

              <div className="cam-reveal" style={{ display: "flex", flexDirection: "column", gap: 8, transitionDelay: "0.15s" }}>
                {[
                  { href: "https://www.linkedin.com/in/muhammad-aashir-a8328a355/", icon: LinkedInIcon, title: "LinkedIn", sub: "Muhammad Aashir", external: true },
                  { href: "mailto:aashir.muhammad78787@gmail.com", icon: Mail, title: "Email", sub: "aashir.muhammad78787@gmail.com", external: false },
                  { href: "https://wa.me/923203530366", icon: null, title: "WhatsApp", sub: "+92 320 3530366", external: true, isWa: true },
                ].map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    style={{ display: "flex", alignItems: "center", gap: 16, padding: 14, margin: "0 -14px", borderRadius: 16, transition: "background 0.3s", textDecoration: "none", color: "inherit" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(108,92,231,0.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <div style={{ width: 48, height: 48, background: "var(--accent-soft)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", transition: "all 0.3s" }}>
                      {item.isWa ? (
                        <svg style={{ width: 22, height: 22 }} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                        </svg>
                      ) : item.icon ? (
                        React.createElement(item.icon, { style: { width: 20, height: 20 } })
                      ) : null}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{item.title}</div>
                      <div style={{ fontSize: 12, color: "var(--text-dim)" }}>{item.sub}</div>
                    </div>
                  </a>
                ))}

                <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 14, margin: "0 -14px", borderRadius: 16 }}>
                  <div style={{ width: 48, height: 48, background: "var(--accent-soft)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
                    <MapPin style={{ width: 20, height: 20 }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>Location</div>
                    <div style={{ fontSize: 12, color: "var(--text-dim)" }}>Islamabad, Pakistan</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="cam-reveal" style={{ transitionDelay: "0.2s" }}>
              <form onSubmit={handleSubmit} className="contact-card">
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div>
                    <label htmlFor="contact-name" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-dim)", marginBottom: 10, display: "block" }}>
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-dim)", marginBottom: 10, display: "block" }}>
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-dim)", marginBottom: 10, display: "block" }}>
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="input-field"
                      style={{ resize: "none" }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary"
                    style={{ width: "100%", fontSize: 13, padding: "16px 28px", textTransform: "uppercase", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, opacity: isSubmitting ? 0.6 : 1, cursor: isSubmitting ? "not-allowed" : "pointer" }}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send style={{ width: 16, height: 16 }} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WHATSAPP FLOAT ========== */}
      <div className="wa-float">
        <a href="https://wa.me/923203530366" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="wa-btn">
          <img src={WHATSAPP_IMG} alt="WhatsApp" style={{ width: 26, height: 26 }} loading="lazy" />
        </a>
      </div>

      {/* ========== FOOTER ========== */}
      <footer className="footer">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 40 }} className="md:grid-cols-12">
            <div className="md:col-span-5">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,#6c5ce7,#8b7cf0)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(108,92,231,0.35)" }}>
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>MA</span>
                </div>
                <span style={{ fontWeight: 600, letterSpacing: "-0.02em" }}>Muhammad Aashir</span>
              </div>
              <p style={{ fontSize: 14, color: "var(--text-dim)", lineHeight: 1.7, maxWidth: 320 }}>
                Building the future, one project at a time. Let's connect and create something remarkable together.
              </p>
            </div>

            <div className="md:col-span-3">
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-dim)", marginBottom: 16 }}>Navigation</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToHash(e, link.href)}
                    style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 500, transition: "color 0.3s", textDecoration: "none" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-dim)", marginBottom: 16 }}>Connect</div>
              <div style={{ display: "flex", gap: 12 }}>
                <a
                  href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: 44, height: 44, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", transition: "all 0.3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-muted)"; }}
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="mailto:aashir.muhammad78787@gmail.com"
                  style={{ width: 44, height: 44, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", transition: "all 0.3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-muted)"; }}
                >
                  <Mail style={{ width: 16, height: 16 }} />
                </a>
                <a
                  href="https://wa.me/923203530366"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: 44, height: 44, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#25D366"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
                >
                  <img src={WHATSAPP_IMG} alt="WhatsApp" style={{ width: 16, height: 16 }} loading="lazy" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ========== TOAST ========== */}
      <div className={`toast ${toast.show ? "show" : ""}`}>
        <div style={{ width: 10, height: 10, background: "var(--accent)", borderRadius: "50%", boxShadow: "0 0 0 0 rgba(108,92,231,0.5)", animation: "pulseDot 2s infinite" }} />
        <span style={{ fontSize: 14, fontWeight: 500 }}>{toast.message}</span>
      </div>
    </div>
  );
}
