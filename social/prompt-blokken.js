// Alba+ — AI-prompts voor social beelden (voor elke beeldgenerator; getest met GPT Image 2.6).
// Eén bron voor de pagina social-prompts.html: de merkblokken, de scènes en de bouwer lezen allemaal hieruit.
// Pas je een blok aan, doe het hier. Bron: "ALBA+ Prompt-bibliotheek — merkblokken" (Stijn, nov 2026).

export const MODEL = {
  name: 'GPT Image 2.6',
  quality: 'high',
  resolution: '2k',
};

export const STYLE = {
  label: 'Campagne (flash)',
  text: 'STYLE: Realistic textures and rendering. Editorial fashion-campaign photography. Dynamic campaign aesthetic. Flash is intentional, lighting the subject and creating ambience: direct on-camera flash, crisp hard-edged shadow cast onto the backdrop, slight specular highlights, gently falling-off edges. Poses are dynamic and caught in the moment. 50mm lens. Real, natural faces with fine lines and natural texture; no plastic smoothing. Subtle film-like grain.',
};

const WARDROBE = 'Wardrobe and accessories quiet and premium: cream, off-white, warm sand, no logos.';
const paper = (colour) => `SET: seamless studio paper backdrop in ${colour}, with real paper texture and gentle tonal variation from the flash fall-off — not a flat digital fill. ${WARDROBE}`;

export const SETS = {
  powder: { label: 'Muted Powder studio', swatch: '#E6CDDF', text: paper('Muted Powder, a soft dusty powder pink-lilac (#E6CDDF)') },
  water:  { label: 'Salt Water studio',   swatch: '#9FBED0', text: paper('Salt Water, a soft dusty blue (#9FBED0)') },
  dawn:   { label: 'Dawn Light studio',   swatch: '#F2DEBF', text: paper('Dawn Light, a warm sand / soft apricot (#F2DEBF)') },
  outdoor:{ label: 'Buiten, natuurlijk',  swatch: '#B7B596', text: `SET: a carefully curated natural outdoor location — dunes, a quiet park path, a field of tall grass or a pale stone wall — in soft overcast daylight. Calm, uncluttered background in muted tones that echo the brand palette (warm sand, dusty blue, soft powder pink); nothing distracting, no other people. The direct flash still lights the subject and lifts it from the ambient light. ${WARDROBE}` },
  home:   { label: 'Interieur, licht',    swatch: '#E9E1D3', text: `SET: a carefully curated, light and airy home interior: pale walls, natural materials such as linen, light wood, stone and a single plant, generous soft daylight from a large window, uncluttered, in muted tones that echo the brand palette (warm sand, dusty blue, soft powder pink). The direct flash is mixed with the daylight. ${WARDROBE}` },
  bedroom:{ label: 'Slaapkamer, wit',     swatch: '#ECEDEE', text: `SET: a minimal bedroom corner at night: plain grey-white wall, only white cotton bedding and pillows, nothing else in view. The flash makes the white fabrics glow while the room falls off into soft grey-blue darkness. ${WARDROBE}` },
  interior:{ label: 'Interieur, donker',   swatch: '#2F3033', text: 'SET: a low, dark mid-century interior in the evening: warm walnut wood panelling, a velvet armchair, deep navy-anthracite shadows (close to #2F3033). The flash lights the person; the room falls off into deep shadow. Wardrobe quiet and premium: cream, ivory, warm sand, no logos.' },
  other:  { label: 'Andere',              swatch: 'conic-gradient(#E6CDDF 0 25%, #9FBED0 0 50%, #F2DEBF 0 75%, #B7B596 0)', text: `SET: the setting described in the scene, carefully curated: calm and uncluttered, in muted tones that echo the brand palette (warm sand, dusty blue, soft powder pink); nothing distracting. ${WARDROBE}` },
};

export const PRODUCTS = {
  none: { label: 'Geen product', text: '', avoid: '', reference: null },
  jar: {
    label: 'Amber pot',
    reference: 'packshot van de pot',
    text: "PRODUCT: the uploaded reference image shows the exact product: an amber brown glass supplement jar with a brushed silver screw cap and a vertical cream-coloured 'alba+' logo plus small cream text 'Voedingssupplement / 90 capsules / 250g'. Reproduce this jar exactly — same proportions, glass colour, cap, logo position and lettering, sharp and legible, unchanged. Real amber glass: subtle reflections of the flash, slight translucency at the edges. Exactly one jar.",
    avoid: 'more than one jar, changed jar shape, clear or green glass, gold or black cap',
  },
  blister: {
    label: 'Blister met capsules',
    reference: 'foto van de blister',
    text: 'PRODUCT: the uploaded reference image is the blister: copy its shape, rounded corners, size, grid of 15 capsules in 5 rows of 3, and the diagonal, staggered angle of each capsule cavity; do not copy its capsule colour or printed text. Clear, transparent PVC cavities over a matte silver aluminium base with a fine diamond-knurled texture. Each cavity holds one oblong two-tone capsule: one half opaque, smooth and matte in {COLOUR}; the other half clear gelatin revealing a warm golden-amber oil with a tiny air bubble. All capsules identical, same orientation. Exactly one blister.',
    avoid: 'red capsules, fully coloured or fully clear capsules, capsules in different orientations, torn foil or pushed-out capsules, printed text or barcodes on the foil',
  },
};

export const CAPSULE_COLOURS = {
  powder: 'Muted Powder (#E6CDDF)',
  water: 'Salt Water (#9FBED0)',
  dawn: 'Dawn Light (#F2DEBF)',
  night: 'Night Watch (#213240)',
};

const NO_TEXT = 'No text, no typography, no graphics, no watermark anywhere except the printed label on the product.';
export const LAYOUTS = {
  feed:  { label: 'Feed 4:5',  ratio: '4:5',  zone: 'Keep the upper ~45% of the frame as calm, empty backdrop for a headline that will be added later in design software.', text: (zone) => `LAYOUT: vertical 4:5 Instagram post. ${zone} ${NO_TEXT}` },
  story: { label: 'Story 9:16', ratio: '9:16', zone: 'Keep the upper ~30% and the lower ~20% of the frame as calm, empty backdrop for text and interface elements added later. Subject in the middle band.', text: (zone) => `LAYOUT: vertical 9:16 story. ${zone} ${NO_TEXT}` },
};

export const AVOID = {
  general: 'stock-photo look, cut-out or pasted-in feeling, glossy CGI, invented text, garbled letters, altered or misspelled logo, any added text or watermark',
  campaign: 'soft beauty lighting, plastic retouched look, distorted hands, extra products floating in the frame',
};
export const avoidLine = (product) => 'AVOID: ' + [AVOID.general, AVOID.campaign, PRODUCTS[product]?.avoid].filter(Boolean).join(', ') + '.';

// Cases: prompts die al getest zijn, met het resultaat en wat we ervan leerden.
// zone: eigen tekstzone die de standaardzin van de LAYOUT vervangt (feed).
// images: resultaten (GPT Image 2.6, nov–dec 2026).
const HF = 'https://d8j0ntlcm91z4.cloudfront.net/user_3Avw2g8OKuNNpRX0wG8WNi4nsRX/';
export const CASES = [
  {
    id: 'S01', title: 'Hand reikt de pot aan', kind: 'Product in beeld', status: 'ok', set: 'powder', product: 'jar',
    brief: 'Een hand van een vrouw van rond de 50 komt rechtsonder in beeld en houdt de pot op een open handpalm, alsof ze hem aanbiedt.',
    learned: ['Met de packshot als referentie blijft het label leesbaar en klopt de pot.', 'Een handeling (aanreiken) maakt van een packshot een campagnebeeld.', 'De flitsschaduw van hand en pot geeft diepte zonder decor.'],
    images: [HF + 'hf_20261126_143937_6005342c-b261-460c-a343-b347369f77d9.png', HF + 'hf_20261126_143940_fa2eb5ac-a0d6-4448-89c1-ab2a67c13d6b.png'],
    text: "SCENE: close-up of a woman's forearm and open hand entering the frame from the lower right, presenting the alba+ jar on her flat palm like an offering. She is around 50; hand with natural veins, short unpolished nails, a thin gold ring. Sleeve of a cream knit sweater pushed up. The arm is slightly raised mid-gesture, a hint of motion. The flash throws a hard, sharp shadow of hand and jar onto the backdrop behind, slightly offset to the upper left.",
  },
  {
    id: 'S02', title: 'Pot naar de lens, vrouw half in beeld', kind: 'Product in beeld', status: 'ok', set: 'powder', product: 'jar',
    brief: 'Een vrouw van rond de 50 staat half buiten beeld en steekt lachend de pot naar de camera. De pot is het scherpste punt.',
    learned: ['De persoon laten afsnijden door de rand voelt spontaan, niet geposeerd.', 'De pot dicht bij de lens wordt vanzelf de held van het beeld.', 'Grijs haar en een lach in beweging doen meer dan perfecte make-up.'],
    images: [HF + 'hf_20261126_143937_3b088958-6e94-4443-b4b9-c48b716967df.png', HF + 'hf_20261126_143937_9e3580f8-6737-4d73-999e-19c2835cf944.png'],
    text: 'SCENE: medium campaign shot of a confident woman around 50, natural grey-streaked hair loosely tied, minimal make-up, wearing an oversized cream shirt. She is cropped by the frame — the right side of her face and shoulder enter from the right edge, eyes partly visible — and she extends her arm toward the camera, holding the alba+ jar close to the lens so it is the sharpest point and slightly larger in frame. Caught mid-movement, a small laugh, hair moving. Hard flash shadow of her silhouette on the backdrop.',
  },
  {
    id: 'C01', title: 'Lach met haar in beweging', kind: 'Carrousel · cover', status: 'ok', set: 'powder', product: 'none',
    brief: 'Coverbeeld: een vrouw van rond de 50 lacht en draait haar hoofd snel opzij, haar haar vliegt mee.',
    zone: 'Keep the lower ~25% of the frame as calm, empty backdrop for a headline that will be added later in design software.',
    learned: ['Beweging (hoofd draaien, haar) maakt het beeld levendig en herkenbaar Alba+.', 'Echte huid met lijntjes komt goed door dankzij het STYLE-blok.', 'Bij een cover: vraag de lege zone onderaan, waar de titel komt.'],
    images: [HF + 'hf_20261126_144909_b5f27d63-03f5-4000-b57f-7a50e6629609.png'],
    text: 'SCENE: cover portrait of a woman around 50 with shoulder-length dark brown hair streaked with grey, caught mid-laugh as she turns her head sharply to the side, eyes closed, hair flying with motion. Camel fine-knit crewneck sweater. Framed from the chest up, head in the upper-middle of the frame, slightly cropped by the right edge. The flash throws a soft-edged dark shadow of her profile and hair onto the backdrop behind her.',
  },
  {
    id: 'C04', title: 'Brain fog: leesbril op het hoofd', kind: 'Carrousel · uitleg', status: 'ok', set: 'water', product: 'none',
    brief: 'Een vrouw van rond de 50 zoekt verbaasd in haar zakken, terwijl haar leesbril de hele tijd op haar hoofd staat. Rechts in beeld, links ruimte voor tekst.',
    zone: 'Keep the left ~50% of the frame as calm, empty backdrop for a headline and text that will be added later in design software.',
    learned: ['Een herkenbaar moment met een knipoog werkt beter dan een symbool (dit verving een röntgenbeeld van een brein).', 'Zeg waar ze staat (“right half”) én waar de tekst komt (“left ~50%”).', 'Salt Water als achtergrond geeft rust bij een zwaarder onderwerp.'],
    images: [HF + 'hf_20261126_144906_8507a7ef-e170-40c4-b592-ccecc820a7d9.png', HF + 'hf_20261126_144911_23bf7470-cd38-4aac-a21c-8e5aff8b3968.png'],
    text: 'SCENE: a woman around 50 standing against the backdrop, mid-movement, patting the pockets of her oversized cream linen shirt with a puzzled half-smile, searching for something — while her reading glasses are pushed up on top of her head the whole time. Gentle humour about forgetfulness. She is framed from the waist up on the right half of the frame, slightly cropped by the right edge. Hard flash shadow on the backdrop to her left.',
  },
  {
    id: 'C05', title: 'Opvlieger in een donker interieur', kind: 'Carrousel · lijst', status: 'ok', set: 'interior', product: 'none',
    brief: 'Een vrouw van rond de 50 zit ’s avonds in een fauteuil, in een fauxfur jas, en waait zich koelte toe met een waaier. Elegant en met humor.',
    zone: 'Keep the left two thirds of the frame dark and calm for a headline and a numbered list that will be added later in design software.',
    learned: ['Een donker interieur kan, maar valt buiten het palet: gebruik het spaarzaam.', 'Van de twee pogingen werd er één geweigerd: hou kleding en houding ingetogen.', 'Een donkere lege zone is ideaal voor witte tekst.'],
    images: [HF + 'hf_20261126_144910_c7046004-79a6-4270-9ffb-96654ed49c23.png'],
    text: 'SCENE: a woman around 50 at home in the evening, sitting on the edge of a low velvet armchair, an oversized cream faux-fur coat slipping off one shoulder over a simple ivory silk slip dress, fanning her face with a folded paper fan, eyes closed, a small wry smile — a hot flash moment, elegant and humorous. Direct flash lights her. She sits in the right third of the frame.',
  },
  {
    id: 'N01', title: 'Lachen in de wind', kind: 'Merkbeeld', status: 'ok', set: 'dawn', product: 'none',
    brief: 'Een vrouw lacht terwijl ze haar jas aantrekt in de wind, haar haar waait voor haar gezicht.',
    learned: ['Gemaakt met de generator, vanuit een beschrijving in het Nederlands: dat werkt.', 'Wind en flits samen geven beweging zonder dat het geposeerd oogt.', 'Dawn Light kleurt in de flits warmer dan op scherm: kies Muted Powder als je het zachter wilt.'],
    images: [HF + 'hf_20261217_172406_8a7da22f-44d6-4e7a-8301-bef631ae584f.png'],
    text: 'SCENE: Een vrouw lacht terwijl ze haar jas aantrekt in de wind, haar haar waait voor haar gezicht. One clear moment, caught naturally, never posed. The direct flash throws a crisp, hard-edged shadow onto the backdrop.',
  },
  {
    id: 'N02', title: 'Wandelen met de hond', kind: 'Merkbeeld', status: 'ok', set: 'water', product: 'none',
    zone: 'Keep the left ~50% of the frame as calm, empty backdrop for a headline and text that will be added later in design software; the subject sits on the right.',
    brief: 'Een vrouw wandelt met haar kleine hondje dat plots aan de leiband trekt; ze lacht en zet een grote stap mee.',
    learned: ['Een dier brengt meteen beweging en humor in het beeld.', 'De gevraagde ruimte links voor tekst is netjes vrijgebleven.', 'Zonder leeftijd in de beschrijving kiest het model iemand jonger. Hoort de doelgroep in beeld, schrijf dan “een vrouw van rond de 50”.'],
    images: [HF + 'hf_20261217_172550_4ead3061-5cbd-4add-bfda-929b88f09d42.png', HF + 'hf_20261217_172550_459ea61e-c02e-49e5-a485-a91d1826526d.png'],
    text: 'SCENE: Een vrouw wandelt met haar kleine hondje dat plots aan de leiband trekt; ze lacht en zet een grote stap mee. One clear moment, caught naturally, never posed. The direct flash throws a crisp, hard-edged shadow onto the backdrop.',
  },
];

// Generator: zinnen die bij een eenvoudige beschrijving komen.
export const MOMENT = 'One clear moment, caught naturally, never posed. The direct flash throws a crisp, hard-edged shadow behind the subject.';
export const PRODUCT_IN_SCENE = { jar: 'The alba+ jar is clearly visible and part of the moment.', blister: 'The alba+ blister is clearly visible and part of the moment.' };
export const ZONES = {
  top:    { label: 'Boven',  feed: LAYOUTS.feed.zone, story: LAYOUTS.story.zone },
  bottom: { label: 'Onder',  feed: 'Keep the lower ~30% of the frame as calm, empty backdrop for a headline that will be added later in design software; the subject sits in the upper part.', story: 'Keep the lower ~35% of the frame as calm, empty backdrop for text added later, and the upper ~15% free of important details; the subject sits in the upper middle.' },
  left:   { label: 'Links',  feed: 'Keep the left ~50% of the frame as calm, empty backdrop for a headline and text that will be added later in design software; the subject sits on the right.', story: 'Keep the left ~50% of the frame calm and empty for text added later, and the top and bottom ~15% free of important details; the subject sits on the right.' },
  right:  { label: 'Rechts', feed: 'Keep the right ~50% of the frame as calm, empty backdrop for a headline and text that will be added later in design software; the subject sits on the left.', story: 'Keep the right ~50% of the frame calm and empty for text added later, and the top and bottom ~15% free of important details; the subject sits on the left.' },
  none:   { label: 'Geen tekst', feed: 'The image is used without text: fill the frame, but keep the composition calm.', story: 'The image is used without added text: keep the top and bottom ~15% free of important details for the interface.' },
};

// Opdracht voor ChatGPT of Claude: maakt van de beschrijving een Engelse SCENE en geeft de volledige prompt terug.
export const META = (description, blocks) => `You write image prompts for Alba+, a supplement brand for women aged 35–60 going through (peri)menopause. Brand photography: campaign style with direct on-camera flash and hard shadows (Juergen Teller, Brianna Capozzi), real unretouched people, one clear moment caught naturally, warm humour, never clinical, never stock.

Task: turn the description below into one SCENE paragraph in English of 60 to 110 words. Describe who or what is in the frame, the one moment that is happening, where the subject sits in the frame, and how the flash shadow falls on the backdrop. Do not invent text, logos or extra products. Avoid anything that reads as medication intake, nudity, beds or bodies in close-up: image generators often refuse those.

Then return the complete prompt, ready to paste: your SCENE paragraph followed by these blocks, unchanged and in this order. Return only the prompt.

${blocks}

Description: ${description}`;

// Bestaande foto's bewerken. Getest met Seedream 5.5, foto als referentie.
export const EDIT = {
  model: 'Seedream 5.5 · 2k · aspect auto',
  preserve: 'Edit this photograph. Keep the woman exactly as she is: same face, facial features, skin texture, expression, hair, pose, hands, clothing and framing. Do not retouch, smooth, slim, reshape or beautify her. Only change {WHAT}.',
  close: 'No text, no logos, no added objects.',
  variants: [
    { id: 'studio', label: 'Studio', what: 'the background and the lighting', text: 'BACKGROUND: replace the background with a seamless paper backdrop in Muted Powder #E6CDDF (or Salt Water #9FBED0), with real paper texture and tonal fall-off. LIGHT: direct on-camera flash in the spirit of Juergen Teller and Brianna Capozzi, a crisp hard-edged shadow on the backdrop offset to the upper left, slight specular highlights. Subtle film grain.' },
    { id: 'interior', label: 'Interieur', what: 'the light and colour', text: 'LIGHT: mix a direct flash as key light with the existing daylight, throwing a hard shadow on the sofa and wall behind her. COLOUR: shift the whites towards Dawn Light cream #F2DEBF in the highlights.' },
    { id: 'product', label: 'Product erin', what: 'one object', text: "OBJECT: replace the drinking glass with a small amber brown glass jar with a brushed silver screw cap and a vertical cream lowercase 'alba+' logo, as in the uploaded packshot. Exactly one jar. Subtle flash on the glass." },
    { id: 'motion', label: 'Beweging', what: 'the light and the background', text: 'LIGHT: flash-and-drag — the woman frozen sharp by the flash, the background keeping a soft motion blur from a slow shutter. Slightly warmer, Dawn Light cream #F2DEBF in the highlights.' },
  ],
};
