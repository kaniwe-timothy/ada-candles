/* =====================================================================
   ADA CANDLES – WEBSITE CONTENT
   Change the text, prices, offers and pictures here. The design file
   (index.html) never needs to change.

   Pictures: put them in the images folder, then write their path, e.g.
   img: "images/offers/my-poster.jpg"   or   img: "images/products/w1.jpg"
   ===================================================================== */

window.SITE = {

  shop: {
    name: "ADA Candles",
    whatsapp: "256700140006",          // digits only, with 256
    phone: "+256 762 553061",          // calls only, not on WhatsApp
    email: "adacandles800@gmail.com",
    address: "ESERI Complex, Room B18, Ntinda, Kampala"
  },

  /* ---- OFFERS AND NEWS (the posters at the top of the page) ----
     Add, remove or reorder freely. Newest first.
     button: true shows an "Ask on WhatsApp" button under the poster. */
  offers: [
    { img: "images/offers/christmas-offer.svg", title: "Christmas offer: 15% off", text: "All fragrance oils and starter kits, 1 to 31 December.", button: true },
    { img: "images/offers/merry-christmas.svg", title: "Merry Christmas", text: "Thank you for making candles with us this year." },
    { img: "images/offers/candle-class.svg", title: "Candle-making class", text: "Saturdays at 10 am in Room B18. All materials included.", button: true },
    { img: "images/offers/eid-mubarak.svg", title: "Eid Mubarak", text: "Wishing you and your family peace, joy and light." }
  ],

  /* ---- PRODUCTS ----
     cat must be one of: wax, wick, frag, ess, dye, add, tool, kit
     img is optional: leave it out to show the coloured drawing. */
  products: [
    { id:"w1", cat:"wax",  name:"Soy wax flakes, container blend", unit:"1 kg bag",   price:28000,  desc:"Natural soy wax for poured candles. Creamy finish, good scent throw. Melt point about 50°C.", tag:"Best seller" },
    { id:"w2", cat:"wax",  name:"Soy wax flakes, container blend", unit:"5 kg bag",   price:125000, desc:"The same container soy wax in a bulk bag for regular makers." },
    { id:"w3", cat:"wax",  name:"Paraffin wax slab, fully refined", unit:"1 kg slab", price:15000,  desc:"Fully refined paraffin for bright colour and strong scent throw. Melt point 58 to 60°C." },
    { id:"w4", cat:"wax",  name:"Pure beeswax pellets",            unit:"500 g bag",  price:32000,  desc:"Yellow beeswax pellets for pillars, tapers or blending with soy." },
    { id:"w5", cat:"wax",  name:"Coconut-soy wax blend",           unit:"1 kg bag",   price:36000,  desc:"Smooth, slow-burning blend with excellent fragrance throw.", tag:"New" },
    { id:"w6", cat:"wax",  name:"Pillar blend wax",                unit:"1 kg bag",   price:22000,  desc:"Harder blend that releases cleanly from moulds for free-standing candles." },
    { id:"w7", cat:"wax",  name:"Clear gel wax",                   unit:"500 g tub",  price:26000,  desc:"Transparent gel for decorative candles with embeds." },
    { id:"k1", cat:"wick", name:"Pre-tabbed cotton wicks, 15 cm",  unit:"Pack of 100", price:18000, desc:"Waxed cotton wicks with metal tabs for candles 6 to 8 cm wide.", tag:"Best seller" },
    { id:"k2", cat:"wick", name:"Pre-tabbed cotton wicks, 20 cm",  unit:"Pack of 100", price:22000, desc:"Longer pre-tabbed wicks for tall pours, 7 to 9 cm wide." },
    { id:"k3", cat:"wick", name:"Wooden crackling wicks, 13 mm",   unit:"Pack of 50",  price:30000, desc:"Wooden wicks with clips, for a soft crackle as they burn." },
    { id:"k4", cat:"wick", name:"Braided cotton wick spool",       unit:"30 m spool",  price:25000, desc:"Square-braid wick for pillars and tapers. Cut to length." },
    { id:"k5", cat:"wick", name:"Wick stickers",                   unit:"Sheet of 100",price:8000,  desc:"Heat-resistant glue dots that hold wick tabs in place." },
    { id:"f1", cat:"frag", name:"Vanilla bean fragrance oil",      unit:"100 ml", price:24000, desc:"Warm vanilla. Candle-safe, use at 6 to 10% of wax weight.", tag:"Best seller" },
    { id:"f2", cat:"frag", name:"Lavender fragrance oil",          unit:"100 ml", price:24000, desc:"Clean lavender. Candle-safe, use at 6 to 10%." },
    { id:"f3", cat:"frag", name:"Sandalwood and amber fragrance oil", unit:"100 ml", price:27000, desc:"Woody, resinous blend. Candle-safe, use at 6 to 10%." },
    { id:"f4", cat:"ess",  name:"Lemongrass essential oil",        unit:"50 ml",  price:20000, desc:"Pure lemongrass oil. Fresh and citrusy." },
    { id:"f5", cat:"ess",  name:"Eucalyptus essential oil",        unit:"50 ml",  price:19000, desc:"Pure eucalyptus oil. Sharp and clean." },
    { id:"d1", cat:"dye",  name:"Candle dye chips, 12 colours",    unit:"Box of 12", price:20000, desc:"Concentrated dye chips. One chip colours about 1 kg of wax." },
    { id:"d2", cat:"dye",  name:"Liquid candle dye, red",          unit:"30 ml",  price:9000,  desc:"Few drops per kilo. Mixes evenly in soy and paraffin." },
    { id:"d3", cat:"dye",  name:"Liquid candle dye, blue",         unit:"30 ml",  price:9000,  desc:"Few drops per kilo. Mixes evenly in soy and paraffin." },
    { id:"a1", cat:"add",  name:"Stearic acid",                    unit:"500 g bag", price:14000, desc:"Hardens paraffin and makes colours more opaque. Add 5 to 10%." },
    { id:"a2", cat:"add",  name:"Vybar 103",                       unit:"250 g bag", price:18000, desc:"Improves scent retention and reduces mottling in pillars." },
    { id:"a3", cat:"add",  name:"UV inhibitor",                    unit:"50 g",   price:15000, desc:"Helps stop coloured candles fading in light." },
    { id:"t1", cat:"tool", name:"Wax melting pitcher, 1.5 litre",  unit:"Each",   price:45000, desc:"Aluminium pouring pitcher for double-boiler melting." },
    { id:"t2", cat:"tool", name:"Digital thermometer",             unit:"Each",   price:30000, desc:"Probe thermometer for checking melt and pour temperatures." },
    { id:"t3", cat:"tool", name:"Wick centring bars",              unit:"Pack of 10", price:10000, desc:"Metal bars that keep wicks straight while wax sets." },
    { id:"t4", cat:"tool", name:"Heat gun",                        unit:"Each",   price:85000, desc:"Smooths tops and removes sink holes after cooling." },
    { id:"s1", cat:"kit",  name:"Beginner soy candle kit",         unit:"Kit",    price:120000, desc:"2 kg soy wax, 20 wicks, two fragrance oils, dye chips, thermometer and pitcher. Bring your own containers.", tag:"Gift idea" }
  ],

  delivery: [
    { name:"Pickup at our shop", note:"ESERI Complex, Room B18, Ntinda", fee:0 },
    { name:"Central Kampala",    note:"Delivered by boda the same or next day", fee:5000 },
    { name:"Greater Kampala",    note:"Kira, Najjera, Kyanja, Makindye, Nansana and nearby", fee:10000 },
    { name:"Upcountry",          note:"Sent by bus parcel, usually 1 to 3 days", fee:20000 }
  ],

  faq: [
    ["How do I order?", "Tap any product. WhatsApp opens with the product, pack size and price already written. Press send and we confirm stock, delivery and payment with you."],
    ["Where are you?", "ESERI Complex, Ntinda, Kampala, Room No B18. You can pick up your order there."],
    ["Do I need an account?", "No. There is no sign-up and no cart. Just message us on WhatsApp, call or email."],
    ["Can I order several products at once?", "Yes. Send one product, then add the rest in the same WhatsApp chat, or list everything you need in one message."],
    ["How do I pay?", "MTN Mobile Money, Airtel Money, or cash on delivery in and around Kampala. We send payment details when we confirm your order."],
    ["Do you sell jars and tins?", "No. We sell what goes into a candle: wax, wicks, fragrance, dye, additives and tools. Bring your own containers or moulds."],
    ["How much wax do I need?", "Roughly 0.86 g of soy wax for every ml your container holds, plus about 5% for spills. Tell us your container size and how many candles and we will work it out with you."]
  ]
};
