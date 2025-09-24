'use client';

import React from 'react';

export const Logo: React.FC = () => (
    <svg width="32" height="32" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: 'rgb(34, 211, 238)', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: 'rgb(139, 92, 246)', stopOpacity: 1}} />
            </linearGradient>
        </defs>
        <path d="M 20,20 L 80,20 L 80,80 L 20,80 Z" fill="url(#grad1)" transform="rotate(45 50 50)"/>
        <path d="M 35,35 L 65,35 L 65,65 L 35,65 Z" fill="#1e293b" transform="rotate(45 50 50)"/>
        <path d="M 45,45 L 55,45 L 55,55 L 45,55 Z" fill="url(#grad1)" transform="rotate(45 50 50)"/>
    </svg>
);
