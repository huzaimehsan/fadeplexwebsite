/** Every cut and texture in the 3D guide, with the words shown beside it. */

export type Person = "men" | "women";
export type Texture = "straight" | "wavy" | "curly" | "coily";
export type Cut = { id: string; name: string; text: string; ask: string; textures: Texture[] };

/** Where the head points at first, in degrees from the front. */
export const START = 38;

const all: Texture[] = ["straight", "wavy", "curly", "coily"];

export const cuts: Record<Person, Cut[]> = {
  men: [
    { id: "low-taper", name: "Low taper", text: "Only the edges come down to skin, just above the ear and at the neck. The rest keeps its length.", ask: "Ask how high the taper should sit.", textures: all },
    { id: "mid-fade", name: "Mid skin fade", text: "The blend starts around the temple and drops to bare skin. More contrast than a taper, with plenty left on top.", ask: "Say how much length to leave on top.", textures: all },
    { id: "burst-fade", name: "Burst fade", text: "The fade curves around the ear like a sunburst and leaves the length at the back alone.", ask: "Say how long you want the back.", textures: all },
    { id: "buzz", name: "Buzz cut", text: "One short length all over, with a clean hairline. The least upkeep of any cut here.", ask: "Give a guard number if you know it.", textures: all },
    { id: "crop", name: "Textured crop", text: "Short sides and a choppy top pushed forward into a short fringe.", ask: "Say where the fringe should stop.", textures: ["straight", "wavy", "curly"] },
    { id: "taper-afro", name: "Afro taper", text: "A rounded shape on top, tapered at the temples and neck so the outline stays sharp.", ask: "Ask for the shape to be picked out before it is trimmed.", textures: ["curly", "coily"] },
    { id: "swept", name: "Long and swept back", text: "Length all over, taken off the face and left to fall behind the ears.", ask: "Ask for the ends to be cleaned up without losing length.", textures: ["straight", "wavy", "curly"] },
    { id: "cornrows", name: "Cornrows", text: "Rows braided close to the scalp from the hairline to the neck.", ask: "Agree the number of rows and the parting first.", textures: [] },
  ],
  women: [
    { id: "pixie", name: "Pixie", text: "Short at the back and sides, with a longer top that sweeps across the forehead.", ask: "Say how much ear you want to show.", textures: all },
    { id: "tapered", name: "Tapered cut", text: "Full on top and close at the sides and neck. It keeps your texture as the main feature.", ask: "Ask how close the neckline should go.", textures: all },
    { id: "bob", name: "Bob", text: "One clean line at the jaw, with a side part.", ask: "Say whether the line should sit above or below the chin.", textures: all },
    { id: "lob", name: "Shoulder cut", text: "A longer bob that skims the shoulders. Long enough to tie back.", ask: "Ask to see the length dry before the last trim.", textures: all },
    { id: "layers", name: "Long layers", text: "Length stays, and shorter layers around the face take weight out.", ask: "Point to where the shortest layer should start.", textures: all },
    { id: "curtain", name: "Curtain bangs", text: "A center part with a fringe that opens to both sides and blends into the length.", ask: "Say whether the fringe should reach your cheekbone or your jaw.", textures: ["straight", "wavy", "curly"] },
    { id: "fringe", name: "Blunt fringe", text: "A straight fringe at the brow with one length behind it.", ask: "Ask for it to be cut dry, a little at a time.", textures: ["straight", "wavy"] },
    { id: "undercut", name: "Side undercut", text: "One side is clipped close and the rest falls over to the other side.", ask: "Agree how high the clipped section goes.", textures: ["straight", "wavy", "curly"] },
    { id: "afro", name: "Rounded afro", text: "An even, round shape that follows the head and shows off natural texture.", ask: "Ask for the shape to be cut on dry, picked-out hair.", textures: ["curly", "coily"] },
    { id: "box-braids", name: "Box braids", text: "Hair parted into small squares, each one braided to the ends.", ask: "Settle the size, the length and whether hair is added.", textures: [] },
    { id: "cornrows", name: "Cornrows", text: "Rows braided close to the scalp, with the ends left long.", ask: "Agree the number of rows and the direction first.", textures: [] },
    { id: "buzz", name: "Buzz cut", text: "One short length all over, with a soft, natural hairline.", ask: "Start with a longer guard, since you can always go shorter.", textures: all },
  ],
};

export const textureNames: Record<Texture, string> = { straight: "Straight", wavy: "Wavy", curly: "Curly", coily: "Coily" };
