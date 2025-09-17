
import { PromptCategory } from './types';
import type { Prompt } from './types';

// NOTE: In a full-scale application, this list would likely be fetched from a database or a separate JSON file.
export const PROMPTS: Prompt[] = [
  // Most Viral
  { text: 'Turn the person into a majestic fantasy elf with glowing eyes.', category: PromptCategory.VIRAL },
  { text: 'Add a cute, fluffy creature sitting on their shoulder.', category: PromptCategory.VIRAL },
  { text: 'Change the background to a vibrant, bustling cyberpunk city at night.', category: PromptCategory.VIRAL },
  { text: 'Make it look like a vintage polaroid photo from the 1980s.', category: PromptCategory.VIRAL },
  
  // Most Used
  { text: 'Improve the lighting and enhance the colors.', category: PromptCategory.USED },
  { text: 'Remove the background and replace it with a beautiful beach at sunset.', category: PromptCategory.USED },
  { text: 'Give the photo a dramatic, cinematic look.', category: PromptCategory.USED },
  { text: 'Add a subtle lens flare effect coming from the top right corner.', category: PromptCategory.USED },

  // Fantasy
  { text: 'Surround the subject with magical, floating runes.', category: PromptCategory.FANTASY },
  { text: 'Give them dragon wings made of ethereal light.', category: PromptCategory.FANTASY },
  { text: 'Place them in an ancient, enchanted forest with giant mushrooms.', category: PromptCategory.FANTASY },
  { text: 'Transform their clothing into ornate, medieval armor.', category: PromptCategory.FANTASY },

  // Cyberpunk
  { text: 'Add glowing neon tattoos to their arms.', category: PromptCategory.CYBERPUNK },
  { text: 'Replace their eyes with futuristic cybernetic implants.', category: PromptCategory.CYBERPUNK },
  { text: 'Add holographic advertisements floating in the background.', category: PromptCategory.CYBERPUNK },
  { text: 'Apply a glitch effect to parts of the image.', category: PromptCategory.CYBERPUNK },

  // Surreal
  { text: 'Make the sky filled with floating jellyfish instead of clouds.', category: PromptCategory.SURREAL },
  { text: 'Have a river of stars flowing through the landscape.', category: PromptCategory.SURREAL },
  { text: 'Melt the objects in the background like a Salvador Dalí painting.', category: PromptCategory.SURREAL },
  { text: 'Let a flock of origami birds fly across the scene.', category: PromptCategory.SURREAL },

  // Female Portraits
  { text: 'Transform her into a forest nymph with flowers in her hair.', category: PromptCategory.FEMALE },
  { text: 'Illustrate her as a powerful queen on a gothic throne.', category: PromptCategory.FEMALE },
  { text: 'Give her a futuristic sci-fi look with neon accents on her face.', category: PromptCategory.FEMALE },
  { text: 'Reimagine her as a 1920s flapper with a feathered headband.', category: PromptCategory.FEMALE },
  { text: 'Paint her in the style of a classical Renaissance portrait.', category: PromptCategory.FEMALE },
  { text: 'Turn her into a warrior princess with intricate armor.', category: PromptCategory.FEMALE },
  { text: 'Add cosmic and galaxy elements to her hair and makeup.', category: PromptCategory.FEMALE },
  { text: 'Make her a steampunk inventor with goggles and brass accessories.', category: PromptCategory.FEMALE },
  { text: 'Surround her with a whirlwind of autumn leaves.', category: PromptCategory.FEMALE },
  { text: 'Give her ethereal, glowing butterfly wings.', category: PromptCategory.FEMALE },
  { text: 'Depict her as a mysterious sorceress casting a spell.', category: PromptCategory.FEMALE },
  { text: 'Place her in a serene Japanese garden with cherry blossoms.', category: PromptCategory.FEMALE },
  { text: 'Change her outfit to a high-fashion couture gown.', category: PromptCategory.FEMALE },
  { text: 'Add tribal-style face paint with bold patterns.', category: PromptCategory.FEMALE },
  { text: 'Illustrate her as a mermaid with iridescent scales.', category: PromptCategory.FEMALE },
  
  // Male Portraits
  { text: 'Reimagine him as a rugged viking warrior with braided hair.', category: PromptCategory.MALE },
  { text: 'Turn him into a sharp, well-dressed secret agent in a noir city.', category: PromptCategory.MALE },
  { text: 'Illustrate him as a wise old wizard with a long beard.', category: PromptCategory.MALE },
  { text: 'Give him a cyberpunk look with cybernetic enhancements.', category: PromptCategory.MALE },
  { text: 'Depict him as a noble knight in shining armor.', category: PromptCategory.MALE },
  { text: 'Transform him into a rockstar on a concert stage with spotlights.', category: PromptCategory.MALE },
  { text: 'Make him a desert wanderer with weathered clothing.', category: PromptCategory.MALE },
  { text: 'Recreate the photo in a comic book art style with bold lines.', category: PromptCategory.MALE },
  { text: 'Place him in the cockpit of a futuristic spaceship.', category: PromptCategory.MALE },
  { text: 'Add a majestic wolf companion standing next to him.', category: PromptCategory.MALE },
  { text: 'Turn him into a fire-bender, manipulating flames with his hands.', category: PromptCategory.MALE },
  { text: 'Illustrate him as a pharaoh in ancient Egypt.', category: PromptCategory.MALE },
  { text: 'Change his clothes to a formal Venetian masquerade costume.', category: PromptCategory.MALE },
  { text: 'Give him glowing, magical tattoos that cover his arms.', category: PromptCategory.MALE },
  { text: 'Portray him as a seasoned pirate captain on the deck of his ship.', category: PromptCategory.MALE },
];
