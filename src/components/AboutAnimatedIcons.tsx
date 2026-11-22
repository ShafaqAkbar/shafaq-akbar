import { motion } from 'motion/react';

export function StrategyGrowthIcon() {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="growthGrad" x1="28" y1="176" x2="188" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7E22CE" />
          <stop offset="50%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D946EF" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#D946EF" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id="growthGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C026D3" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#140D24" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="132" cy="88" r="78" fill="url(#growthGlow)" />

      <g stroke="#FAF5FF" strokeOpacity="0.1" strokeWidth="1">
        <line x1="36" y1="168" x2="192" y2="168" />
        <line x1="36" y1="130" x2="192" y2="130" strokeDasharray="3 5" />
        <line x1="36" y1="92" x2="192" y2="92" strokeDasharray="3 5" />
        <line x1="36" y1="54" x2="192" y2="54" strokeDasharray="3 5" />
      </g>

      {[
        { x: 50, y: 128, h: 40, delay: 0 },
        { x: 84, y: 106, h: 62, delay: 0.35 },
        { x: 118, y: 84, h: 84, delay: 0.7 },
        { x: 152, y: 56, h: 112, delay: 1.05 },
      ].map((bar, idx) => (
        <motion.rect
          key={idx}
          x={bar.x}
          y={bar.y}
          width="18"
          height={bar.h}
          rx="9"
          fill="url(#barGrad)"
          stroke="#E879F9"
          strokeOpacity="0.38"
          strokeWidth="1"
          style={{ transformOrigin: `${bar.x + 9}px 168px` }}
          animate={{ scaleY: [0.88, 1.05, 0.88], opacity: [0.55, 0.95, 0.55] }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: bar.delay,
          }}
        />
      ))}

      <motion.path
        d="M44 148 C72 142, 86 116, 110 104 C132 93, 146 76, 178 44"
        stroke="url(#growthGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0.2, opacity: 0.6 }}
        animate={{ pathLength: [0.25, 1, 1], opacity: [0.75, 1, 0.85] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.path
        d="M162 42 L180 42 L180 60"
        stroke="#F472B6"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ opacity: [0.45, 1, 0.45], scale: [0.95, 1.08, 0.95] }}
        style={{ transformOrigin: '176px 46px' }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.circle
        cx="178"
        cy="44"
        r="7"
        fill="#D946EF"
        animate={{ scale: [1, 1.45, 1], opacity: [0.9, 0.35, 0.9] }}
        style={{ transformOrigin: '178px 44px' }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="178" cy="44" r="3.5" fill="#FAF5FF" />
    </svg>
  );
}

export function BrandOrbitIcon() {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="orbitRing1" x1="30" y1="30" x2="190" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F472B6" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#D946EF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.65" />
        </linearGradient>
        <radialGradient id="orbitCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C026D3" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#140D24" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="115" cy="105" r="82" fill="url(#orbitCoreGlow)" />

      <motion.g
        style={{ transformOrigin: '115px 105px' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="115"
          cy="105"
          r="70"
          stroke="url(#orbitRing1)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="185" cy="105" r="6" fill="#F472B6" />
        <circle cx="45" cy="105" r="4.5" fill="#D946EF" />
        <circle cx="115" cy="35" r="5" fill="#FAF5FF" />
      </motion.g>

      <motion.g
        style={{ transformOrigin: '115px 105px' }}
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      >
        <ellipse
          cx="115"
          cy="105"
          rx="46"
          ry="46"
          stroke="#FAF5FF"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <circle cx="147" cy="73" r="5" fill="#D946EF" />
        <circle cx="83" cy="137" r="4" fill="#F472B6" />
      </motion.g>

      <motion.g
        style={{ transformOrigin: '115px 105px' }}
        animate={{ scale: [0.94, 1.07, 0.94] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle
          cx="115"
          cy="105"
          r="24"
          fill="#1D1333"
          stroke="#D946EF"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <path
          d="M115 91 L118.8 101.2 L129 105 L118.8 108.8 L115 119 L111.2 108.8 L101 105 L111.2 101.2 Z"
          fill="url(#orbitRing1)"
        />
      </motion.g>
    </svg>
  );
}

export function ViralReachIcon() {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="reachGrad" x1="55" y1="45" x2="175" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="50%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#7E22CE" />
        </linearGradient>
        <radialGradient id="reachGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C026D3" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#140D24" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="120" cy="102" r="82" fill="url(#reachGlow)" />

      {[0, 0.9, 1.8].map((delay, idx) => (
        <motion.circle
          key={idx}
          cx="120"
          cy="102"
          r="26"
          stroke="url(#reachGrad)"
          strokeWidth="1.8"
          style={{ transformOrigin: '120px 102px' }}
          initial={{ scale: 0.9, opacity: 0.85 }}
          animate={{ scale: [0.9, 2.75], opacity: [0.75, 0] }}
          transition={{
            duration: 2.7,
            repeat: Infinity,
            ease: 'easeOut',
            delay,
          }}
        />
      ))}

      {[
        { cx: 64, cy: 62, r: 4, delay: 0 },
        { cx: 176, cy: 68, r: 5, delay: 0.6 },
        { cx: 168, cy: 148, r: 4, delay: 1.2 },
      ].map((dot, idx) => (
        <motion.circle
          key={idx}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill="#F472B6"
          animate={{ y: [-4, 4, -4], opacity: [0.45, 0.95, 0.45] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: dot.delay,
          }}
        />
      ))}

      <motion.g
        style={{ transformOrigin: '120px 102px' }}
        animate={{ scale: [1, 1.09, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle
          cx="120"
          cy="102"
          r="26"
          fill="#1D1333"
          stroke="url(#reachGrad)"
          strokeWidth="2"
        />
        <path
          d="M120 113.5 C120 113.5 107.5 105.6 107.5 97.6 C107.5 93.7 110.5 90.8 114.2 90.8 C116.8 90.8 118.9 92.2 120 94.3 C121.1 92.2 123.2 90.8 125.8 90.8 C129.5 90.8 132.5 93.7 132.5 97.6 C132.5 105.6 120 113.5 120 113.5 Z"
          fill="url(#reachGrad)"
        />
      </motion.g>
    </svg>
  );
}
