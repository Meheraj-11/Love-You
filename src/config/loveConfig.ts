/**
 * ============================================================================
 * EDITABLE LOVE LETTER CONFIGURATION
 * ============================================================================
 * Customize the salutation, body paragraphs, and closing signature below
 * to personalize your romantic surprise. Each item in `paragraphs` renders
 * as its own warm, spaced line in the animated keepsake letter.
 * ============================================================================
 */

export interface LoveLetterConfig {
  /** Greeting line at the top of the letter */
  salutation: string;
  /** Main body paragraphs displayed inside the unfolded stationery */
  paragraphs: string[];
  /** Closing signature at the bottom of the letter */
  signature: string;
}

export const LOVE_LETTER_CONFIG: LoveLetterConfig = {
  salutation: 'Dear Someone Special,',
  paragraphs: [
    'You are a wonderful part of this little story.',
    'I created this small surprise to bring a smile to your face.',
    'No matter what, I hope this little website makes your day a little brighter.',
    'Sending you lots of happiness and love! ❤️',
  ],
  signature: 'With Love.',
};

/**
 * Playful micro-hints displayed gently when someone tries to hover or tap
 * the "NO 🙈" button on Screen 2.
 */
export const NO_BUTTON_HINTS: string[] = [
  'Oops, missed! Try again 🙈',
  'Are you sure about that? 💕',
  'That button is feeling shy ✨',
  'Pretty please say yes? 🌹',
  'My heart only hears yes! ❤️',
  'Still catching feelings? 😉',
];
