<script lang="ts">
  type MFontStyle = 'current' | 'serif' | 'rounded' | 'condensed' | 'humanist';
  type Props = { mFontStyle?: MFontStyle; blackCardBack?: boolean };
  let { mFontStyle = 'current', blackCardBack = false }: Props = $props();
</script>

<svg
  class="manatee-logo"
  class:m-serif={mFontStyle === 'serif'}
  class:m-rounded={mFontStyle === 'rounded'}
  class:m-condensed={mFontStyle === 'condensed'}
  class:m-humanist={mFontStyle === 'humanist'}
  class:black-card-logo={blackCardBack}
  viewBox="0 0 600 600"
  role="img"
  aria-label="Manatees logo with an M box over the manatee midsection"
  xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(0 600) scale(0.1 -0.1)" fill="currentColor" stroke="none">
    <path
      d="M4100 5283 c-251 -18 -506 -104 -704 -237 -61 -41 -75 -46 -125 -46 -188 0 -441 -45 -648 -115 -882 -299 -1493 -867 -1667 -1550 -15 -55 -33 -154 -42 -220 -9 -66 -16 -120 -17 -121 -25 -11 -154 -120 -222 -189 -115 -115 -212 -250 -280 -390 -98 -200 -134 -339 -142 -555 -13 -349 101 -685 307 -904 220 -234 469 -267 793 -105 349 174 570 503 527 785 -15 98 -46 174 -123 302 -36 59 -72 122 -81 140 l-17 33 108 -8 c237 -17 648 0 779 33 21 5 21 4 17 -83 -8 -154 43 -322 137 -446 112 -149 278 -196 434 -124 82 38 219 177 263 268 53 108 64 172 70 405 l5 211 109 47 c208 91 487 268 689 438 39 33 73 58 76 55 11 -11 -52 -149 -129 -280 -141 -240 -183 -377 -156 -505 37 -182 285 -226 554 -98 219 103 396 343 435 589 8 50 11 122 7 205 -7 129 -17 188 -57 307 -12 36 -20 67 -19 69 2 1 38 15 80 30 137 49 276 148 342 244 25 35 33 40 80 45 112 12 224 91 268 190 20 43 24 69 24 152 0 93 -2 105 -32 166 -30 61 -81 119 -142 161 -23 16 -23 18 -13 90 21 141 -16 275 -118 422 -113 164 -298 319 -500 421 -270 136 -557 191 -870 168z m445 -157 c273 -60 510 -184 698 -365 153 -147 227 -281 227 -411 0 -90 -4 -100 -38 -91 -25 7 -27 10 -24 59 6 92 -39 181 -106 209 -96 40 -178 -40 -170 -166 l3 -56 -71 -6 c-92 -9 -173 -32 -255 -75 -138 -73 -177 -143 -102 -183 25 -13 28 -12 133 55 94 59 175 79 325 79 108 0 143 -4 205 -23 126 -39 221 -107 263 -186 16 -31 22 -59 22 -117 0 -66 -3 -81 -28 -117 -65 -99 -180 -127 -282 -68 -122 70 -122 70 -210 -4 -115 -97 -229 -130 -337 -95 -81 25 -147 79 -181 149 -36 72 -66 88 -105 59 -36 -27 -38 -52 -8 -115 63 -132 220 -228 376 -228 96 0 218 45 300 109 56 44 59 44 96 25 19 -10 34 -22 34 -26 0 -21 -119 -120 -188 -156 -204 -107 -459 -135 -732 -82 -160 31 -280 80 -428 176 -45 30 -92 54 -102 54 -28 0 -60 -35 -60 -65 0 -34 33 -64 139 -125 142 -83 350 -153 494 -167 37 -3 70 -10 73 -14 6 -11 -69 -53 -136 -75 -71 -24 -234 -24 -299 0 -64 24 -99 21 -112 -8 -21 -45 -5 -72 57 -96 31 -11 83 -23 115 -27 32 -3 59 -9 59 -12 -1 -7 -63 -55 -185 -143 -161 -115 -495 -302 -511 -285 -11 10 22 121 62 205 41 89 43 116 9 138 -55 36 -91 2 -145 -138 -59 -152 -72 -238 -75 -508 -3 -264 -10 -312 -61 -412 -35 -70 -135 -172 -197 -203 -128 -64 -257 -1 -342 167 -94 189 -83 387 36 638 96 201 250 399 382 488 52 36 62 69 30 104 -29 33 -66 22 -145 -40 -171 -136 -311 -336 -418 -597 -43 -104 -23 -94 -245 -121 -171 -21 -559 -24 -720 -6 -60 7 -180 24 -265 38 -244 40 -340 27 -340 -47 0 -44 32 -60 110 -53 44 4 105 -1 190 -15 118 -20 127 -23 155 -55 44 -49 193 -313 221 -391 61 -169 6 -353 -159 -531 -169 -182 -394 -294 -592 -296 -79 -1 -99 2 -150 26 -209 96 -371 339 -441 666 -22 104 -25 363 -5 455 67 304 236 594 452 774 l62 52 13 -30 c22 -52 98 -51 108 2 3 12 7 90 10 172 3 112 11 177 29 255 154 650 716 1200 1512 1479 203 72 495 141 592 141 l33 0 -41 -52 c-55 -70 -64 -94 -44 -124 10 -16 25 -24 45 -24 24 0 39 13 89 74 96 118 192 192 347 269 120 60 210 91 335 116 146 29 155 30 339 25 126 -3 191 -9 275 -28z m340 -2038 c29 -91 55 -245 55 -323 0 -69 -24 -199 -50 -268 -37 -99 -71 -149 -159 -238 -95 -95 -181 -145 -301 -175 -74 -19 -182 -15 -218 7 -77 48 -37 230 102 459 90 147 131 240 161 361 13 56 26 103 27 104 2 1 24 13 49 28 25 14 68 46 96 71 45 41 55 45 109 49 32 2 69 4 81 5 19 2 25 -8 48 -80z" />
    <path
      class="face-detail face-eye"
      d="M4199 4427 c-48 -31 -82 -105 -82 -177 0 -78 32 -137 93 -167 24 -13 56 -23 70 -23 14 0 46 10 70 23 132 66 128 287 -7 356 -37 19 -107 13 -144 -12z" />
    <path
      class="face-detail"
      d="M5319 3981 c-34 -34 -37 -63 -9 -91 27 -27 52 -25 84 6 33 33 35 77 4 98 -32 22 -45 20 -79 -13z" />
    <path
      class="face-detail"
      d="M4955 3965 c-31 -30 -27 -58 11 -92 32 -29 68 -29 88 -1 22 31 20 53 -6 82 -35 38 -63 42 -93 11z" />
  </g>
  <path
    class="belly-box"
    d="M225 155H327Q349 155 349 177V230Q349 293 286 293H225Q203 293 203 271V177Q203 155 225 155Z" />
  <text class="belly-letter" x="276" y="264">M</text>
</svg>

<style>
  .manatee-logo {
    display: block;
    width: min(100%, 38rem);
    height: auto;
    color: inherit;
  }

  .manatee-logo g > path:first-child {
    fill: currentColor;
  }

  .manatee-logo .face-detail {
    fill: currentColor;
  }

  .black-card-logo g > path:first-child {
    stroke: #292526;
    stroke-width: 18;
    stroke-linejoin: round;
    paint-order: fill;
  }

  .black-card-logo .face-detail {
    transform-box: fill-box;
    transform-origin: center;
    transform: scale(0.75);
  }

  .black-card-logo .face-eye {
    transform: scale(0.88);
  }

  .belly-box {
    fill: var(--manatee-belly-color, transparent);
    stroke: currentColor;
    stroke-width: 10;
  }

  .belly-letter {
    fill: currentColor;
    font:
      800 118px/1 Arial,
      Helvetica,
      sans-serif;
    text-anchor: middle;
  }

  .m-serif .belly-letter {
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 900;
  }

  .m-rounded .belly-letter {
    font-family: 'Trebuchet MS', Arial, sans-serif;
    font-weight: 900;
  }

  .m-condensed .belly-letter {
    font-family: Impact, 'Arial Narrow', sans-serif;
    font-weight: 700;
  }

  .m-humanist .belly-letter {
    font-family: Verdana, Geneva, sans-serif;
    font-weight: 800;
  }

  .black-card-logo .belly-letter {
    font-weight: 600;
  }
</style>
