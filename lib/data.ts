/* ------------------------------------------------------------------
   Business settings — edit these before launch.
------------------------------------------------------------------- */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bakeswithbenefits.lk";
export const INSTAGRAM = "https://www.instagram.com/bakeswithbenefits.lk/";
export const INSTAGRAM_DM = "https://ig.me/m/bakeswithbenefits.lk";
/** WhatsApp number in international format without + (e.g. "94771234567"). Leave empty to hide the WhatsApp button. */
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "";
export const CURRENCY = "LKR";

/** Sample prices until the client confirms their price list. */
export const CUPCAKE_PRICE = 650;
export const BOX_SIZES = [
  { n: 4, price: 2400, cols: 2 },
  { n: 6, price: 3500, cols: 3 },
  { n: 12, price: 6600, cols: 4 },
] as const;

export type Flavour = {
  id: string;
  name: string;
  fill: string;
  img: string;
  alt: string;
  d: string;
  isNew?: boolean;
};

export const FLAVOURS: Flavour[] = [
  { id: "nutella", name: "Nutella", fill: "Nutella centre", img: "/img/f-nutella.webp", alt: "Cupcake cut open with Nutella spilling from the centre", d: "A soft vanilla cupcake with a rich Nutella filling, topped with smooth dark chocolate ganache." },
  { id: "double-chocolate", name: "Double Chocolate", fill: "Chocolate centre", img: "/img/f-double-chocolate.webp", alt: "Chocolate-frosted cupcake broken open to show a molten chocolate centre", d: "A rich chocolate cupcake filled with double chocolate goodness and topped with creamy white chocolate ganache." },
  { id: "biscoff", name: "Biscoff", fill: "Biscoff centre", img: "/img/f-biscoff.webp", alt: "Vanilla cupcake with whipped frosting and Biscoff crumbs", d: "A soft vanilla cupcake filled with rich Biscoff spread and topped with a Biscoff and whipped cream frosting.", isNew: true },
  { id: "oreo", name: "Oreo", fill: "Oreo centre", img: "/img/f-oreo.webp", alt: "Chocolate cupcake with cream frosting and Oreo crumbs", d: "A rich chocolate cupcake with a delicious Oreo filling, finished with a creamy Oreo frosting.", isNew: true },
  { id: "red-velvet", name: "Red Velvet", fill: "Raspberry curd centre", img: "/img/f-red-velvet.webp", alt: "Red velvet cupcake with cream cheese frosting and red velvet crumbs", d: "A classic red velvet cupcake filled with tangy raspberry curd and topped with smooth cream cheese and whipped cream frosting." },
  { id: "blueberry", name: "Blueberry", fill: "Blueberry centre", img: "/img/f-blueberry.webp", alt: "Cupcake split open with blueberry filling, topped with blueberries", d: "A soft vanilla cupcake filled with sweet blueberry filling and topped with creamy white chocolate ganache." },
  { id: "passion-fruit", name: "Passion Fruit", fill: "Passion fruit curd centre", img: "/img/f-passion-fruit.webp", alt: "Cupcake with whipped cream and a pool of yellow passion fruit curd", d: "A soft vanilla cupcake with a tangy passion fruit curd filling, topped with light and fluffy whipped cream." },
  { id: "tiramisu", name: "Tiramisu", fill: "Coffee cream centre", img: "/img/f-tiramisu.webp", alt: "Coffee cupcake with mascarpone frosting dusted with cocoa", d: "A coffee cupcake filled with smooth coffee cream and topped with Italian mascarpone and whipped cream." },
];

export type Extra = { id: string; name: string; img?: string; alt?: string; d: string; price: number };

export const EXTRAS: Extra[] = [
  { id: "messed-cup", name: "The Messed Cup", img: "/img/messed-cup.webp", alt: "Tiramisu cupcake served in a branded Messed paper cup", d: "Your cupcake in our Messed cup, dressed with extra topping. Bring a spoon, or don't.", price: 950 },
  { id: "milkshake", name: "Chocolate Milkshake", img: "/img/milkshake.webp", alt: "Chocolate milkshake in a domed cup with the Bakes with Benefits flower", d: "Thick, cold and very chocolatey. The best thing to sip between bites.", price: 1150 },
];

export const BROWNIE: Extra = { id: "brownie", name: "Fudge Brownie", d: "Dense, fudgy and made for sharing (or not).", price: 550 };

export const FEED = [
  { img: "/img/g-rv-chaos.webp", alt: "Red Velvet Chaos poster" },
  { img: "/img/g-goshhh.webp", alt: "Blueberry cupcake cut open, captioned Goshhh" },
  { img: "/img/g-choc-friends.webp", alt: "Chocolate cupcake on branded paper, captioned Are we friends" },
  { img: "/img/g-topbadu.webp", alt: "Tiramisu cupcake, captioned Top badu" },
  { img: "/img/g-blueberry-affair.webp", alt: "Blueberry Affair cupcake" },
  { img: "/img/g-flexing.webp", alt: "Blueberry cupcake being sliced" },
  { img: "/img/g-rv-fantasy.webp", alt: "Red Velvet Fantasy poster" },
  { img: "/img/g-cherry-hand.webp", alt: "Cherry cupcake on a plate" },
];

export type Product = { id: string; name: string; img?: string; price: number };

export function productById(id: string): Product | undefined {
  const f = FLAVOURS.find((x) => x.id === id);
  if (f) return { id: f.id, name: f.name, img: f.img, price: CUPCAKE_PRICE };
  const x = [...EXTRAS, BROWNIE].find((e) => e.id === id);
  if (x) return { id: x.id, name: x.name, img: x.img, price: x.price };
  return undefined;
}

export const fmt = (n: number) => `${CURRENCY} ${n.toLocaleString("en-US")}`;
