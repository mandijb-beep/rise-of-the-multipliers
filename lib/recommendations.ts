import { CraftChoice, MoodChoice, SuggestionCard, YarnInput } from '@/lib/types';

const quickWinByWeight: Record<YarnInput['weight'], string> = {
  lace: 'Lightweight cowl',
  fingering: 'Simple socks',
  sport: 'Textured beanie',
  dk: 'Ribbed hat',
  worsted: 'Chunky cowl',
  bulky: 'One-skein neck warmer',
  'super bulky': 'Cozy ear warmer'
};

const practicalByWeight: Record<YarnInput['weight'], string> = {
  lace: 'Layering scarf',
  fingering: 'Everyday mittens',
  sport: 'Market bag',
  dk: 'Comfy house slippers',
  worsted: 'Winter hat + mitt set',
  bulky: 'Warm headband',
  'super bulky': 'Boot toppers'
};

const cuteByWeight: Record<YarnInput['weight'], string> = {
  lace: 'Lacy head scarf',
  fingering: 'Bow hair tie set',
  sport: 'Textured plant cozy',
  dk: 'Amigurumi mini trio',
  worsted: 'Striped mug hugs',
  bulky: 'Pompom beanie',
  'super bulky': 'Statement cowl'
};

function yardageBand(yardage: number) {
  if (yardage < 150) return 'small';
  if (yardage < 400) return 'medium';
  if (yardage < 750) return 'large';
  return 'extra';
}

export function buildRecommendations(
  craft: CraftChoice,
  yarn: YarnInput,
  mood: MoodChoice
): SuggestionCard[] {
  const moodResolved = mood === 'pick for me' ? (['quick win', 'use it up', 'practical', 'cute'] as const)[yarn.skeins % 4] : mood;

  const baseTitle =
    moodResolved === 'quick win'
      ? quickWinByWeight[yarn.weight]
      : moodResolved === 'practical'
        ? practicalByWeight[yarn.weight]
        : cuteByWeight[yarn.weight];

  const band = yardageBand(yarn.yardage);
  const fiberHint = yarn.fiber?.trim() ? ` Works beautifully in ${yarn.fiber}.` : '';

  const craftHint =
    craft === 'either' ? 'Pick knit or crochet based on your mood.' : `Tailor stitch choice for ${craft}.`;

  const stretchTitle =
    band === 'small'
      ? 'Colorwork wrist warmers'
      : band === 'medium'
        ? 'Textured cowl'
        : band === 'large'
          ? 'Shoulder wrap'
          : 'Lightweight sweater tee';

  const creativeTitle =
    moodResolved === 'use it up'
      ? 'Scrap-happy stripe project'
      : yarn.skeins > 4
        ? 'Mix-and-match patchwork accessory'
        : 'Statement accessory with contrast trim';

  return [
    {
      label: 'Best Fit',
      title: baseTitle,
      patternType: `${craft === 'either' ? 'Knit or crochet' : craft} pattern`,
      reason: `Balanced for ${yarn.yardage} yards across ${yarn.skeins} skein(s). ${craftHint}${fiberHint}`
    },
    {
      label: 'Stretch Option',
      title: stretchTitle,
      patternType: `${craft === 'either' ? 'Hybrid-friendly' : craft}-leaning pattern`,
      reason: `A little ambitious for your stash size (${band} yardage), but still realistic with mindful gauge choices.`
    },
    {
      label: 'Creative Option',
      title: creativeTitle,
      patternType: 'Flexible stash-busting idea',
      reason: 'Great for personal flair: combine textures, add stripes, or use playful finishing details.'
    }
  ];
}
