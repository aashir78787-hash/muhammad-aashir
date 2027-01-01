// @ts-nocheck
import React, { useEffect, useRef, useState, useCallback } from "react";

/* ============================================================
   100% BULLETPROOF INLINE SVG ICONS
   ============================================================ */
interface SVGIconProps extends React.SVGProps<SVGSVGElement> { }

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
const Link2: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 17H7A5 5 0 0 1 7 7h2" /><path d="M15 7h2a5 5 0 1 1 0 10h-2" /><line x1="8" x2="16" y1="12" y2="12" /></svg>
);
const Settings: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
);
const Palette: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" /></svg>
);
const Megaphone: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></svg>
);
const Share2: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /><line x1="15.41" x2="8.59" y1="6.51" y2="10.49" /></svg>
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
const Plus: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14" /><path d="M12 5v14" /></svg>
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
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="5" height="5" x="3" y="3" rx="1" />
    <rect width="5" height="5" x="16" y="3" rx="1" />
    <rect width="5" height="5" x="3" y="16" rx="1" />
    <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
    <path d="M21 21v.01" />
    <path d="M12 7v3a2 2 0 0 1-2 2H7" />
    <path d="M3 12h.01" />
    <path d="M12 3h.01" />
    <path d="M12 16v.01" />
    <path d="M16 12h1" />
    <path d="M21 12v.01" />
    <path d="M12 21v-1" />
  </svg>
);
const Coffee: React.FC<SVGIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M10 2v2" />
    <path d="M14 2v2" />
    <path d="M6 2v2" />
    <path d="M16 8a1 1 0 0 1 1 1v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h12z" />
    <path d="M17 11h1a3 3 0 0 1 0 6h-1" />
  </svg>
);
/* Gamepad icon for the Web Games category */
const Gamepad2: React.FC<SVGIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <line x1="6" x2="10" y1="11" y2="11" />
    <line x1="8" x2="8" y1="9" y2="13" />
    <line x1="15" x2="15.01" y1="12" y2="12" />
    <line x1="18" x2="18.01" y1="10" y2="10" />
    <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
  </svg>
);

/* Keyboard icon for the Type Master Pro tool */
const Keyboard: React.FC<SVGIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M10 8h.01" /><path d="M12 12h.01" /><path d="M14 8h.01" /><path d="M16 12h.01" /><path d="M18 8h.01" /><path d="M6 8h.01" /><path d="M7 16h10" /><path d="M8 12h.01" /><rect width="20" height="16" x="2" y="4" rx="2" /></svg>
);

/* ---- ICONS FOR THE SKILLS SECTION ---- */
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
  { href: "#certificates", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

const CERTIFICATES = [
  {
    title: "Building with the Claude API",
    issuer: "Claude Academy",
    detail: "Issued November 2, 2026",
    file: "/certificates/building-with-the-claude-api.pdf",
    verify: "https://academy.claude.com/verify/3cb59ac45ec70e663878212c09acf2db",
  },
  {
    title: "Claude Code 101",
    issuer: "Claude Academy",
    detail: "Issued November 2, 2026",
    file: "/certificates/claude-code-101.pdf",
    verify: "https://academy.claude.com/verify/6624f63dd9c3b3c839240cc170b1701c",
  },
  {
    title: "How to Increase Sales on Shopify with Content Marketing",
    issuer: "Semrush Academy",
    detail: "Valid through October 29, 2027",
    credentialId: "3d8adad1c6",
    file: "/certificates/shopify-content-marketing.pdf",
    verify: "",
  },
  {
    title: "AI Search Operating System",
    issuer: "Semrush Academy",
    detail: "Valid through October 29, 2027",
    credentialId: "12ea5789a7",
    file: "/certificates/ai-search-operating-system.pdf",
    verify: "",
  },
];

/* SKILLS — grouped into four disciplines (16 skills total)
   `level` = self-assessed proficiency (%) used for the progress bars */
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

/* SEPARATED PROJECTS DATA */
const SEO_PROJECTS = [

  {
    url: "https://www.ninja-vapes.co.uk/",
    domain: "ninja-vapes.co.uk",
    name: "Ninja Vapes UK",
    desc: "UK online vape store design — e-liquids, pod kits, fast browsing layout, and user experience.",
    img: "C:\Users\AASHIR\Downloads\muhammad-aashir\muhammad-aashir-main\public\images\Ninja Vapes card image.png",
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

/* WEB GAMES PROJECTS DATA — add more games here and they appear automatically */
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

/* TOOLS I BUILT — add more tools here */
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

/* Project categories shown in the Projects section (tabs + groups) */
const PROJECT_GROUPS = [
  { key: "seo", tab: "SEO", title: "SEO", accent: "Projects", desc: "Rankings, organic traffic and technical optimization for real client sites.", icon: FileSearch, label: "SEO", items: SEO_PROJECTS },
  { key: "web", tab: "Web Design", title: "Web Design &", accent: "Development", desc: "Live websites designed and built from scratch — from concept to deployment.", icon: Code2, label: "Web", items: WEB_DESIGN_PROJECTS },
  { key: "games", tab: "Web Games", title: "Web", accent: "Games", desc: "Browser games I developed — click a card to play instantly.", icon: Gamepad2, label: "Game", items: WEB_GAMES_PROJECTS },
  { key: "tools", tab: "Tools", title: "Tools I", accent: "Built", desc: "Handy web tools and utilities I designed, built and shipped.", icon: Settings, label: "Tool", items: TOOLS_PROJECTS },
];

const WHATSAPP_IMG = "/images/whatsapp.svg";
const PROFILE_IMG = "https://z-cdn-media.chatglm.cn/files/20f88d85-236a-491b-9288-11ede87d363f.png?auth_key=1882906137-c210396973e54324af80563658ce48c0-0-f125cb28b7727a158eaf54bbff4f435b";

/* ============================================================
   GLOBAL STYLES (Inline CSS Injection)
   ============================================================ */
const GlobalStyles: React.FC = () => (
  <style>{`
    .pf-root {
      font-family: 'Geist', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #1e293b;
      background-color: #ffffff;
      overflow-x: hidden;
      position: relative;
      min-height: 100vh;
    }

    .scroll-progress {
      position: fixed;
      top: 0;
      left: 0;
      height: 4px;
      background: #6c5ce7;
      z-index: 9999;
      width: 0%;
      transition: width 0.1s ease-out;
    }

    .cursor-glow {
      position: fixed;
      top: 0;
      left: 0;
      width: 480px;
      height: 480px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(108, 92, 231, 0.08) 0%, rgba(108, 92, 231, 0) 70%);
      pointer-events: none;
      z-index: 10;
      transform: translate(-1000px, -1000px);
      transition: transform 0.05s linear;
    }

    @media (max-width: 1024px) {
      .cursor-glow {
        display: none;
      }
    }

    .nav-shadow {
      box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    }

    .nav-shadow-scrolled {
      box-shadow: 0 4px 20px -2px rgba(108, 92, 231, 0.1), 0 2px 10px -1px rgba(108, 92, 231, 0.05);
      background-color: rgba(255, 255, 255, 0.85);
    }

    .nav-link {
      position: relative;
      padding: 0.5rem 0;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 2px;
      background-color: #6c5ce7;
      transition: all 0.3s ease;
      transform: translateX(-50%);
    }

    .nav-link:hover::after,
    .nav-link.active::after {
      width: 100%;
    }

    .btn-shine {
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .btn-shine::before {
      content: '';
      position: absolute;
      top: 0;
      left: -150%;
      width: 50%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.25),
        transparent
      );
      transform: skewX(-25deg);
    }

    .btn-shine:hover::before {
      animation: shine 0.75s ease;
    }

    @keyframes shine {
      100% {
        left: 200%;
      }
    }

    .hero-pattern {
      background-color: #f8f9fc;
      background-image: radial-gradient(rgba(108, 92, 231, 0.04) 1.5px, transparent 1.5px);
      background-size: 24px 24px;
    }

    .pulse-dot {
      box-shadow: 0 0 0 0 rgba(108, 92, 231, 0.4);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(108, 92, 231, 0.7);
      }
      70% {
        transform: scale(1);
        box-shadow: 0 0 0 8px rgba(108, 92, 231, 0);
      }
      100% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(108, 92, 231, 0);
      }
    }

    @keyframes textGlow {
      0%, 100% {
        text-shadow: 0 0 10px rgba(108, 92, 231, 0.1), 0 0 20px rgba(108, 92, 231, 0.05);
      }
      50% {
        text-shadow: 0 0 15px rgba(108, 92, 231, 0.2), 0 0 30px rgba(108, 92, 231, 0.1);
      }
    }

    .text-glow-anim {
      animation: textGlow 3s infinite ease-in-out;
    }

    .word-in {
      opacity: 0;
      transform: translateY(20px);
      animation: wordReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      display: inline-block;
    }

    @keyframes wordReveal {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .profile-shadow {
      box-shadow: 0 20px 40px -15px rgba(108, 92, 231, 0.15), 0 15px 25px -10px rgba(108, 92, 231, 0.05);
    }

    @keyframes spinSlow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .spin-slow {
      animation: spinSlow 20s linear infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    .float-animation {
      animation: float 6s ease-in-out infinite;
    }

    .marquee-track {
      animation: marquee 25s linear infinite;
    }

    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    .reveal-on-scroll {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .reveal-on-scroll.revealed {
      opacity: 1;
      transform: translateY(0);
    }

    /* ---- about feature cards ---- */
    .skill-card {
      position: relative;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .skill-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 30px -10px rgba(108, 92, 231, 0.12), 0 4px 12px -5px rgba(108, 92, 231, 0.05);
      border-color: rgba(108, 92, 231, 0.3);
    }

    .skill-card:hover .skill-icon {
      background-color: #6c5ce7;
    }

    .skill-card:hover .skill-icon svg {
      color: #ffffff;
    }

    .skill-card-glow {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(800px circle at var(--x, 0px) var(--y, 0px), rgba(108, 92, 231, 0.05), transparent 40%);
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.5s ease;
    }

    .skill-card:hover .skill-card-glow {
      opacity: 1;
    }

    .rail-grid-overlay {
      position: absolute;
      inset: 0;
      background-image: linear-gradient(to right, rgba(108, 92, 231, 0.02) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(108, 92, 231, 0.02) 1px, transparent 1px);
      background-size: 40px 40px;
      pointer-events: none;
    }

    .ghost-heading {
      position: absolute;
      top: -60px;
      left: -20px;
      font-size: 140px;
      font-weight: 900;
      color: rgba(108, 92, 231, 0.03);
      user-select: none;
      pointer-events: none;
      font-family: 'Geist', sans-serif;
    }

    @media (max-width: 640px) {
      .ghost-heading {
        font-size: 80px;
        top: -40px;
      }
    }

    @keyframes flash {
      0%, 100% { opacity: 0.4; }
      50% { opacity: 1; }
    }

    .input-focus {
      transition: all 0.3s ease;
      outline: none;
    }

    .input-focus:focus {
      border-color: #6c5ce7;
      box-shadow: 0 0 0 4px rgba(108, 92, 231, 0.15);
    }

    .card-shadow {
      box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.05);
    }

    .card-shadow-hover:hover {
      box-shadow: 0 20px 40px -15px rgba(108, 92, 231, 0.1);
    }

    .wa-float {
      animation: bounceSlow 3s ease-in-out infinite;
    }

    @keyframes bounceSlow {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }

    .toast {
      transform: translateY(100px);
      opacity: 0;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .toast.show {
      transform: translateY(0);
      opacity: 1;
    }

    /* ============================================================
       SKILLS SECTION — professional redesign
       ============================================================ */
    @keyframes sk2In {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes sk2BarGrow {
      from { width: 0; }
    }

    .sk-stat {
      background: #fff; border: 1px solid #e2e8f0; border-radius: 999px;
      padding: 6px 14px; font-size: 11.5px; font-weight: 600; color: #475569;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .sk-stat b { color: #6c5ce7; font-size: 13px; }

    .sk2-side {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    @media (min-width: 1024px) {
      .sk2-side { position: sticky; top: 100px; }
    }

    .sk2-tab {
      display: flex;
      align-items: center;
      gap: 14px;
      width: 100%;
      text-align: left;
      padding: 15px 16px;
      border-radius: 14px;
      border: 1px solid #e2e8f0;
      background: #ffffff;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .sk2-tab:hover {
      border-color: rgba(108, 92, 231, 0.35);
      transform: translateX(4px);
    }
    .sk2-tab.active {
      border-color: #6c5ce7;
      background: linear-gradient(135deg, rgba(108, 92, 231, 0.06), rgba(108, 92, 231, 0.015));
      box-shadow: 0 12px 26px -14px rgba(108, 92, 231, 0.4);
    }

    .sk2-tab-icon {
      width: 42px; height: 42px;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      background: rgba(108, 92, 231, 0.09);
      color: #6c5ce7;
      flex-shrink: 0;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .sk2-tab.active .sk2-tab-icon {
      background: #6c5ce7;
      color: #ffffff;
      box-shadow: 0 8px 16px -6px rgba(108, 92, 231, 0.55);
    }

    .sk2-tab-text { flex: 1; min-width: 0; }
    .sk2-tab-title { display: block; font-size: 14px; font-weight: 600; color: #0f172a; line-height: 1.25; }
    .sk2-tab.active .sk2-tab-title { color: #6c5ce7; }
    .sk2-tab-sub {
      display: block; font-size: 11.5px; color: #94a3b8; margin-top: 2px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    .sk2-tab-count {
      font-family: monospace; font-size: 11px; font-weight: 700;
      color: #6c5ce7; background: rgba(108, 92, 231, 0.09);
      padding: 3px 9px; border-radius: 999px; flex-shrink: 0;
    }

    .sk2-tab-arrow {
      width: 16px; height: 16px;
      color: #cbd5e1;
      transition: all 0.3s ease;
      flex-shrink: 0;
    }
    .sk2-tab.active .sk2-tab-arrow { color: #6c5ce7; transform: translateX(3px); }

    .sk2-panel {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 20px;
      padding: 22px;
      box-shadow: 0 24px 50px -32px rgba(15, 23, 42, 0.22);
      height: 100%;
      animation: sk2In 0.45s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
      overflow: hidden;
    }
    .sk2-panel::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      height: 3px; width: 100%;
      background: linear-gradient(90deg, #6c5ce7, #a29bfe, transparent);
    }

    .sk2-panel-head {
      display: flex;
      align-items: center;
      gap: 14px;
      padding-bottom: 16px;
      margin-bottom: 8px;
      border-bottom: 1px solid #eef2f7;
    }
    .sk2-panel-icon {
      width: 46px; height: 46px;
      border-radius: 13px;
      background: linear-gradient(135deg, #6c5ce7, #8b7cf0);
      color: #ffffff;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 10px 20px -8px rgba(108, 92, 231, 0.55);
      flex-shrink: 0;
    }
    .sk2-panel-head h3 { font-size: 17px; font-weight: 600; color: #0f172a; line-height: 1.25; }
    .sk2-panel-head p { font-size: 12px; color: #64748b; margin-top: 2px; }
    .sk2-panel-count {
      margin-left: auto;
      font-family: monospace; font-size: 11px; font-weight: 700;
      color: #6c5ce7; background: rgba(108, 92, 231, 0.09);
      padding: 4px 10px; border-radius: 999px; white-space: nowrap;
    }

    .sk2-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }
    @media (min-width: 640px) {
      .sk2-grid { grid-template-columns: 1fr 1fr; }
    }

    .sk2-card {
      position: relative;
      display: flex;
      flex-direction: column;
      min-height: 168px;
      padding: 16px 16px 14px;
      border-radius: 16px;
      border: 1px solid #e8edf5;
      background:
        linear-gradient(180deg, rgba(108, 92, 231, 0.045), transparent 42%),
        #ffffff;
      box-shadow: 0 1px 0 rgba(15, 23, 42, 0.02);
      animation: sk2In 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, box-shadow 0.35s ease;
    }
    .sk2-card::before {
      content: "";
      position: absolute;
      left: 0; top: 16px; bottom: 16px;
      width: 2px;
      border-radius: 999px;
      background: #e2e8f0;
      transition: background 0.35s ease;
    }
    .sk2-card:hover {
      transform: translateY(-3px);
      border-color: rgba(108, 92, 231, 0.35);
      box-shadow: 0 16px 32px -22px rgba(108, 92, 231, 0.55);
    }
    .sk2-card:hover::before { background: #6c5ce7; }

    .sk2-card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
    }
    .sk2-card-icon {
      width: 36px; height: 36px;
      border-radius: 10px;
      background: #f4f1ff;
      color: #6c5ce7;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      transition: background 0.3s ease, color 0.3s ease;
    }
    .sk2-card:hover .sk2-card-icon { background: #6c5ce7; color: #ffffff; }

    .sk2-tier {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #5b4bc4;
      background: rgba(108, 92, 231, 0.08);
      border: 1px solid rgba(108, 92, 231, 0.12);
      padding: 4px 8px;
      border-radius: 999px;
    }
    .sk2-card-title {
      font-size: 14.5px;
      font-weight: 600;
      color: #0f172a;
      letter-spacing: -0.01em;
      line-height: 1.3;
    }
    .sk2-card-desc {
      font-size: 12px;
      color: #64748b;
      line-height: 1.5;
      margin-top: 6px;
      flex: 1;
    }
    .sk2-card-foot {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 14px;
    }
    .sk2-row-pct {
      font-family: ui-monospace, monospace;
      font-size: 11px;
      font-weight: 700;
      color: #6c5ce7;
      min-width: 1.6em;
      text-align: right;
    }

    .sk2-bar { height: 4px; flex: 1; background: #eef2f7; border-radius: 999px; overflow: hidden; }
    .sk2-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #6c5ce7, #a29bfe);
      animation: sk2BarGrow 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    .cert-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    @media (min-width: 768px) {
      .cert-grid { grid-template-columns: 1fr 1fr; }
    }
    .cert-card {
      display: flex;
      flex-direction: column;
      min-height: 220px;
      padding: 22px 22px 18px;
      border-radius: 18px;
      border: 1px solid #e8edf5;
      background:
        linear-gradient(180deg, rgba(108, 92, 231, 0.05), transparent 38%),
        #ffffff;
      box-shadow: 0 16px 36px -28px rgba(15, 23, 42, 0.35);
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, box-shadow 0.35s ease;
    }
    .cert-card:hover {
      transform: translateY(-3px);
      border-color: rgba(108, 92, 231, 0.35);
      box-shadow: 0 18px 36px -24px rgba(108, 92, 231, 0.45);
    }
    .cert-issuer {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #5b4bc4;
    }
    .cert-mark {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: #6c5ce7;
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .cert-title {
      margin-top: 14px;
      font-size: 18px;
      font-weight: 600;
      letter-spacing: -0.02em;
      line-height: 1.3;
      color: #0f172a;
    }
    .cert-detail {
      margin-top: 8px;
      font-size: 13px;
      color: #64748b;
    }
    .cert-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: auto;
      padding-top: 18px;
    }
    .cert-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
      color: #5b4bc4;
      padding: 8px 12px;
      border-radius: 999px;
      background: rgba(108, 92, 231, 0.08);
      transition: background 0.2s ease, color 0.2s ease;
    }
    .cert-link:hover { background: #6c5ce7; color: #fff; }
    .cert-link.ghost {
      background: transparent;
      border: 1px solid #e2e8f0;
      color: #475569;
    }
    .cert-link.ghost:hover { border-color: #6c5ce7; color: #5b4bc4; background: #fff; }

    /* ============================================================
       PROJECTS SECTION — professional redesign
       ============================================================ */
    .pj-tabs {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 4px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      padding: 5px;
      border-radius: 999px;
      box-shadow: 0 6px 18px -12px rgba(15, 23, 42, 0.15);
    }
    .pj-tab {
      font-size: 12px; font-weight: 600;
      padding: 8px 16px; border-radius: 999px;
      border: none; background: transparent;
      color: #475569; cursor: pointer;
      transition: all 0.25s ease;
      display: inline-flex; align-items: center;
    }
    .pj-tab:hover { color: #6c5ce7; background: rgba(108, 92, 231, 0.07); }
    .pj-tab.active {
      background: #6c5ce7; color: #ffffff;
      box-shadow: 0 6px 14px -6px rgba(108, 92, 231, 0.55);
    }
    .pj-tab-count {
      opacity: 0.65; margin-left: 6px; font-weight: 500;
      font-family: monospace; font-size: 10px;
    }

    .fw-group { animation: sk2In 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }

    .fw-group-head { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
    .fw-group-icon {
      width: 40px; height: 40px;
      border-radius: 12px;
      background: linear-gradient(135deg, #6c5ce7, #8b7cf0);
      color: #ffffff;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 8px 16px -6px rgba(108, 92, 231, 0.5);
      flex-shrink: 0;
    }
    .fw-group-title { font-size: 19px; font-weight: 600; color: #0f172a; line-height: 1.25; }
    .fw-group-accent { color: #6c5ce7; }
    .fw-group-desc { font-size: 12.5px; color: #64748b; margin-top: 2px; }
    .fw-group-line { flex: 1; height: 1px; background: #e2e8f0; min-width: 24px; }
    .fw-group-count {
      font-family: monospace; font-size: 11px; font-weight: 700;
      color: #6c5ce7; background: rgba(108, 92, 231, 0.09);
      padding: 4px 10px; border-radius: 999px; white-space: nowrap;
    }

    .fw-grid {
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 20px;
    }
    @media (min-width: 768px) { .fw-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1280px) { .fw-grid { grid-template-columns: repeat(3, 1fr); } }

    .fw-card {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 18px;
      overflow: hidden;
      text-decoration: none;
      color: inherit;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.35s ease,
                  border-color 0.35s ease;
      animation: sk2In 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    .fw-card:hover {
      transform: translateY(-6px);
      border-color: rgba(108, 92, 231, 0.35);
      box-shadow: 0 26px 50px -22px rgba(108, 92, 231, 0.3);
    }

    .fw-media {
      position: relative;
      height: 190px;
      overflow: hidden;
      background: #f8fafc;
      border-bottom: 1px solid #eef2f7;
    }
    .fw-media img {
      width: 100%;
      height: 100%;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .fw-card:hover .fw-media img { transform: scale(1.05); }
    .fw-media-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(15, 23, 42, 0.38), transparent 55%);
      opacity: 0;
      transition: opacity 0.4s ease;
      pointer-events: none;
    }
    .fw-card:hover .fw-media-overlay { opacity: 1; }

    .fw-badge {
      position: absolute;
      top: 12px; left: 12px;
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(15, 23, 42, 0.72);
      backdrop-filter: blur(6px);
      color: #ffffff;
      font-size: 10px; font-weight: 600;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 5px 10px;
      border-radius: 999px;
      z-index: 2;
    }
    .fw-badge i { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; animation: flash 1.5s infinite; }

    .fw-domain {
      position: absolute;
      bottom: 12px; left: 12px;
      max-width: calc(100% - 24px);
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(226, 232, 240, 0.9);
      color: #475569;
      font-size: 10.5px; font-weight: 600;
      font-family: monospace;
      padding: 4px 10px;
      border-radius: 8px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      z-index: 2;
    }

    .fw-body { display: flex; flex-direction: column; flex: 1; padding: 20px 20px 18px; }

    .fw-meta {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 10px;
    }
    .fw-index {
      font-family: monospace; font-size: 10px;
      letter-spacing: 0.12em; text-transform: uppercase;
      color: #94a3b8; font-weight: 600;
    }
    .fw-cat-icon {
      width: 26px; height: 26px;
      border-radius: 8px;
      background: rgba(108, 92, 231, 0.09);
      color: #6c5ce7;
      display: flex; align-items: center; justify-content: center;
    }

    .fw-title {
      display: flex; align-items: center; gap: 8px;
      font-size: 16px; font-weight: 600; color: #0f172a;
      margin-bottom: 6px;
      transition: color 0.3s ease;
    }
    .fw-title .fw-title-text {
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .fw-title svg {
      width: 15px; height: 15px;
      color: #94a3b8;
      transition: all 0.3s ease;
      flex-shrink: 0;
    }
    .fw-card:hover .fw-title { color: #6c5ce7; }
    .fw-card:hover .fw-title svg { color: #6c5ce7; transform: translate(2px, -2px); }

    .fw-desc {
      font-size: 12.5px; line-height: 1.6; color: #64748b;
      margin-bottom: 14px;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .fw-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
    .fw-tag {
      font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.06em;
      font-weight: 600; color: #6c5ce7;
      background: rgba(108, 92, 231, 0.07);
      border: 1px solid rgba(108, 92, 231, 0.16);
      padding: 3px 9px; border-radius: 999px;
    }

    .fw-foot {
      margin-top: auto;
      padding-top: 13px;
      border-top: 1px solid #f1f5f9;
      display: flex; align-items: center; justify-content: space-between;
    }
    .fw-cta {
      display: inline-flex; align-items: center; gap: 6px;
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase;
      color: #6c5ce7;
    }
    .fw-cta svg { width: 13px; height: 13px; transition: transform 0.3s ease; }
    .fw-card:hover .fw-cta svg { transform: translateX(4px); }
    .fw-arrow-circle {
      width: 30px; height: 30px;
      border-radius: 50%;
      border: 1px solid #e2e8f0;
      display: flex; align-items: center; justify-content: center;
      color: #94a3b8;
      transition: all 0.3s ease;
    }
    .fw-arrow-circle svg { width: 13px; height: 13px; }
    .fw-card:hover .fw-arrow-circle {
      background: #6c5ce7; border-color: #6c5ce7; color: #ffffff;
    }
  `}</style>
);
/* ============================================================
   SMALL UI HELPERS
   ============================================================ */
interface WordRevealProps {
  text: string;
  delay?: number;
  className?: string;
}

const WordReveal: React.FC<WordRevealProps> = ({ text, delay = 0, className = "" }) => {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span
          key={i}
          className={`word-in ${className}`}
          style={{ animationDelay: `${delay + i * 0.08}s`, marginRight: "0.28em" }}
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

/* ------------------------------------------------------------
   Project card — professional case-study card used by every
   project category in the "Featured Work" section.
   ------------------------------------------------------------ */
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
      title={`View ${p.name} — ${p.domain}`}
      className="fw-card group select-none"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {/* media banner */}
      <div className="fw-media" style={cover ? {} : { background: "#ffffff", padding: "18px" }}>
        <img
          src={p.img}
          alt={`${p.name} — ${p.desc}`}
          width={480}
          height={260}
          draggable="false"
          style={{ objectFit: cover ? "cover" : (p.imgFit === "scale-down" ? "scale-down" : "contain") }}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="fw-media-overlay" />
        <div className="fw-badge"><i aria-hidden="true" />Live</div>
        <div className="fw-domain">{p.domain}</div>
      </div>

      {/* body */}
      <div className="fw-body">
        <div className="fw-meta">
          <span className="fw-index">{label} · {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <span className="fw-cat-icon"><Icon className="w-3.5 h-3.5" aria-hidden="true" /></span>
        </div>

        <h4 className="fw-title font-geist">
          <span className="fw-title-text">{p.name}</span>
          <ArrowUpRight aria-hidden="true" />
        </h4>

        <p className="fw-desc">{p.desc}</p>

        <div className="fw-tags">
          {p.tags.map((tag) => (
            <span key={tag} className="fw-tag">{tag}</span>
          ))}
        </div>

        <div className="fw-foot">
          <span className="fw-cta">View Project <ArrowRight aria-hidden="true" /></span>
          <span className="fw-arrow-circle"><ArrowUpRight aria-hidden="true" /></span>
        </div>
      </div>
    </a>
  );
};

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [projectTab, setProjectTab] = useState("all");
  const [activeSkillGroup, setActiveSkillGroup] = useState(SKILL_GROUPS[0].key);

  const activeSkill =
    SKILL_GROUPS.find((g) => g.key === activeSkillGroup) || SKILL_GROUPS[0];

  const progressBarRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  /* ---- scroll progress + nav shadow + active section ---- */
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = pct + "%";
      }
      setNavScrolled(scrollTop > 50);

      let current = "";
      sections.forEach((section) => {
        const top = (section as HTMLElement).offsetTop - 200;
        if (scrollTop >= top) {
          const id = section.getAttribute("id");
          if (id) current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- cursor glow ---- */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate(${e.clientX - 240}px, ${e.clientY - 240}px)`;
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* ---- reveal on scroll (IntersectionObserver) ---- */
  useEffect(() => {
    const els = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
      const endpoint = (import.meta as any).env.VITE_CONTACT_FORM_ENDPOINT;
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
    } catch (err) {
      showToast("Couldn't send right now — please email me directly instead.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToHash = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /* ---- about image 3D tilt ---- */
  const aboutImgRef = useRef<HTMLDivElement>(null);
  const onAboutMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = aboutImgRef.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) scale(1.02)`;
  };
  const onAboutLeave = () => {
    if (aboutImgRef.current) {
      aboutImgRef.current.style.transform = "";
    }
  };

  return (
    <div className="pf-root">
      <GlobalStyles />

      {/* scroll progress + cursor glow */}
      <div ref={progressBarRef} className="scroll-progress" />
      <div ref={cursorGlowRef} className="cursor-glow" />

      {/* ========== NAVIGATION ========== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-b border-border-light ${navScrolled ? "nav-shadow-scrolled" : "nav-shadow"
          }`}
        style={{ transition: "box-shadow .3s ease" }}
      >
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="grid grid-cols-12 items-center h-16 sm:h-[4.5rem]">
            <div className="col-span-3 flex items-center gap-3">
              <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center shadow-sm overflow-hidden">
                <img
                  src="images\updated img logo.webp"
                  alt="Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-geist font-semibold text-text-primary tracking-tight hidden sm:block">
                Muhammad Aashir
              </span>
            </div>
            <div className="col-span-6 hidden lg:flex items-center justify-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToHash(e, link.href)}
                  className={`nav-link text-sm font-medium transition-colors ${activeSection === link.href.slice(1)
                    ? "text-accent font-semibold active"
                    : "text-text-secondary hover:text-accent"
                    }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="col-span-9 lg:col-span-3 flex items-center justify-end gap-3">
              <a
                href="https://wa.me/923203530366"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors font-medium px-3 py-2 rounded-lg"
              >
                <img src={WHATSAPP_IMG} alt="WhatsApp" className="w-4 h-4" loading="lazy" referrerPolicy="no-referrer" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors font-medium px-3 py-2 rounded-lg"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToHash(e, "#contact")}
                className="btn-shine bg-accent text-white text-xs font-semibold tracking-wide uppercase py-2.5 px-5 rounded-lg hover:bg-accent-dark transition-colors shadow-sm"
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-bg-secondary hero-pattern">
        <div
          className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full opacity-[0.06] pointer-events-none float-animation"
          style={{ background: "#16A34A", filter: "blur(120px)", animationDuration: "8s" }}
        />
        <div
          className="absolute bottom-10 left-0 w-[400px] h-[400px] rounded-full opacity-[0.05] pointer-events-none float-animation"
          style={{ background: "var(--color-accent)", filter: "blur(120px)", animationDuration: "10s", animationDelay: "1s" }}
        />

        <div className="max-w-screen-2xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="lg:pr-12 xl:pr-20 order-2 lg:order-1">
              <div className="reveal-on-scroll animate-delay-[0.1s]">
                <div className="inline-flex items-center gap-2 bg-accent-light border border-purple-200 rounded-full px-4 py-2 mb-8" style={{ borderColor: "rgba(108,92,231,0.25)" }}>
                  <span className="relative w-2 h-2 bg-accent rounded-full pulse-dot" />
                  <span className="text-xs font-semibold tracking-wide text-accent-dark">Available for Work</span>
                </div>
              </div>

              <h1 className="font-geist font-semibold clamp-hero tracking-tight leading-[1.1] mb-6" style={{ perspective: "800px" }}>
                <div><WordReveal text="Hi, I'm" delay={0.80} className="text-3xl" /></div>
                <div><WordReveal text="Muhammad" delay={0.35} className="text-6xl text-accent text-glow-anim" /></div>
                <div><WordReveal text="Aashir" delay={0.55} className="text-5xl" /></div>
              </h1>

              <p
                className="reveal-on-scroll text-lg lg:text-xl font-normal text-text-secondary leading-relaxed max-w-lg mb-10"
                style={{ transitionDelay: "0.75s" }}
              >
                A passionate professional dedicated to creating impactful solutions and driving innovation through
                technology and creativity.
              </p>

              <div className="reveal-on-scroll flex flex-wrap gap-4" style={{ transitionDelay: "0.9s" }}>
                <a
                  href="#projects"
                  onClick={(e) => scrollToHash(e, "#projects")}
                  className="btn-shine group bg-accent text-white text-xs font-semibold tracking-wide uppercase py-4 px-8 rounded-lg hover:bg-accent-dark transition-colors inline-flex items-center gap-3 shadow-sm"
                  style={{ boxShadow: "0 8px 24px rgba(108,92,231,0.25)" }}
                >
                  View My Work
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine group border-2 border-border-light text-text-primary text-xs font-semibold tracking-wide uppercase py-4 px-8 rounded-lg hover:border-accent transition-all inline-flex items-center gap-3"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn Profile
                </a>
              </div>

              <div
                className=" grid grid-cols-3 gap-6 mt-14 pt-10 border-t border-border-light"
                style={{ transitionDelay: "1.05s" }}
              >
                {[
                  ["2+", "Years Exp."],
                  ["10+", "Projects"],
                  ["100%", "Dedication"],
                ].map(([num, label]) => (
                  <div key={label}>
                    <div className="font-geist font-semibold text-3xl tracking-tight text-text-primary">{num}</div>
                    <div className="text-xs text-text-tertiary mt-1 uppercase tracking-wide font-medium">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="reveal-on-scroll relative" style={{ transitionDelay: "0.3s" }}>
                <div className="absolute -top-5 -left-5 w-20 h-20 border-2 rounded-2xl float-animation" style={{ borderColor: "rgba(108,92,231,0.18)" }} />
                <div
                  className="absolute -bottom-4 -right-4 w-14 h-14 border-2 border-border-light rounded-xl float-animation bg-white"
                  style={{ animationDelay: "1s" }}
                />
                <div className="absolute top-1/2 -right-6 w-3 h-3 bg-accent rounded-full float-animation" style={{ animationDelay: "0.5s" }} />
                <div
                  className="absolute -top-3 right-12 w-8 h-8 bg-accent-light rounded-lg float-animation"
                  style={{ animationDelay: "1.5s" }}
                />
                <div
                  className="absolute -inset-3 rounded-[28px] pointer-events-none spin-slow"
                  style={{
                    background: "conic-gradient(from 0deg, #6c5ce7, transparent 30%, transparent 70%, #6c5ce7)",
                    opacity: 0.25,
                    filter: "blur(2px)",
                  }}
                />

                <div className="relative w-72 h-80 sm:w-80 sm:h-[360px] lg:w-[380px] lg:h-[420px] rounded-2xl overflow-hidden profile-shadow bg-white border border-border-light">
                  <img
                    src="images\flipped Blue coloured profile img.jpg"
                    alt="Muhammad Aashir - Professional Profile Photo"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-white via-white/60 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="bg-white/90 backdrop-blur-md border border-border-light rounded-xl px-5 py-3.5 shadow-lg">
                      <div className="text-sm font-semibold text-text-primary">Muhammad Aashir</div>
                      <div className="text-xs text-accent font-medium mt-0.5">Professional · Creative · Innovative</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== MARQUEE ========== */}
      <div className="border-y border-border-light bg-white py-5 overflow-hidden">
        <div className="flex marquee-track" style={{ width: "max-content" }}>
          {[0, 1].map((rep) => (
            <div key={rep} className="flex items-center gap-8 px-4">
              {["WEB DEVELOPMENT", "SEO OPTIMIZATION", "PROBLEM SOLVING", "CREATIVE DESIGN", "TEAM COLLABORATION", "STRATEGIC THINKING", "TECHNOLOGY"].map(
                (word) => (
                  <React.Fragment key={word}>
                    <span className="text-sm text-text-tertiary font-medium tracking-wide">{word}</span>
                    <span className="text-accent">✦</span>
                  </React.Fragment>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ========== ABOUT ========== */}
      <section id="about" className="py-24 lg:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-on-scroll">
              <div
                ref={aboutImgRef}
                onMouseMove={onAboutMove}
                onMouseLeave={onAboutLeave}
                className="relative aspect-[4/5] rounded-2xl overflow-hidden card-shadow bg-bg-secondary"
                style={{ transition: "transform .3s ease-out" }}
              >
                <img src="images\Blue coloured profile img.jfif" alt="Muhammad Aashir" className="w-full h-full object-cover object-top" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <div className="bg-accent text-white text-xs font-bold tracking-wide uppercase px-5 py-2.5 rounded-lg shadow-md">
                    Web Strategist & Architect
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="reveal-on-scroll">
                <span className="text-[10px] font-bold tracking-widest uppercase text-accent mb-4 block">About Me</span>
                <h2 className="font-geist font-semibold text-3xl sm:text-4xl tracking-tight leading-[1.15] mb-8">
                  Driven by curiosity,
                  <br />
                  powered by <span className="text-accent">passion</span>
                </h2>
              </div>

              <div className="reveal-on-scroll space-y-5" style={{ transitionDelay: "0.1s" }}>
                <p className="text-base font-normal text-text-secondary leading-relaxed">
                  I'm Muhammad Aashir — a motivated professional with a keen eye for detail and a deep commitment to
                  excellence. I believe in continuous learning and pushing boundaries to deliver outstanding results.
                </p>
                <p className="text-base font-normal text-text-secondary leading-relaxed">
                  With a strong foundation in technology and a creative mindset, I strive to build solutions that
                  make a real difference. Whether it's developing web applications, optimizing search visibility, or
                  collaborating with teams — I bring energy and dedication to everything I do.
                </p>
              </div>

              <div className="reveal-on-scroll mt-10 grid grid-cols-2 gap-4" style={{ transitionDelay: "0.2s" }}>
                {[
                  [Target, "Goal-Oriented", "Focused on delivering measurable results"],
                  [Lightbulb, "Innovative", "Always exploring new approaches"],
                  [Users, "Team Player", "Thriving in collaborative environments"],
                  [Zap, "Fast Learner", "Quick to adapt and grow"],
                ].map(([IconComponent, title, desc], idx) => {
                  const Icon = IconComponent as React.ComponentType<SVGIconProps>;
                  return (
                    <div
                      key={idx}
                      className="skill-card border border-border-light rounded-xl p-5 bg-bg-secondary/50 relative overflow-hidden"
                    >
                      <div className="skill-card-glow" />
                      <div className="skill-icon w-10 h-10 bg-accent-light rounded-lg flex items-center justify-center mb-3 transition-colors">
                        <Icon className="w-5 h-5 text-accent transition-colors" />
                      </div>
                      <div className="text-sm font-semibold text-text-primary mb-1">{title}</div>
                      <div className="text-xs text-text-tertiary leading-relaxed">{desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SKILLS ========== */}
      <section id="skills" className="py-20 lg:py-28 bg-bg-secondary border-y border-border-light relative overflow-hidden">
        <div className="rail-grid-overlay" aria-hidden="true" />
        <div
          className="absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full opacity-[0.07] pointer-events-none float-animation"
          style={{ background: "#6c5ce7", filter: "blur(110px)" }}
        />
        <div
          className="absolute -bottom-32 -left-24 w-[380px] h-[380px] rounded-full opacity-[0.05] pointer-events-none float-animation"
          style={{ background: "#6c5ce7", filter: "blur(110px)", animationDelay: "1.2s" }}
        />

        <div className="max-w-6xl mx-auto px-6 relative">
          {/* header */}
          <div className="text-center mb-12">
            <span className="reveal-on-scroll text-[10px] font-bold tracking-widest uppercase text-accent mb-3 block">
              Skills &amp; Expertise
            </span>
            <h2
              className="reveal-on-scroll font-geist font-semibold text-3xl sm:text-4xl tracking-tight leading-[1.15] mb-4"
              style={{ transitionDelay: "0.1s" }}
            >
              What I bring to the <span className="text-accent">table</span>
            </h2>
            <p
              className="reveal-on-scroll text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl mx-auto"
              style={{ transitionDelay: "0.15s" }}
            >
              A blend of engineering, design and marketing disciplines — every skill backed by hands-on,
              real-world project experience.
            </p>
            <div className="reveal-on-scroll flex flex-wrap justify-center gap-2 mt-6" style={{ transitionDelay: "0.2s" }}>
              <span className="sk-stat"><b>{TOTAL_SKILLS}</b> Core Skills</span>
              <span className="sk-stat"><b>{SKILL_GROUPS.length}</b> Disciplines</span>
              <span className="sk-stat"><b>2+</b> Years Experience</span>
            </div>
          </div>

          {/* sidebar + panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* discipline selector */}
            <div className="lg:col-span-4 reveal-on-scroll">
              <div className="sk2-side" role="tablist" aria-label="Skill disciplines">
                {SKILL_GROUPS.map((group) => {
                  const GroupIcon = group.icon;
                  const isActive = activeSkillGroup === group.key;
                  return (
                    <button
                      key={group.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSkillGroup(group.key)}
                      className={`sk2-tab ${isActive ? "active" : ""}`}
                    >
                      <span className="sk2-tab-icon"><GroupIcon className="w-5 h-5" /></span>
                      <span className="sk2-tab-text">
                        <span className="sk2-tab-title">{group.title}</span>
                        <span className="sk2-tab-sub">{group.tagline}</span>
                      </span>
                      <span className="sk2-tab-count">{String(group.skills.length).padStart(2, "0")}</span>
                      <ArrowRight className="sk2-tab-arrow" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* active discipline panel */}
            <div className="lg:col-span-8 reveal-on-scroll" style={{ transitionDelay: "0.1s" }}>
              <div key={activeSkill.key} className="sk2-panel">
                <div className="sk2-panel-head">
                  <div className="sk2-panel-icon">
                    {React.createElement(activeSkill.icon, { className: "w-5 h-5" })}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-geist">{activeSkill.title}</h3>
                    <p>{activeSkill.tagline}</p>
                  </div>
                  <span className="sk2-panel-count">{activeSkill.skills.length} skills</span>
                </div>

                <div className="sk2-grid">
                  {activeSkill.skills.map((s, i) => {
                    const SkillIcon = s.icon;
                    const tier = s.level >= 90 ? "Advanced" : s.level >= 85 ? "Proficient" : "Strong";
                    return (
                      <article key={s.title} className="sk2-card" style={{ animationDelay: `${0.05 + i * 0.05}s` }}>
                        <div className="sk2-card-top">
                          <div className="sk2-card-icon"><SkillIcon className="w-4 h-4" /></div>
                          <span className="sk2-tier">{tier}</span>
                        </div>
                        <h4 className="sk2-card-title">{s.title}</h4>
                        <p className="sk2-card-desc">{s.desc}</p>
                        <div className="sk2-card-foot">
                          <div className="sk2-bar" aria-hidden="true">
                            <div
                              className="sk2-bar-fill"
                              style={{ width: `${s.level}%`, animationDelay: `${0.12 + i * 0.06}s` }}
                            />
                          </div>
                          <span className="sk2-row-pct">{s.level}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PROJECTS SECTION ========== */}
      <section id="projects" aria-label="Client project portfolio" className="py-20 lg:py-28 bg-white border-y border-border-light overflow-hidden relative">
        <div className="rail-grid-overlay" aria-hidden="true" />

        <div className="max-w-6xl mx-auto px-6 relative">
          {/* HEADER + TABS */}
          <div className="mb-12 relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="relative max-w-xl">
              <span className="ghost-heading" aria-hidden="true">WORK</span>
              <span className="relative font-mono text-[10px] font-bold tracking-widest uppercase text-accent mb-3 block">
                Portfolio — live in production
              </span>
              <h2 className="relative font-geist font-semibold text-3xl sm:text-4xl tracking-tight leading-[1.15] text-text-primary">
                Featured Work &amp; <span className="text-accent">Case Studies</span>
              </h2>
              <p className="relative text-sm sm:text-base text-text-secondary leading-relaxed mt-4">
                A curated selection of client projects, personal builds and tools — each one designed,
                developed and shipped with a focus on results.
              </p>
            </div>

            <div className="pj-tabs relative" role="tablist" aria-label="Project categories">
              <button
                type="button"
                role="tab"
                aria-selected={projectTab === "all"}
                className={`pj-tab ${projectTab === "all" ? "active" : ""}`}
                onClick={() => setProjectTab("all")}
              >
                All
              </button>
              {PROJECT_GROUPS.map((g) => (
                <button
                  key={g.key}
                  type="button"
                  role="tab"
                  aria-selected={projectTab === g.key}
                  className={`pj-tab ${projectTab === g.key ? "active" : ""}`}
                  onClick={() => setProjectTab(g.key)}
                >
                  {g.tab}
                  <span className="pj-tab-count">{g.items.length}</span>
                </button>
              ))}
            </div>
          </div>

          {/* GROUPS */}
          <div className="space-y-14">
            {PROJECT_GROUPS.filter((g) => projectTab === "all" || projectTab === g.key).map((g) => {
              const GIcon = g.icon;
              return (
                <div key={g.key} className="fw-group">
                  <div className="fw-group-head">
                    <div className="fw-group-icon"><GIcon className="w-5 h-5" /></div>
                    <div className="min-w-0">
                      <h3 className="fw-group-title font-geist">
                        {g.title} <span className="fw-group-accent">{g.accent}</span>
                      </h3>
                      <p className="fw-group-desc">{g.desc}</p>
                    </div>
                    <div className="fw-group-line hidden sm:block" />
                    <span className="fw-group-count">{g.items.length} {g.items.length === 1 ? "project" : "projects"}</span>
                  </div>

                  <div className="fw-grid">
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

      {/* ========== CERTIFICATES ========== */}
      <section id="certificates" className="py-20 lg:py-28 bg-white border-y border-border-light relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="max-w-2xl mb-12">
            <span className="reveal-on-scroll text-[10px] font-bold tracking-widest uppercase text-accent mb-3 block">
              Credentials
            </span>
            <h2
              className="reveal-on-scroll font-geist font-semibold text-3xl sm:text-4xl tracking-tight leading-[1.15] mb-4"
              style={{ transitionDelay: "0.1s" }}
            >
              Licenses &amp; <span className="text-accent">Certifications</span>
            </h2>
            <p
              className="reveal-on-scroll text-sm sm:text-base text-text-secondary leading-relaxed"
              style={{ transitionDelay: "0.15s" }}
            >
              Formal training in the Claude API, Claude Code, Shopify content marketing, and AI search.
            </p>
          </div>

          <div className="cert-grid">
            {CERTIFICATES.map((cert) => (
              <article key={cert.title} className="cert-card reveal-on-scroll">
                <div className="cert-issuer">
                  <span className="cert-mark" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></svg>
                  </span>
                  {cert.issuer}
                </div>
                <h3 className="cert-title font-geist">{cert.title}</h3>
                <p className="cert-detail">{cert.detail}</p>
                {cert.credentialId ? <p className="cert-detail">Credential ID: {cert.credentialId}</p> : null}
                <div className="cert-actions">
                  <a className="cert-link" href={cert.file} target="_blank" rel="noopener noreferrer">
                    View certificate
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  {cert.verify ? (
                    <a className="cert-link ghost" href={cert.verify} target="_blank" rel="noopener noreferrer">
                      Verify
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========== LINKEDIN CTA ========== */}
      <section className="py-24 lg:py-32 bg-bg-secondary border-y border-border-light relative overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.08] spin-slow"
          style={{ background: "#6c5ce7", filter: "blur(120px)", animationDuration: "24s" }}
        />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="reveal-on-scroll">
            <span className="text-[10px] font-bold tracking-widest uppercase text-accent mb-6 block">Let's Connect</span>
            <h2 className="font-geist font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.15] mb-8">
              Find me on <span className="text-accent">LinkedIn</span>
            </h2>
            <p className="text-base font-normal text-text-secondary leading-relaxed max-w-2xl mx-auto mb-12">
              Stay updated with my professional journey, connect for opportunities, or simply say hello. I'm always
              open to meaningful conversations and collaborations.
            </p>
          </div>

          <div className="reveal-on-scroll" style={{ transitionDelay: "0.2s" }}>
            <a
              href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group inline-flex items-center gap-4 bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-semibold tracking-wide py-4 px-10 rounded-xl transition-colors shadow-lg"
              style={{ boxShadow: "0 12px 30px rgba(10,102,194,0.25)" }}
            >
              <LinkedInIcon className="w-5 h-5" />
              Visit My LinkedIn Profile
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="reveal-on-scroll mt-16 max-w-sm mx-auto" style={{ transitionDelay: "0.3s" }}>
            <div className="card-shadow-hover bg-white border border-border-light rounded-2xl p-7 text-left card-shadow">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-border-light">
                  <img src={PROFILE_IMG} alt="Muhammad Aashir" className="w-full h-full object-cover object-top" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="font-semibold text-text-primary text-sm">Muhammad Aashir</div>
                  <div className="text-xs text-accent font-medium mt-0.5">LinkedIn Member</div>
                </div>
              </div>
              <div className="pt-4 border-t border-border-light">
                <div className="flex items-center gap-2 text-xs text-text-tertiary">
                  <LinkedInIcon className="w-3.5 h-3.5 text-text-tertiary" />
                  <span>linkedin.com/in/muhammad-aashir-a8328a355</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section id="contact" className="py-24 lg:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="reveal-on-scroll text-[10px] font-bold tracking-widest uppercase text-accent mb-4 block">
                Get In Touch
              </span>
              <h2
                className="reveal-on-scroll font-geist font-semibold text-3xl sm:text-4xl tracking-tight leading-[1.15] mb-8"
                style={{ transitionDelay: "0.1s" }}
              >
                Let's work
                <br />
                <span className="text-accent">together</span>
              </h2>
              <p className="reveal-on-scroll text-base font-normal text-text-secondary leading-relaxed mb-10" style={{ transitionDelay: "0.2s" }}>
                Have a project in mind or want to collaborate? I'd love to hear from you. Drop me a message and I'll
                get back to you as soon as possible.
              </p>

              <div className="reveal-on-scroll space-y-5" style={{ transitionDelay: "0.3s" }}>
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3 -mx-3 rounded-xl hover:bg-bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 bg-accent-light rounded-xl flex items-center justify-center group-hover:bg-accent transition-all">
                    <LinkedInIcon className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">LinkedIn</div>
                    <div className="text-xs text-text-tertiary">Muhammad Aashir</div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:aashir.muhammad78787@gmail.com"
                  className="flex items-center gap-4 group p-3 -mx-3 rounded-xl hover:bg-bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 bg-accent-light rounded-xl flex items-center justify-center group-hover:bg-accent transition-all">
                    <Mail className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">Email</div>
                    <div className="text-xs text-text-tertiary">aashir.muhammad78787@gmail.com</div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/923203530366"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex items-center gap-4 group p-3 -mx-3 rounded-xl hover:bg-bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 bg-accent-light rounded-xl flex items-center justify-center group-hover:bg-accent transition-all">
                    <svg
                      className="w-5 h-5 text-accent group-hover:text-white transition-colors"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">WhatsApp</div>
                    <div className="text-xs text-text-tertiary">+92 320 3530366</div>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 group p-3 -mx-3 rounded-xl hover:bg-bg-secondary transition-colors">
                  <div className="w-12 h-12 bg-accent-light rounded-xl flex items-center justify-center group-hover:bg-accent transition-all">
                    <MapPin className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">Location</div>
                    <div className="text-xs text-text-tertiary">Islamabad, Pakistan</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal-on-scroll" style={{ transitionDelay: "0.2s" }}>
              <form onSubmit={handleSubmit} className="bg-bg-secondary border border-border-light rounded-2xl p-8 sm:p-10 card-shadow">
                <div className="space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="text-[10px] font-bold tracking-widest uppercase text-text-tertiary mb-2.5 block">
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
                      className="input-focus w-full bg-white border border-border-light rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-[10px] font-bold tracking-widest uppercase text-text-tertiary mb-2.5 block">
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
                      className="input-focus w-full bg-white border border-border-light rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="text-[10px] font-bold tracking-widest uppercase text-text-tertiary mb-2.5 block">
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
                      className="input-focus w-full bg-white border border-border-light rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-shine group w-full bg-accent text-white text-xs font-semibold tracking-wide uppercase py-4 px-8 rounded-xl hover:bg-accent-dark transition-colors shadow-sm flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ boxShadow: "0 8px 24px rgba(108,92,231,0.2)" }}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WHATSAPP FLOAT ========== */}
      <div className="fixed bottom-4 left-4 z-50 wa-float">
        <a
          href="https://wa.me/923203530366"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="group inline-flex w-12 h-12 items-center justify-center bg-white rounded-2xl shadow-lg hover:border-accent transition-all"
        >
          <img src={WHATSAPP_IMG} alt="WhatsApp" className="w-5 h-5" loading="lazy" referrerPolicy="no-referrer" />
        </a>
      </div>

      {/* ========== FOOTER ========== */}
      <footer className="bg-bg-secondary border-t border-border-light py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-white font-geist font-bold text-sm">MA</span>
                </div>
                <span className="font-geist font-semibold text-text-primary tracking-tight">Muhammad Aashir</span>
              </div>
              <p className="text-sm text-text-tertiary leading-relaxed max-w-sm">
                Building the future, one project at a time. Let's connect and create something remarkable together.
              </p>
            </div>

            <div className="md:col-span-3">
              <div className="text-[10px] font-bold tracking-widest uppercase text-text-tertiary mb-4">Navigation</div>
              <div className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToHash(e, link.href)}
                    className="block text-sm text-text-secondary hover:text-accent transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="text-[10px] font-bold tracking-widest uppercase text-text-tertiary mb-4">Connect</div>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/muhammad-aashir-a8328a355/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border border-border-light rounded-xl flex items-center justify-center hover:border-accent hover:bg-accent-light transition-all shadow-sm"
                >
                  <LinkedInIcon className="w-4 h-4 text-text-secondary" />
                </a>
                <a
                  href="mailto:aashir.muhammad78787@gmail.com"
                  className="w-10 h-10 bg-white border border-border-light rounded-xl flex items-center justify-center hover:border-accent hover:bg-accent-light transition-all shadow-sm"
                >
                  <Mail className="w-4 h-4 text-text-secondary" />
                </a>
                <a
                  href="https://wa.me/923203530366"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border border-border-light rounded-xl flex items-center justify-center hover:border-accent hover:bg-accent-light transition-all shadow-sm"
                >
                  <img src={WHATSAPP_IMG} alt="WhatsApp" className="w-4 h-4" loading="lazy" referrerPolicy="no-referrer" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ========== TOAST ========== */}
      <div className={`toast fixed bottom-6 right-6 z-50 bg-white border border-accent/20 px-6 py-4 flex items-center gap-3 rounded-xl shadow-xl ${toast.show ? "show" : ""}`}>
        <div className="w-2.5 h-2.5 bg-accent rounded-full pulse-dot" />
        <span className="text-sm text-text-primary font-medium">{toast.message}</span>
      </div>
    </div>
  );
}