// Alba+ — AI-prompts voor social beelden (Higgsfield).
// Eén bron voor de pagina social-prompts.html: de merkblokken, de scènes en de bouwer lezen allemaal hieruit.
// Pas je een blok aan, doe het hier. Bron: "ALBA+ Prompt-bibliotheek — merkblokken" (Stijn, nov 2026).

export const MODEL = {
  name: 'GPT Image 2.6',
  quality: 'high',
  resolution: '2k',
  cost: '±2 credits per beeld',
};

export const STYLE = {
  label: 'Campagne (flash)',
  text: 'STYLE: Realistic textures and rendering. Styled and photographed in the spirit of Brianna Capozzi and Juergen Teller. Dynamic campaign aesthetic. Flash is intentional, illuminating the model perfectly and creating ambience: direct on-camera flash, crisp hard-edged shadow cast onto the backdrop, slight specular highlights on skin and glass, gently falling-off edges. Poses are dynamic and caught in the moment. 50mm L lens; Canon R6 Mark II. Real unretouched skin with pores, fine lines, natural texture; no plastic smoothing. Subtle film-like grain.',
};

const WARDROBE = 'Wardrobe and accessories quiet and premium: cream, off-white, warm sand, no logos.';
const paper = (colour) => `SET: seamless studio paper backdrop in ${colour}, with real paper texture and gentle tonal variation from the flash fall-off — not a flat digital fill. ${WARDROBE}`;

export const SETS = {
  powder: { label: 'Muted Powder studio', swatch: '#E6CDDF', text: paper('Muted Powder, a soft dusty powder pink-lilac (#E6CDDF)') },
  water:  { label: 'Salt Water studio',   swatch: '#9FBED0', text: paper('Salt Water, a soft dusty blue (#9FBED0)') },
  dawn:   { label: 'Dawn Light studio',   swatch: '#F2DEBF', text: paper('Dawn Light, a warm sand / soft apricot (#F2DEBF)') },
  bedroom:{ label: 'Slaapkamer, wit',     swatch: '#ECEDEE', text: `SET: a minimal bedroom corner at night: plain grey-white wall, only white cotton bedding and pillows, nothing else in view. The flash makes the white fabrics glow while the room falls off into soft grey-blue darkness. ${WARDROBE}` },
  interior:{ label: 'Donker interieur',   swatch: '#2F3033', text: 'SET: a low, dark mid-century interior in the evening: warm walnut wood panelling, a velvet armchair, deep navy-anthracite shadows (close to #2F3033). The flash lights the person; the room falls off into deep shadow. Wardrobe quiet and premium: cream, ivory, warm sand, no logos.' },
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
  general: 'stock-photo look, cut-out or pasted-in feeling, glossy CGI, distorted, extra or invented text, garbled letters, altered or misspelled logo, any added text or watermark',
  campaign: 'soft beauty lighting, plastic retouched skin, young models in their twenties, distorted hands or extra fingers, extra products floating in the frame',
};
export const avoidLine = (product) => 'AVOID: ' + [AVOID.general, AVOID.campaign, PRODUCTS[product]?.avoid].filter(Boolean).join(', ') + '.';

// Scènes. status: 'test' = werkt, nog niet definitief · 'blocked' = Higgsfield weigert, herschrijven.
// zone: eigen tekstzone die de standaardzin van de LAYOUT vervangt (alleen feed).
export const SCENES = [
  {
    id: 'S01', title: 'Hand presenteert de pot', kind: 'Product in beeld', status: 'test', set: 'powder', product: 'jar',
    text: "SCENE: close-up of a woman's forearm and open hand entering the frame from the lower right, presenting the alba+ jar on her flat palm like an offering. She is around 50; hand with natural veins, short unpolished nails, a thin gold ring. Sleeve of a cream knit sweater pushed up. The arm is slightly raised mid-gesture, a hint of motion. The flash throws a hard, sharp shadow of hand and jar onto the backdrop behind, slightly offset to the upper left.",
  },
  {
    id: 'S02', title: 'Vrouw half in beeld steekt de pot naar de lens', kind: 'Product in beeld', status: 'test', set: 'powder', product: 'jar',
    text: 'SCENE: medium campaign shot of a confident woman around 50, natural grey-streaked hair loosely tied, minimal make-up, wearing an oversized cream shirt. She is cropped by the frame — the right side of her face and shoulder enter from the right edge, eyes partly visible — and she extends her arm toward the camera, holding the alba+ jar close to the lens so it is the sharpest point and slightly larger in frame. Caught mid-movement, a small laugh, hair moving. Hard flash shadow of her silhouette on the backdrop.',
  },
  {
    id: 'C01', title: 'Cover: lach, hoofd draait, haar in beweging', kind: 'Carrousel · cover', status: 'test', set: 'powder', product: 'none',
    zone: 'Keep the lower ~25% of the frame as calm, empty backdrop for a headline that will be added later in design software.',
    text: 'SCENE: cover portrait of a woman around 50 with shoulder-length dark brown hair streaked with grey, caught mid-laugh as she turns her head sharply to the side, eyes closed, hair flying with motion. Camel fine-knit crewneck sweater. Framed from the chest up, head in the upper-middle of the frame, slightly cropped by the right edge. The flash throws a soft-edged dark shadow of her profile and hair onto the backdrop behind her.',
  },
  {
    id: 'C03', title: "Slaap: in het dekbed, klaarwakker 's nachts", kind: 'Carrousel · uitleg', status: 'blocked', set: 'bedroom', product: 'none',
    text: 'SCENE: a woman around 50 sitting upright in bed at night, completely wrapped in a thick white down duvet like a cocoon, only her face visible from the eyebrows to the chin, eyes wide open and slightly amused, wide awake. Crumpled white cotton pillows around her. Direct flash in a dark bedroom: the white duvet glows. Humorous, tender, relatable. Her face sits in the lower half of the frame.',
  },
  {
    id: 'C04', title: 'Brain fog: zoekt in haar zakken, leesbril op het hoofd', kind: 'Carrousel · uitleg', status: 'test', set: 'water', product: 'none',
    zone: 'Keep the left ~50% of the frame as calm, empty backdrop for a headline and text that will be added later in design software.',
    text: 'SCENE: a woman around 50 standing against the backdrop, mid-movement, patting the pockets of her oversized cream linen shirt with a puzzled half-smile, searching for something — while her reading glasses are pushed up on top of her head the whole time. Gentle humour about forgetfulness. She is framed from the waist up on the right half of the frame, slightly cropped by the right edge. Hard flash shadow on the backdrop to her left.',
  },
  {
    id: 'C05', title: 'Energie: opvlieger in fauxfur jas, waaier', kind: 'Carrousel · lijst', status: 'test', set: 'interior', product: 'none',
    zone: 'Keep the left two thirds of the frame dark and calm for a headline and a numbered list that will be added later in design software.',
    text: 'SCENE: a woman around 50 at home in the evening, sitting on the edge of a low velvet armchair, an oversized cream faux-fur coat slipping off one shoulder over a simple ivory silk slip dress, fanning her face with a folded paper fan, eyes closed, a small wry smile — a hot flash moment, elegant and humorous. Direct flash lights her. She sits in the right third of the frame.',
  },
  {
    id: 'C06', title: 'Afsluiter: twee handen, glas water en capsule', kind: 'Carrousel · afsluiter', status: 'blocked', set: 'dawn', product: 'none',
    text: 'SCENE: close-up of two hands of a woman around 50 entering the frame from the bottom: one hand holds a heavy cut-crystal tumbler of still water, the other hand holds a single smooth off-white plant-based capsule between thumb and index finger, raised slightly, as if about to take it. Natural hands with short unpolished nails and a thin gold ring. Direct flash: sparkling highlights and caustics in the crystal glass, a crisp shadow of hands and glass on the backdrop. The hands and glass sit in the lower half of the frame.',
  },
];

// Bestaande foto's bewerken (shoot Heikki). Model Seedream 5.5, 2k, aspect auto, foto als referentie.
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
