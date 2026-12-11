export const ZOMATO_URL =
  "https://www.zomato.com/yamuna-nagar/hungry-villa-yamuna-nagar-locality/order";

export const PHONE_PRIMARY = "+918813000506";
export const PHONE_PRIMARY_LABEL = "88130-00506";
export const PHONE_SECONDARY = "+919053620004";
export const PHONE_SECONDARY_LABEL = "90536-20004";

export const IMG = {
  heroPizza:
    "https://images.pexels.com/photos/2741457/pexels-photo-2741457.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1100",
  pizza1:
    "https://images.pexels.com/photos/31596394/pexels-photo-31596394.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1000",
  pizza2:
    "https://images.pexels.com/photos/40135596/pexels-photo-40135596.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1000",
  pizza3:
    "https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1000",
  burger:
    "https://images.pexels.com/photos/29173097/pexels-photo-29173097.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  burger2:
    "https://images.pexels.com/photos/28893499/pexels-photo-28893499.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  combo:
    "https://images.pexels.com/photos/14773005/pexels-photo-14773005.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  noodles:
    "https://images.pexels.com/photos/34170981/pexels-photo-34170981.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  pasta:
    "https://images.pexels.com/photos/39853057/pexels-photo-39853057.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  momos:
    "https://images.pexels.com/photos/41076413/pexels-photo-41076413.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  shake:
    "https://images.pexels.com/photos/32469289/pexels-photo-32469289.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  shakes:
    "https://images.pexels.com/photos/6463660/pexels-photo-6463660.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  sandwich:
    "https://images.pexels.com/photos/29747752/pexels-photo-29747752.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  dosa: "https://images.pexels.com/photos/12392915/pexels-photo-12392915.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  fries:
    "https://images.pexels.com/photos/5779487/pexels-photo-5779487.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  wrap: "https://images.pexels.com/photos/33430554/pexels-photo-33430554.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  chinese:
    "https://images.pexels.com/photos/31783383/pexels-photo-31783383.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
  dessert:
    "https://images.pexels.com/photos/14573733/pexels-photo-14573733.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940",
};

export type CatId =
  | "pizza"
  | "burgers"
  | "pasta"
  | "noodles"
  | "snacks"
  | "momos"
  | "wraps"
  | "chinese"
  | "south"
  | "drinks";

export interface Category {
  id: CatId;
  label: string;
  emoji: string;
  image: string;
  blurb: string;
}

export interface Item {
  id: string;
  name: string;
  price: number;
  desc?: string;
  cat: CatId;
  sub: string;
  spicy?: boolean;
}

export const categories: Category[] = [
  { id: "pizza", label: "Pizzas", emoji: "🍕", image: IMG.pizza2, blurb: "Hand-topped, loaded with cheese – from 7\" personal to 11\" large." },
  { id: "burgers", label: "Burgers & Sandwiches", emoji: "🍔", image: IMG.burger, blurb: "Crispy tikkis, melty cheese slices and grilled-to-order sandwiches." },
  { id: "pasta", label: "Pasta", emoji: "🍝", image: IMG.pasta, blurb: "Red, white, mix, makhani, achari – creamy and full of flavour." },
  { id: "noodles", label: "Noodles", emoji: "🍜", image: IMG.noodles, blurb: "Wok-tossed noodles with vegetables, garlic and sauces." },
  { id: "snacks", label: "Snacks & Sides", emoji: "🍟", image: IMG.fries, blurb: "Fries, garlic bread, tacos, rolls and party-ready bites." },
  { id: "momos", label: "Momos", emoji: "🥟", image: IMG.momos, blurb: "Steamed, fried or KFC-style – 8 pieces with spicy chutney." },
  { id: "wraps", label: "Wraps", emoji: "🌯", image: IMG.wrap, blurb: "Rolled up fresh with crunchy veggies and house sauces." },
  { id: "chinese", label: "Starters & Mains", emoji: "🥡", image: IMG.chinese, blurb: "Indo-Chinese favourites – dry, gravy and saucy." },
  { id: "south", label: "South Indian & Pav Bhaji", emoji: "🥞", image: IMG.dosa, blurb: "Crispy dosas and buttery pav bhaji." },
  { id: "drinks", label: "Shakes, Drinks & Dessert", emoji: "🥤", image: IMG.shake, blurb: "Thick shakes, mojitos, cold coffee and a lava cake finish." },
];

type Row = [name: string, price: number, desc?: string, spicy?: boolean];

const groups: { cat: CatId; sub: string; rows: Row[] }[] = [
  // PIZZA
  {
    cat: "pizza",
    sub: "Single Topping · 7\"",
    rows: [
      ["Soya Pizza", 119, "Filled with soya bean. 7 inches."],
      ["Onion Pizza", 139, "7 inches."],
      ["Capsicum Pizza", 149, "7 inches."],
      ["Corn Pizza", 149, "7 inches."],
      ["Tomato Pizza", 149, "7 inches."],
    ],
  },
  {
    cat: "pizza",
    sub: "Double Topping · 7\"",
    rows: [
      ["Onion Capsicum Pizza", 169, "7 inches."],
      ["Onion Corn Pizza", 169, "7 inches."],
      ["Onion Jalapeno Pizza", 169, "7 inches.", true],
      ["Corn N Capsicum Pizza", 169, "7 inches."],
      ["Soya N Corn Pizza", 169, "7 inches."],
      ["Paneer N Onion Pizza", 189, "7 inches."],
      ["Paneer N Capsicum Pizza", 189, "7 inches."],
      ["Jalapeno N Pineapple Pizza", 189, "7 inches.", true],
    ],
  },
  {
    cat: "pizza",
    sub: "Hungry Pizza",
    rows: [
      ["Achari Pizza", 219, "Capsicum, corn and paneer."],
      ["Spicy Achari Pizza", 219, "Jalapeno, red pepper and corn.", true],
      ["Kadhai Champ Pizza", 219, "Jalapeno, capsicum and paneer.", true],
      ["Tandoori Champ Pizza", 219, "Jalapeno, mushroom and onion.", true],
    ],
  },
  {
    cat: "pizza",
    sub: "Veg 1 Pizza",
    rows: [
      ["Fresh Pizza", 219, "Onion, capsicum and tomato."],
      ["Farm Fresh Pizza", 219, "Onion, capsicum, tomato and mushroom."],
      ["Delight Pizza", 219, "Capsicum, jalapeno and mushroom."],
      ["Paneer Makhani Pizza", 219, "Onion, paneer and mushroom."],
      ["Paneer Makhani Pizza (Special)", 289, "Onion, paneer and mushroom."],
    ],
  },
  {
    cat: "pizza",
    sub: "Veg 2 Pizza",
    rows: [
      ["Spicy Paneer Pizza", 269, "Capsicum, red paprika and paneer.", true],
      ["Veg Deluxe Pizza", 269, "Onion, capsicum, mushroom, corn and paneer."],
      ["Veg Mexicana Pizza", 269, "Onion, capsicum, tomato and jalapeno.", true],
      ["Gourmet Pizza", 269, "Jalapeno, black olives, corn and extra cheese."],
      ["Chilli Pizza", 269, "Jalapeno, red pepper, corn and spicy sauce.", true],
    ],
  },
  {
    cat: "pizza",
    sub: "Veg 3 Pizza",
    rows: [
      ["Mixed Veg Pizza", 279, "Onion, capsicum, tomato, mushroom, corn, paneer, black olives, jalapeno and extra cheese."],
    ],
  },
  {
    cat: "pizza",
    sub: "Simply Veg Pizza",
    rows: [
      ["Cheesy Mushroom Pizza · Regular 7\"", 199],
      ["Cheesy Mushroom Pizza · Medium 9\"", 359],
      ["Cheesy Mushroom Pizza · Large 11\"", 499],
      ["Cheese Corn Pizza · Regular 7\"", 199],
      ["Cheese Corn Pizza · Medium 9\"", 359],
      ["Cheese Corn Pizza · Large 11\"", 499],
    ],
  },
  // BURGERS
  {
    cat: "burgers",
    sub: "Burgers",
    rows: [
      ["Aloo Tikki Burger", 79, "Cabbage, onion, veg tikki."],
      ["Veggie Burger", 99, "Cabbage, onion, capsicum, corn, veg tikki."],
      ["Cheesy Burger", 119, "Cabbage, onion, capsicum, corn, cheese slice and veg tikki."],
      ["Cheesy Spicy Burger", 119, "Cabbage, onion, jalapeno, cheese slice and veg tikki.", true],
      ["Paneer Spicy Burger", 119, undefined, true],
      ["Hungry Maharaja Burger", 199, "Cabbage, onion, capsicum, corn, paneer, jalapeno, cheese slice and 2 veg tikki."],
      ["Paneer Tikka Burger", 209, "Cabbage, onion, capsicum and paneer tikki."],
    ],
  },
  {
    cat: "burgers",
    sub: "Sandwiches",
    rows: [
      ["Grilled Sandwich", 139, "Onion, capsicum, corn, cabbage."],
      ["Cheesy Grilled Sandwich", 159, "Onion, capsicum, corn, cabbage and mozzarella cheese."],
      ["Paneer Grilled Sandwich", 179, "Onion, capsicum, corn, cabbage and paneer."],
      ["Cheese Toast", 189, "Paneer and crispy sandwich."],
    ],
  },
  // PASTA
  {
    cat: "pasta",
    sub: "Pasta",
    rows: [
      ["Tandoori Pasta", 149],
      ["Red Sauce Pasta", 189],
      ["White Sauce Pasta", 199],
      ["Mix Sauce Pasta", 219],
      ["Makhani Pasta", 229],
      ["Achari Pasta", 229],
    ],
  },
  // NOODLES
  {
    cat: "noodles",
    sub: "Noodles",
    rows: [
      ["Veg Noodles", 179],
      ["Cheese Noodles", 239],
      ["Hakka Noodles", 259, "Noodles with vegetables."],
      ["Singapore Noodles", 259, "Vegetables with yellow noodles."],
      ["Garlic Noodles", 279, "Noodles with extra garlic sauce."],
    ],
  },
  // SNACKS
  {
    cat: "snacks",
    sub: "Fries & Bites",
    rows: [
      ["Zingy Parcel", 79, "Filled with corn, onion and cheese."],
      ["Paneer Parcel", 89, "Filled with paneer, corn and cheese."],
      ["French Fries", 119],
      ["Plain Garlic Bread", 119],
      ["Calzone Pockets", 149],
      ["Peri Peri Fries", 159, undefined, true],
      ["Stuffed Garlic Bread", 169],
      ["Masala Fries", 179, undefined, true],
    ],
  },
  {
    cat: "snacks",
    sub: "Tacos, Rolls & Party Bites",
    rows: [
      ["Spring Rolls · 2 Pieces", 149, "Veg roll."],
      ["Taco Mexican", 179, "Filled with onion, jalapeno, cheese and tikki.", true],
      ["Shinghai Rolls", 179, "Filled with paneer, corn and cheese."],
      ["Paneer Taco", 199, "Filled with onion, jalapeno, paneer and tikki.", true],
      ["Cheese Fingers", 229, "Paneer finger."],
      ["Mushroom Duplex", 299, "Mushroom filled with palak paneer."],
    ],
  },
  // MOMOS
  {
    cat: "momos",
    sub: "Momos · 8 Pieces",
    rows: [
      ["Steamed Momos", 139, "8 pieces."],
      ["Fried Momos", 139, "8 pieces."],
      ["KFC Momos", 169, "8 pieces."],
      ["Paneer Momos", 189, "8 pieces."],
      ["KFC Paneer Momos", 199, "8 pieces."],
    ],
  },
  // WRAPS
  {
    cat: "wraps",
    sub: "Wraps",
    rows: [
      ["Veg Wrap", 139],
      ["Cheese Saucy Wrap", 159],
      ["Paneer Spicy Wrap", 189, undefined, true],
    ],
  },
  // CHINESE
  {
    cat: "chinese",
    sub: "Salad",
    rows: [["Saucy Salad", 219, "Onion, capsicum, corn, paneer, tomato, black olives and jalapeno."]],
  },
  {
    cat: "chinese",
    sub: "Starters",
    rows: [
      ["Honey Chilli Potatoes", 259, "Coated fries, honey and chilli sauce.", true],
      ["Veg Manchurian Dry", 279],
      ["Mushroom Chilli Dry", 319, undefined, true],
      ["Cheese Chilli Dry", 319, undefined, true],
    ],
  },
  {
    cat: "chinese",
    sub: "Main Course",
    rows: [
      ["Veg Manchurian Gravy", 279],
      ["Mushroom Chilli Gravy", 319, undefined, true],
      ["Cheese Chilli Gravy", 319, undefined, true],
      ["Mushroom Lemon", 339],
      ["Paneer Lemon", 339],
    ],
  },
  // SOUTH
  {
    cat: "south",
    sub: "South Indian & More",
    rows: [
      ["Masala Dosa", 179, "Stuffed with aloo and masala onion."],
      ["Onion Dosa", 199, "Stuffed with onion masala."],
      ["Pav Bhaji", 239, "3 pc pav and delicious bhaji."],
      ["Paneer Dosa", 249, "Stuffed with paneer masala."],
    ],
  },
  // DRINKS
  {
    cat: "drinks",
    sub: "Shakes",
    rows: [
      ["Vanilla Shake", 70],
      ["Butterscotch Shake", 80],
      ["Chocolate Shake", 119],
      ["Strawberry Shake", 119],
      ["Oreo Shake", 129],
    ],
  },
  {
    cat: "drinks",
    sub: "Beverages",
    rows: [
      ["Fruit Beer", 59],
      ["Fresh Lime Soda", 89],
      ["Virgin Mojito", 99, "Non-alcoholic."],
      ["Cold Coffee", 119],
    ],
  },
  {
    cat: "drinks",
    sub: "Dessert",
    rows: [["Lava Dry Cake", 99]],
  },
];

export const items: Item[] = groups.flatMap((g, gi) =>
  g.rows.map(([name, price, desc, spicy], ri) => ({
    id: `${g.cat}-${gi}-${ri}`,
    name,
    price,
    desc,
    spicy,
    cat: g.cat,
    sub: g.sub,
  }))
);

export interface Favourite {
  name: string;
  price: number;
  desc: string;
  image: string;
  tag: string;
}

export const favourites: Favourite[] = [
  { name: "Spicy Paneer Pizza", price: 269, desc: "Capsicum, red paprika and paneer on a cheesy base.", image: IMG.pizza3, tag: "Most loved" },
  { name: "Aloo Tikki Burger", price: 79, desc: "Crispy tikki, cabbage and onion – the ₹79 classic.", image: IMG.burger2, tag: "Pocket friendly" },
  { name: "Hakka Noodles", price: 259, desc: "Wok-tossed noodles with crunchy vegetables.", image: IMG.noodles, tag: "Menu highlight" },
  { name: "Farm Fresh Pizza", price: 219, desc: "Onion, capsicum, tomato and mushroom.", image: IMG.pizza1, tag: "Menu highlight" },
  { name: "Hungry Maharaja Burger", price: 199, desc: "Double tikki, paneer, jalapeno and cheese slice.", image: IMG.combo, tag: "King size" },
  { name: "Oreo Shake", price: 129, desc: "Thick, creamy and loaded with Oreo.", image: IMG.shakes, tag: "Chill out" },
];

export interface Offer {
  title: string;
  kicker: string;
  desc: string;
  orderItem: string;
  price?: string;
  image: string;
  theme: "red" | "sun" | "dark" | "green";
}

export const offers: Offer[] = [
  {
    kicker: "Buy 1 Get 1",
    title: "BOGO on Hungry Villa favourites",
    desc: "Our famous BOGO deals on pizza, burgers, pasta, noodles & wraps. Ask for today's BOGO or check live deals on Zomato.",
    orderItem: "BOGO Deal",
    image: IMG.heroPizza,
    theme: "red",
  },
  {
    kicker: "Starting at",
    title: "Pizzas from just ₹119",
    desc: "Single-topping 7\" pizzas that taste like a treat without the hit on your pocket.",
    orderItem: "Soya Pizza",
    price: "₹119",
    image: IMG.pizza2,
    theme: "sun",
  },
  {
    kicker: "Under ₹100",
    title: "Burgers from ₹79",
    desc: "Aloo Tikki ₹79 · Veggie ₹99. Add a Vanilla Shake for ₹70 and you're sorted.",
    orderItem: "Aloo Tikki Burger",
    price: "₹79",
    image: IMG.burger2,
    theme: "dark",
  },
  {
    kicker: "Zomato exclusive",
    title: "Extra app offers at checkout",
    desc: "Zomato shows live coupons & free-delivery deals on our menu – they apply automatically.",
    orderItem: "Hungry Villa menu",
    image: IMG.combo,
    theme: "green",
  },
];

export const reviews = [
  {
    text: "I ate almost 80% of the menu – burger, noodles, momos, pizza and more. So much to choose from!",
    who: "Google reviewer",
    tag: "Tried the whole menu",
  },
  {
    text: "The food is good. You can get burger, pizza, cold drink etc. here. There is a sink to wash hands as well.",
    who: "Wanderboat guest",
    tag: "Clean & easy",
  },
  {
    text: "Good food and the atmosphere is good. A comfortable spot for friends and family on the old bus stand road.",
    who: "Google reviewer",
    tag: "Great vibe",
  },
];
