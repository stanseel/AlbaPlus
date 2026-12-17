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

// Cases: prompts die al getest zijn, met het resultaat en wat we ervan leerden.
// status: 'ok' = bruikbaar · 'blocked' = Higgsfield weigert, herschrijven.
// zone: eigen tekstzone die de standaardzin van de LAYOUT vervangt (feed).
// images: resultaten uit Higgsfield (26 nov 2026).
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
    id: 'C03', title: 'Klaarwakker in het dekbed', kind: 'Carrousel · uitleg', status: 'blocked', set: 'bedroom', product: 'none',
    brief: 'Een vrouw van rond de 50 zit ’s nachts rechtop in bed, helemaal ingepakt in een wit dekbed, klaarwakker.',
    learned: ['Twee keer geweigerd door het inhoudsfilter: bed en nacht samen liggen gevoelig.', 'Probeer het moment zonder bed: aan de keukentafel om drie uur ’s nachts, of met een kop thee bij het raam.'],
    images: [],
    text: 'SCENE: a woman around 50 sitting upright in bed at night, completely wrapped in a thick white down duvet like a cocoon, only her face visible from the eyebrows to the chin, eyes wide open and slightly amused, wide awake. Crumpled white cotton pillows around her. Direct flash in a dark bedroom: the white duvet glows. Humorous, tender, relatable. Her face sits in the lower half of the frame.',
  },
  {
    id: 'C06', title: 'Glas water en capsule', kind: 'Carrousel · afsluiter', status: 'blocked', set: 'dawn', product: 'none',
    brief: 'Close-up van twee handen: de ene houdt een kristallen glas water, de andere een capsule, alsof ze die zo gaat innemen.',
    learned: ['Twee keer geweigerd: “capsule innemen” lijkt het filter op medicatie te doen denken.', 'Toon liever de pot of de blister op tafel naast het glas, zonder het innemen zelf.'],
    images: [],
    text: 'SCENE: close-up of two hands of a woman around 50 entering the frame from the bottom: one hand holds a heavy cut-crystal tumbler of still water, the other hand holds a single smooth off-white plant-based capsule between thumb and index finger, raised slightly, as if about to take it. Natural hands with short unpolished nails and a thin gold ring. Direct flash: sparkling highlights and caustics in the crystal glass, a crisp shadow of hands and glass on the backdrop. The hands and glass sit in the lower half of the frame.',
  },
];

// Generator: zinnen die bij een eenvoudige beschrijving komen.
export const PEOPLE = {
  woman: { label: 'Vrouw (35–60)', text: 'The person is a real woman aged between 35 and 60, natural hair (greying is welcome), minimal make-up, real unretouched skin, quiet premium clothing in cream, off-white or warm sand.' },
  hands: { label: 'Alleen handen', text: 'Only the hands and forearms of a woman aged between 35 and 60 are in frame: natural veins, short unpolished nails, a thin gold ring, a cream knit sleeve.' },
  none:  { label: 'Geen persoon', text: 'No people in the frame; a calm still life with natural objects.' },
};
export const MOMENT = 'One clear action, caught in the moment, natural and candid, never posed. The direct flash throws a crisp, hard-edged shadow onto the backdrop.';
export const PRODUCT_IN_SCENE = { jar: 'The alba+ jar is clearly visible and part of the action.', blister: 'The alba+ blister is clearly visible and part of the action.' };
export const ZONES = {
  top:    { label: 'Boven',  feed: LAYOUTS.feed.zone, story: LAYOUTS.story.zone },
  bottom: { label: 'Onder',  feed: 'Keep the lower ~30% of the frame as calm, empty backdrop for a headline that will be added later in design software; the subject sits in the upper part.', story: 'Keep the lower ~35% of the frame as calm, empty backdrop for text added later, and the upper ~15% free of important details; the subject sits in the upper middle.' },
  left:   { label: 'Links',  feed: 'Keep the left ~50% of the frame as calm, empty backdrop for a headline and text that will be added later in design software; the subject sits on the right.', story: 'Keep the left ~50% of the frame calm and empty for text added later, and the top and bottom ~15% free of important details; the subject sits on the right.' },
  right:  { label: 'Rechts', feed: 'Keep the right ~50% of the frame as calm, empty backdrop for a headline and text that will be added later in design software; the subject sits on the left.', story: 'Keep the right ~50% of the frame calm and empty for text added later, and the top and bottom ~15% free of important details; the subject sits on the left.' },
  none:   { label: 'Geen tekst', feed: 'The image is used without text: fill the frame, but keep the composition calm.', story: 'The image is used without added text: keep the top and bottom ~15% free of important details for the interface.' },
};

// Opdracht voor ChatGPT of Claude: maakt van de beschrijving een Engelse SCENE en geeft de volledige prompt terug.
export const META = (description, blocks) => `You write image prompts for Alba+, a supplement brand for women aged 35–60 going through (peri)menopause. Brand photography: campaign style with direct on-camera flash and hard shadows (Juergen Teller, Brianna Capozzi), real unretouched women aged 35 to 60, one clear action caught in the moment, warm humour, never clinical, never stock.

Task: turn the description below into one SCENE paragraph in English of 60 to 110 words. Describe who is in the frame, the one action that is happening, where the subject sits in the frame, and how the flash shadow falls on the backdrop. Do not invent text, logos or extra products. Avoid anything that reads as medication intake, nudity, beds or bodies in close-up: image filters block those.

Then return the complete prompt, ready to paste: your SCENE paragraph followed by these blocks, unchanged and in this order. Return only the prompt.

${blocks}

Description: ${description}`;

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
