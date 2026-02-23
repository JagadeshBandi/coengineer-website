'use client';

import React from 'react';

const HumanRobotFace: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Male Human-Robot Hybrid Face Gradients */}
      <defs>
        <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E6D3" />
          <stop offset="50%" stopColor="#E8D4B8" />
          <stop offset="100%" stopColor="#D4A574" />
        </linearGradient>
        <linearGradient id="techGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6B7280" />
          <stop offset="100%" stopColor="#374151" />
        </linearGradient>
        <linearGradient id="eyeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <radialGradient id="irisGradient">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="70%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#60A5FA" />
        </radialGradient>
        <linearGradient id="hairGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="50%" stopColor="#374151" />
          <stop offset="100%" stopColor="#1F2937" />
        </linearGradient>
      </defs>
      
      {/* Male Face Shape - Stronger jawline with breathing animation */}
      <path d="M 8 8 Q 12 6 16 8 L 18 12 Q 18 16 16 18 L 8 18 Q 6 16 6 12 Z" 
            fill="url(#skinGradient)" stroke="#C19660" strokeWidth="1">
        <animate attributeName="d" 
                 values="M 8 8 Q 12 6 16 8 L 18 12 Q 18 16 16 18 L 8 18 Q 6 16 6 12 Z;
                         M 8 7.8 Q 12 5.8 16 7.8 L 18 12 Q 18 16.2 16 18.2 L 8 18.2 Q 6 16.2 6 12 Z;
                         M 8 8 Q 12 6 16 8 L 18 12 Q 18 16 16 18 L 8 18 Q 6 16 6 12 Z" 
                 dur="4s" repeatCount="indefinite"/>
      </path>
      
      {/* Male Hair - Short professional with subtle movement */}
      <path d="M 7 9 Q 12 4 17 9 L 17 11 Q 12 8 7 11 Z" 
            fill="url(#hairGradient)" stroke="#1F2937" strokeWidth="0.5">
        <animate attributeName="d" 
                 values="M 7 9 Q 12 4 17 9 L 17 11 Q 12 8 7 11 Z;
                         M 7 8.8 Q 12 3.8 17 8.8 L 17 10.8 Q 12 7.8 7 10.8 Z;
                         M 7 9 Q 12 4 17 9 L 17 11 Q 12 8 7 11 Z" 
                 dur="5s" repeatCount="indefinite"/>
      </path>
      
      {/* Sideburns with pulsing */}
      <rect x="6" y="11" width="1.5" height="4" fill="url(#hairGradient)" opacity="0.8">
        <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite"/>
      </rect>
      <rect x="16.5" y="11" width="1.5" height="4" fill="url(#hairGradient)" opacity="0.8">
        <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" begin="1.5s" repeatCount="indefinite"/>
      </rect>
      
      {/* Tech Integration Lines with scanning */}
      <path d="M 8 8 L 6 6 M 16 8 L 18 6 M 8 16 L 6 18 M 16 16 L 18 18" 
            stroke="#6B7280" strokeWidth="0.5" opacity="0.6">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite"/>
      </path>
      
      {/* Male Eyes - Deeper set with blinking */}
      <ellipse cx="9" cy="11.5" rx="2.2" ry="1.6" fill="#FFFFFF" stroke="#C19660" strokeWidth="0.5">
        <animate attributeName="ry" values="1.6;0.2;1.6" dur="4s" begin="0s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="15" cy="11.5" rx="2.2" ry="1.6" fill="#FFFFFF" stroke="#C19660" strokeWidth="0.5">
        <animate attributeName="ry" values="1.6;0.2;1.6" dur="4s" begin="0.2s" repeatCount="indefinite"/>
      </ellipse>
      
      {/* Advanced Robot Irises with enhanced pulsing */}
      <circle cx="9" cy="11.5" r="1.1" fill="url(#irisGradient)">
        <animate attributeName="r" values="1.1;1.4;1.1" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="15" cy="11.5" r="1.1" fill="url(#irisGradient)">
        <animate attributeName="r" values="1.1;1.4;1.1" dur="2s" begin="0.3s" repeatCount="indefinite"/>
      </circle>
      
      {/* Intelligent Pupils with more movement */}
      <circle cx="9" cy="11.5" r="0.5" fill="#1F2937">
        <animate attributeName="cx" values="9;8.5;9;9.5;9" dur="4s" repeatCount="indefinite"/>
        <animate attributeName="cy" values="11.5;11.3;11.5;11.7;11.5" dur="3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="15" cy="11.5" r="0.5" fill="#1F2937">
        <animate attributeName="cx" values="15;15.5;15;14.5;15" dur="4s" repeatCount="indefinite"/>
        <animate attributeName="cy" values="11.5;11.7;11.5;11.3;11.5" dur="3s" begin="1.5s" repeatCount="indefinite"/>
      </circle>
      
      {/* Eye Light Reflection with twinkling */}
      <ellipse cx="8.5" cy="11" rx="0.3" ry="0.4" fill="#FFFFFF" opacity="0.8">
        <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="15.5" cy="11" rx="0.3" ry="0.4" fill="#FFFFFF" opacity="0.8">
        <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" begin="1s" repeatCount="indefinite"/>
      </ellipse>
      
      {/* Tech Eye Enhancement - Scanning Ring with rotation */}
      <circle cx="9" cy="11.5" r="2.1" fill="none" stroke="#60A5FA" strokeWidth="0.3" opacity="0">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 9 11.5"
          to="360 9 11.5"
          dur="3s"
          repeatCount="indefinite"/>
        <animate attributeName="r" values="2.1;2.6;2.1" dur="3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.8;0;0.8" dur="3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="15" cy="11.5" r="2.1" fill="none" stroke="#60A5FA" strokeWidth="0.3" opacity="0">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 15 11.5"
          to="360 15 11.5"
          dur="3s"
          begin="1.5s"
          repeatCount="indefinite"/>
        <animate attributeName="r" values="2.1;2.6;2.1" dur="3s" begin="1.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.8;0;0.8" dur="3s" begin="1.5s" repeatCount="indefinite"/>
      </circle>
      
      {/* Male Eyebrows - Stronger with movement */}
      <path d="M 7 9 Q 9 8 11 9" stroke="#4B5563" strokeWidth="1" fill="none" strokeLinecap="round">
        <animate attributeName="d" values="M 7 9 Q 9 8 11 9;M 7 8.5 Q 9 7.5 11 8.5;M 7 9 Q 9 8 11 9" dur="6s" repeatCount="indefinite"/>
      </path>
      <path d="M 13 9 Q 15 8 17 9" stroke="#4B5563" strokeWidth="1" fill="none" strokeLinecap="round">
        <animate attributeName="d" values="M 13 9 Q 15 8 17 9;M 13 8.5 Q 15 7.5 17 8.5;M 13 9 Q 15 8 17 9" dur="6s" begin="3s" repeatCount="indefinite"/>
      </path>
      
      {/* Male Nose - More defined with subtle movement */}
      <path d="M 12 10 L 11 13 L 12 14 L 13 13 Z" fill="#E8D4B8" stroke="#C19660" strokeWidth="0.5">
        <animateTransform
          attributeName="transform"
          type="scale"
          values="1;1.05;1"
          dur="4s"
          repeatCount="indefinite"/>
      </path>
      <circle cx="12" cy="10" r="0.3" fill="#60A5FA">
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="r" values="0.3;0.5;0.3" dur="2s" repeatCount="indefinite"/>
      </circle>
      
      {/* Male Mouth - Less curved with talking animation */}
      <path d="M 9 15.5 L 15 15.5" stroke="#6B7280" strokeWidth="1" strokeLinecap="round">
        <animate attributeName="d" values="M 9 15.5 L 15 15.5;M 9 15.5 Q 12 16.5 15 15.5;M 9 15.5 L 15 15.5" dur="4s" repeatCount="indefinite"/>
      </path>
      
      {/* Tech Mouth Details with enhanced pulsing */}
      <circle cx="10" cy="15.5" r="0.2" fill="#60A5FA" opacity="0.6">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite"/>
        <animate attributeName="r" values="0.2;0.4;0.2" dur="1.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="14" cy="15.5" r="0.2" fill="#60A5FA" opacity="0.6">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" begin="0.5s" repeatCount="indefinite"/>
        <animate attributeName="r" values="0.2;0.4;0.2" dur="1.5s" begin="0.5s" repeatCount="indefinite"/>
      </circle>
      
      {/* Forehead Tech Circuit with enhanced activity */}
      <rect x="11" y="7" width="2" height="0.3" rx="0.15" fill="#6B7280" opacity="0.7">
        <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="width" values="2;2.5;2" dur="2s" repeatCount="indefinite"/>
      </rect>
      <circle cx="11" cy="7.15" r="0.2" fill="#60A5FA">
        <animate attributeName="r" values="0.2;0.3;0.2" dur="1s" repeatCount="indefinite"/>
      </circle>
      <circle cx="13" cy="7.15" r="0.2" fill="#60A5FA">
        <animate attributeName="r" values="0.2;0.3;0.2" dur="1s" begin="0.5s" repeatCount="indefinite"/>
      </circle>
      
      {/* Side Tech Elements with enhanced movement */}
      <rect x="5" y="10" width="1" height="4" rx="0.5" fill="url(#techGradient)" opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.4;0.8" dur="3s" repeatCount="indefinite"/>
        <animate attributeName="height" values="4;4.5;4" dur="3s" repeatCount="indefinite"/>
      </rect>
      <rect x="18" y="10" width="1" height="4" rx="0.5" fill="url(#techGradient)" opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.4;0.8" dur="3s" begin="1.5s" repeatCount="indefinite"/>
        <animate attributeName="height" values="4;4.5;4" dur="3s" begin="1.5s" repeatCount="indefinite"/>
      </rect>
      
      {/* Chin Tech Node with enhanced pulsing */}
      <circle cx="12" cy="18" r="0.5" fill="#6B7280">
        <animate attributeName="r" values="0.5;0.7;0.5" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="12" cy="18" r="0.3" fill="#60A5FA">
        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
        <animate attributeName="r" values="0.3;0.5;0.3" dur="1s" repeatCount="indefinite"/>
      </circle>
      
      {/* Jawline definition with subtle movement */}
      <path d="M 8 16 Q 12 17 16 16" stroke="#C19660" strokeWidth="0.5" fill="none" opacity="0.5">
        <animate attributeName="d" values="M 8 16 Q 12 17 16 16;M 8 15.8 Q 12 16.8 16 15.8;M 8 16 Q 12 17 16 16" dur="5s" repeatCount="indefinite"/>
      </path>
    </svg>
  );
};

export default HumanRobotFace;
