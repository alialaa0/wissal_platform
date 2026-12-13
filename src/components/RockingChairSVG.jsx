/**
 * All-wooden slatted rocking chair SVG (custom paths strictly preserved).
 * Original 500 × 500 canvas framed via viewBox "38 44 444 458" so the lowest point of
 * the curved near runner (y≈448.8) sits at ~88.4% height, matching transform-origin: 50% 88%.
 */
export const CHAIR_VIEWBOX = '38 44 444 458';

const S = '#2B1B10';

/** Static floor sketch hatching beneath the chair runners. */
export function ChairFloorHatch() {
  return (
    <svg viewBox={CHAIR_VIEWBOX} className="block h-full w-full overflow-visible" aria-hidden="true">
      <path
        d="M90 434 L132 446 M115 432 L162 448 M148 435 L195 452 M182 438 L235 456 M225 440 L282 456 M275 436 L335 448 M325 426 L385 436 M375 412 L428 422 M175 402 L222 414 M210 398 L265 410"
        stroke="#7A7168"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.38"
      />
    </svg>
  );
}

export default function RockingChairSVG() {
  return (
    <svg viewBox={CHAIR_VIEWBOX} className="block h-full w-full overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="woodBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A86E44" />
          <stop offset="50%" stopColor="#85502B" />
          <stop offset="100%" stopColor="#5E3519" />
        </linearGradient>
        <linearGradient id="woodLight" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#C88E60" />
          <stop offset="55%" stopColor="#9A6139" />
          <stop offset="100%" stopColor="#6F4121" />
        </linearGradient>
        <linearGradient id="woodSlat" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B97D50" />
          <stop offset="50%" stopColor="#965D36" />
          <stop offset="100%" stopColor="#6B3E1F" />
        </linearGradient>
        <linearGradient id="woodDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6E4020" />
          <stop offset="100%" stopColor="#43230E" />
        </linearGradient>
      </defs>

      <g id="far-rocker-base" stroke={S} strokeLinejoin="round" strokeLinecap="round">
        <path d="M188 378 C215 312, 255 292, 302 292 C348 292, 385 332, 408 394 L388 398 C368 345, 336 315, 302 315 C266 315, 232 335, 208 384 Z" fill="url(#woodDark)" strokeWidth="1.8" />
        <path d="M116 355 Q275 412 464 374 C474 372, 478 382, 468 387 Q275 428 112 367 C106 364, 109 354, 116 355 Z" fill="url(#woodDark)" strokeWidth="1.8" />
        <path d="M454 373 C464 370, 475 373, 476 381 C477 387, 467 390, 458 389 C452 385, 450 377, 454 373 Z" fill="url(#woodLight)" strokeWidth="1.8" />
      </g>

      <g id="wood-stretchers" stroke={S} strokeWidth="1.7" strokeLinecap="round">
        <path d="M126 382 L202 356 L206 365 L130 391 Z" fill="url(#woodBody)" />
        <path d="M238 376 L378 348 L381 358 L241 386 Z" fill="url(#woodLight)" />
        <path d="M326 428 L458 381 L461 389 L329 437 Z" fill="url(#woodLight)" />
      </g>

      <g id="far-upper-frame" stroke={S} strokeLinejoin="round" strokeLinecap="round">
        <path d="M202 52 C218 82, 238 158, 266 244 L254 248 C228 166, 210 94, 194 56 Z" fill="url(#woodDark)" strokeWidth="1.8" />
        <path d="M384 246 L394 246 L396 274 L384 274 Z" fill="url(#woodDark)" strokeWidth="1.6" />
        <path d="M246 184 C270 202, 304 200, 338 188 C372 176, 405 184, 412 220 C416 242, 404 258, 386 256 C372 254, 368 240, 378 232 C386 226, 392 232, 392 222 C390 202, 366 198, 338 208 C304 220, 270 220, 250 202 Z" fill="url(#woodBody)" strokeWidth="1.8" />
      </g>

      <g id="wooden-backrest" stroke={S} strokeLinejoin="round" strokeLinecap="round">
        <path d="M132 256 Q198 244 260 234 L264 248 Q200 258 136 270 Z" fill="url(#woodDark)" strokeWidth="1.8" />
        <path d="M74 78 C96 144, 120 212, 146 266 L162 263 C136 209, 112 141, 90 76 Z" fill="url(#woodSlat)" strokeWidth="1.7" />
        <path d="M100 75 C122 141, 146 208, 170 261 L186 258 C162 205, 138 138, 116 73 Z" fill="url(#woodSlat)" strokeWidth="1.7" />
        <path d="M126 72 C148 138, 172 204, 194 256 L210 253 C188 201, 164 135, 142 70 Z" fill="url(#woodSlat)" strokeWidth="1.7" />
        <path d="M152 69 C174 135, 198 200, 218 251 L234 248 C214 197, 190 132, 168 67 Z" fill="url(#woodSlat)" strokeWidth="1.7" />
        <path d="M178 66 C200 132, 222 196, 242 246 L258 243 C238 193, 216 129, 194 64 Z" fill="url(#woodSlat)" strokeWidth="1.7" />
        <path d="M82 92 C104 152, 126 208, 152 256 M108 88 C130 148, 152 204, 176 252 M134 85 C156 145, 178 200, 200 248 M160 82 C182 142, 204 196, 224 244 M186 79 C208 139, 228 192, 248 240" stroke="#4A2912" strokeWidth="0.9" opacity="0.45" />
        <path d="M54 55 Q130 42 206 51 C210 58, 211 68, 208 75 Q132 66 60 81 C54 74, 52 62, 54 55 Z" fill="url(#woodLight)" strokeWidth="2" />
        <path d="M64 64 Q130 53 198 61" stroke="#4A2912" strokeWidth="1" opacity="0.45" />
      </g>

      <g id="wooden-seat" stroke={S} strokeLinejoin="round" strokeLinecap="round">
        <path d="M258 296 Q336 286 414 274 C420 278, 420 288, 412 291 Q336 303 260 313 Z" fill="url(#woodDark)" strokeWidth="1.9" />
        <path d="M134 266 Q200 254 264 244 L280 256 Q214 267 146 280 Z" fill="url(#woodBody)" strokeWidth="1.7" />
        <path d="M146 280 Q214 267 280 256 L316 263 Q246 276 176 290 Z" fill="url(#woodLight)" strokeWidth="1.7" />
        <path d="M176 290 Q246 276 316 263 L362 269 Q290 282 216 296 Z" fill="url(#woodBody)" strokeWidth="1.7" />
        <path d="M216 296 Q290 282 362 269 L414 274 Q336 286 258 296 Z" fill="url(#woodLight)" strokeWidth="1.8" />
        <path d="M168 272 Q226 262 288 252 M198 284 Q264 272 334 262 M238 292 Q312 280 390 271" stroke="#4A2912" strokeWidth="0.95" opacity="0.45" />
      </g>

      <g id="near-foreground-wood" stroke={S} strokeLinejoin="round" strokeLinecap="round">
        <path d="M166 308 C134 330 112 362 98 398 L120 406 C132 378 150 356 174 342 C198 358 218 395 232 444 L256 442 C240 385 215 342 186 310 Z" fill="url(#woodBody)" strokeWidth="2" />
        <path d="M135 372 L148 364 M144 362 L160 352 M156 352 L172 344 M184 352 L196 364 M194 364 L208 378 M204 378 L218 394" stroke="#3B2210" strokeWidth="1.1" opacity="0.6" />
        <path d="M46 56 C40 58 41 74 51 82 C72 158 96 254 128 296 C152 324 205 324 254 316 C268 313 272 296 258 292 C248 289 242 295 244 301 C202 307 160 306 140 280 C112 242 86 146 64 56 C59 52 51 53 46 56 Z" fill="url(#woodLight)" strokeWidth="2" />
        <path d="M56 75 C76 152 100 245 132 286 M148 310 C182 316 218 314 248 308" stroke="#4A2912" strokeWidth="1" opacity="0.45" />
        <path d="M222 272 L234 272 L236 304 L222 304 Z" fill="url(#woodBody)" strokeWidth="1.8" />
        <path d="M104 202 C128 220 162 214 196 202 C228 190 258 202 262 238 C265 262 252 286 234 286 L224 282 C240 280 250 258 248 238 C244 208 220 200 192 210 C160 222 126 226 104 210 Z" fill="url(#woodDark)" strokeWidth="1.9" />
        <path d="M98 198 C124 216 158 210 192 198 C226 186 252 200 254 236 C256 262 242 284 224 282 C208 280 204 260 216 248 C224 240 234 246 234 236 C234 216 214 210 188 220 C156 232 124 236 104 218 Z" fill="url(#woodLight)" strokeWidth="2" />
        <path d="M112 212 C142 222 172 214 202 205 C224 198 242 208 244 234" stroke="#4A2912" strokeWidth="1.1" opacity="0.5" />
        <path d="M62 372 Q202 456 322 426 L326 439 Q198 474 58 384 C52 380 55 370 62 372 Z" fill="url(#woodBody)" strokeWidth="2" />
        <path d="M62 372 Q202 456 322 426 L318 421 Q202 450 66 368 Z" fill="url(#woodLight)" strokeWidth="1.4" />
        <path d="M312 421 C322 418 332 422 334 432 C335 440 326 444 316 443 C310 438 308 427 312 421 Z" fill="url(#woodLight)" strokeWidth="2" />
      </g>
    </svg>
  );
}
