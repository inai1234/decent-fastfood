// Pav Bhaji
import masalapav from "../assets/masala-pav-butter.png";
import cheesemasalapavtukda from "../assets/cheese-masala-pav-tukda-butter.png";
import pavbhaji from "../assets/pav-bhaji-butter.png";
import khadapavbhajioil from "../assets/khada-pav-bhaji-oil.png";
import punjabipavbhaji from "../assets/punjabi-pav-bhaji-butter.png";
import cheesepavbhaji from "../assets/cheese-pav-bhaji-butter.png";
import cheesepaneer from "../assets/cheese-paneer-pav-bhaji-butter.png";
import greenghotala from "../assets/green-ghotala-pav-bhaji-butter.png";
import decentspecial from "../assets/decent-special-pav-bhaji-butter.png";

// French Fries
import peri from "../assets/peri-peri.png";
import salted from "../assets/salted.png";
import meggimasala from "../assets/meggi-masala.png";
import mayo from "../assets/mayonnaise.png";
import cheese from "../assets/cheese.png";

// Grilled Sandwich
import veg from "../assets/veggrilled.png";
import bombaycheese from "../assets/bombaycheesegrilled.png";
import italian from "../assets/italiangrilled.png";
import mexican from "../assets/grilledmexican.png";
import paneer from "../assets/grilledpaneer.png";
import decent from "../assets/decentgrilled.png";

// Veg Sandwich
import bread1 from "../assets/bread1.png";
import bread2 from "../assets/bread2.png";
import bread3 from "../assets/bread3.png";
import bread4 from "../assets/bread4.png";
import bread5 from "../assets/bread5.png";

// Pulao
import pulao1 from "../assets/pulao1.png";
import pulao2 from "../assets/pulao2.png";
import pulao3 from "../assets/pulao3.png";

// Garlic Bread
import garlic1 from "../assets/garlic1.png";
import garlic2 from "../assets/garlic2.png";

// Footlong
import footlong1 from "../assets/footlong1.png";
import footlong2 from "../assets/footlong2.png";

// Toast Sandwich
import toast from "../assets/toast.png";

// Burger
import burger from "../assets/burger.png";

// Dal Bati
import dalbati from "../assets/dalbati.png";

export const menuCategories = [
  {
    id: 'pavbhaji',
    name: 'Pav Bhaji',
    icon: '🍛',
    description: 'Iconic Mumbai street food, made fresh every day',
    items: [
      { name: 'Masala Pav (Butter)', price: 192, image: masalapav },
      { name: 'Cheese Masala Pav Tukda (Butter)', price: 240, image: cheesemasalapavtukda },
      { name: 'Pav Bhaji (Butter)', price: 272, image: pavbhaji },
      { name: 'Khada Pav Bhaji (Oil)', price: 288, image: khadapavbhajioil },
      { name: 'Punjabi Pav Bhaji (Butter)', price: 352, image: punjabipavbhaji },
      { name: 'Cheese Pav Bhaji (Butter)', price: 384, image: cheesepavbhaji },
      { name: 'Cheese Paneer Pav Bhaji (Butter)', price: 400, image: cheesepaneer },
      { name: 'Green Ghotala Pav Bhaji (Butter)', price: 464, image: greenghotala },
      { name: 'Decent Special Pav Bhaji (Butter)', price: 512, image: decentspecial, special: true },
    ]
  },
  {
    id: 'frenchfry',
    name: 'French Fries',
    icon: '🍟',
    description: 'Crispy golden fries with bold flavours',
    items: [
      { name: 'Peri Peri', price: 144, image: peri },
      { name: 'Salted', price: 112, image: salted },
      { name: 'Maggi Masala', price: 144, image: meggimasala },
      { name: 'Mayonnaise', price: 192, image: mayo },
      { name: 'Cheese', price: 224, image: cheese },
    ]
  },
  {
    id: 'grilled',
    name: 'Grilled Sandwich',
    icon: '🥪',
    description: 'Hot, crisp, loaded with flavour',
    items: [
      { name: 'Veg Grilled', price: 208, image: veg },
      { name: 'Bombay Cheese Grilled', price: 272, image: bombaycheese },
      { name: 'Italian Cheese Grilled', price: 304, image: italian },
      { name: 'Mexican Cheese Grilled', price: 320, image: mexican },
      { name: 'Paneer Cheese Grilled', price: 352, image: paneer },
      { name: 'Decent Special Cheese Grilled', price: 432, image: decent, special: true },
    ]
  },
  {
    id: 'vegsandwich',
    name: 'Veg Sandwich',
    icon: '🥙',
    description: 'Simple, fresh & satisfying',
    items: [
      { name: 'Bread Butter', price: 64, image: bread1 },
      { name: 'Bread Butter Jam', price: 96, image: bread2 },
      { name: 'Bread Butter Aloo Slice', price: 96, image: bread3 },
      { name: 'Veg Sandwich', price: 112, image: bread4 },
      { name: 'Bread Butter Aloo Cheese', price: 128, image: bread5 },
    ]
  },
  {
    id: 'pulao',
    name: 'Pulao',
    icon: '🍚',
    description: 'Aromatic tawa-fresh rice delights',
    items: [
      { name: 'Tawa Pulao (Butter)', price: 256, image: pulao1 },
      { name: 'Veg Pulao (Butter)', price: 272, image: pulao2 },
      { name: 'Cheese Pulao (Butter)', price: 352, image: pulao3 },
    ]
  },
  {
    id: 'garlicbread',
    name: 'Garlic Bread',
    icon: '🧄',
    description: '4 pieces of garlicky goodness',
    items: [
      { name: 'Schezwan Garlic Bread', price: 256, image: garlic1 },
      { name: '4 Style Garlic Bread', price: 304, image: garlic2, special: true },
    ]
  },
  {
    id: 'footlong',
    name: 'Footlong',
    icon: '🌯',
    description: 'Big, bold, and totally satisfying',
    items: [
      { name: 'Veg Cheese Footlong', price: 336, image: footlong1 },
      { name: 'Mushroom Cheese Footlong', price: 400, image: footlong2 },
    ]
  },
  {
    id: 'toast',
    name: 'Toast Sandwich',
    icon: '🍞',
    description: 'Crispy toasted goodness',
    items: [
      { name: 'Veg Toast', price: 128, image: toast },
    ]
  },
  {
    id: 'burger',
    name: 'Burger',
    icon: '🍔',
    description: 'Juicy, stacked, and delicious',
    items: [
      { name: 'Veg Burger', price: 112, image: burger },
    ]
  },
  {
    id: 'dalbati',
    name: 'Dal Bati',
    icon: '🫕',
    description: 'Traditional Rajasthani comfort food',
    items: [
      { name: 'Fry Ghee Dal Bati (2 Bati + 500ml Dal)', price: 288, image: dalbati, special: true },
    ]
  },
]
