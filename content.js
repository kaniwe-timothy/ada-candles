/* =====================================================================
   ADA CANDLES – WEBSITE CONTENT
   Change the text, prices, offers and pictures here. The design file
   (index.html) never needs to change.

   Pictures: put them in the images folder, then write their path, e.g.
   img: "images/offers/my-poster.jpg"   or   img: "images/products/w1.jpg"
   ===================================================================== */

/* Sample photos: free stock photos from Pexels (pexels.com), free for business use.
   Replace each one with your own photo when ready, e.g. img: "images/products/w1.jpg" */
const photo = id => "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=800";

window.SITE = {

  /* ---- BIG PICTURES ---- */
  photos: {
    hero: photo(7234520),
    heroSmall: photo(3654618),
    categories: { wax: photo(8272391), wick: photo(5760780), frag: photo(35909808), ess: photo(5682715), dye: photo(34416864), add: photo(8272376), tool: photo(6755804), kit: photo(17005684) }
  },


  shop: {
    name: "ADA Candles",
    whatsapp: "256700140006",          // digits only, with 256
    phone: "+256 762 553061",          // calls only, not on WhatsApp
    email: "adacandles800@gmail.com",
    address: "ESERI Complex, Room B18, Ntinda, Kampala"
  },

  /* ---- OFFERS AND NEWS (the posters at the top of the page) ----
     Newest first. Add, remove or reorder freely.
     img:    the photo (or your own finished poster, e.g. "images/offers/easter.jpg")
     poster: optional words written on top of the photo. Leave it out if your
             picture already has its own text.
     button: true shows an "Ask on WhatsApp" button under the poster.
     ask:    optional WhatsApp message the button sends (otherwise a general one). */
  offers: [
    { img: photo(6333008), title: "Christmas offer: 15% off", text: "All fragrance oils and starter kits, 1 to 31 December.", button: true,
      poster: { top: "Christmas offer", big: "15% OFF", line: "All fragrance oils and starter kits", small: "1 to 31 December · Order on WhatsApp", color: "#f4b740" } },
    { img: photo(10637819), title: "Merry Christmas", text: "Thank you for making candles with us this year.",
      poster: { top: "From all of us at ADA Candles", big: "Merry Christmas", line: "and a bright New Year", small: "Thank you for making candles with us", color: "#ffd36b" } },
    { img: photo(34241287), title: "Candle-making classes", text: "Candle making, scents and anything about candles, any day, any time. Ask on WhatsApp for the price, and we will give you a day and time to come.", button: true,
      ask: "Hello ADA Candles, I would like to take a class (candle making, scents or other candle topics). Please tell me the price and a day and time I can come.",
      poster: { top: "Classes", big: "Learn to make candles", line: "Any day · Any time", small: "Ask on WhatsApp for the price, day and time", color: "#ff7ab8" } },
    { img: photo(2233399), title: "Eid Mubarak", text: "Wishing you and your family peace, joy and light.",
      poster: { top: "ADA Candles wishes you", big: "Eid Mubarak", line: "Peace, joy and light", small: "to you and your family", color: "#f4b740" } }
  ],

  /* ---- PRODUCTS ----
     cat must be one of: wax, wick, frag, ess, dye, add, tool, kit
     img is optional: leave it out to show the coloured drawing. */
  products: [
    { id:"w1", cat:"wax",  name:"Soy wax flakes, container blend", unit:"1 kg bag",   price:28000,  desc:"Natural soy wax for poured candles. Creamy finish, good scent throw. Melt point about 50°C.", tag:"Best seller", img: photo(8272391) },
    { id:"w2", cat:"wax",  name:"Soy wax flakes, container blend", unit:"5 kg bag",   price:125000, desc:"The same container soy wax in a bulk bag for regular makers.", img: photo(5760814) },
    { id:"w3", cat:"wax",  name:"Paraffin wax slab, fully refined", unit:"1 kg slab", price:15000,  desc:"Fully refined paraffin for bright colour and strong scent throw. Melt point 58 to 60°C.", img: photo(754062) },
    { id:"w4", cat:"wax",  name:"Pure beeswax pellets",            unit:"500 g bag",  price:32000,  desc:"Yellow beeswax pellets for pillars, tapers or blending with soy.", img: photo(11721808) },
    { id:"w5", cat:"wax",  name:"Coconut-soy wax blend",           unit:"1 kg bag",   price:36000,  desc:"Smooth, slow-burning blend with excellent fragrance throw.", tag:"New", img: photo(5933781) },
    { id:"w6", cat:"wax",  name:"Pillar blend wax",                unit:"1 kg bag",   price:22000,  desc:"Harder blend that releases cleanly from moulds for free-standing candles.", img: photo(10012665) },
    { id:"w7", cat:"wax",  name:"Clear gel wax",                   unit:"500 g tub",  price:26000,  desc:"Transparent gel for decorative candles with embeds.", img: photo(5933686) },
    { id:"k1", cat:"wick", name:"Pre-tabbed cotton wicks, 15 cm",  unit:"Pack of 100", price:18000, desc:"Waxed cotton wicks with metal tabs for candles 6 to 8 cm wide.", tag:"Best seller", img: photo(5760780) },
    { id:"k2", cat:"wick", name:"Pre-tabbed cotton wicks, 20 cm",  unit:"Pack of 100", price:22000, desc:"Longer pre-tabbed wicks for tall pours, 7 to 9 cm wide.", img: photo(7234631) },
    { id:"k3", cat:"wick", name:"Wooden crackling wicks, 13 mm",   unit:"Pack of 50",  price:30000, desc:"Wooden wicks with clips, for a soft crackle as they burn.", img: photo(6755741) },
    { id:"k4", cat:"wick", name:"Braided cotton wick spool",       unit:"30 m spool",  price:25000, desc:"Square-braid wick for pillars and tapers. Cut to length.", img: photo(7234485) },
    { id:"k5", cat:"wick", name:"Wick stickers",                   unit:"Sheet of 100",price:8000,  desc:"Heat-resistant glue dots that hold wick tabs in place.", img: photo(7234520) },
    { id:"f1", cat:"frag", name:"Vanilla bean fragrance oil",      unit:"100 ml", price:24000, desc:"Warm vanilla. Candle-safe, use at 6 to 10% of wax weight.", tag:"Best seller", img: photo(35909808) },
    { id:"f2", cat:"frag", name:"Lavender fragrance oil",          unit:"100 ml", price:24000, desc:"Clean lavender. Candle-safe, use at 6 to 10%.", img: photo(9898737) },
    { id:"f3", cat:"frag", name:"Sandalwood and amber fragrance oil", unit:"100 ml", price:27000, desc:"Woody, resinous blend. Candle-safe, use at 6 to 10%.", img: photo(40557468) },
    { id:"f4", cat:"ess",  name:"Lemongrass essential oil",        unit:"50 ml",  price:20000, desc:"Pure lemongrass oil. Fresh and citrusy.", img: photo(5682715) },
    { id:"f5", cat:"ess",  name:"Eucalyptus essential oil",        unit:"50 ml",  price:19000, desc:"Pure eucalyptus oil. Sharp and clean.", img: photo(4084631) },
    { id:"d1", cat:"dye",  name:"Candle dye chips, 12 colours",    unit:"Box of 12", price:20000, desc:"Concentrated dye chips. One chip colours about 1 kg of wax.", img: photo(34416864) },
    { id:"d2", cat:"dye",  name:"Liquid candle dye, red",          unit:"30 ml",  price:9000,  desc:"Few drops per kilo. Mixes evenly in soy and paraffin.", img: photo(5933693) },
    { id:"d3", cat:"dye",  name:"Liquid candle dye, blue",         unit:"30 ml",  price:9000,  desc:"Few drops per kilo. Mixes evenly in soy and paraffin.", img: photo(7234523) },
    { id:"a1", cat:"add",  name:"Stearic acid",                    unit:"500 g bag", price:14000, desc:"Hardens paraffin and makes colours more opaque. Add 5 to 10%.", img: photo(8272376) },
    { id:"a2", cat:"add",  name:"Vybar 103",                       unit:"250 g bag", price:18000, desc:"Improves scent retention and reduces mottling in pillars.", img: photo(6755744) },
    { id:"a3", cat:"add",  name:"UV inhibitor",                    unit:"50 g",   price:15000, desc:"Helps stop coloured candles fading in light.", img: photo(374681) },
    { id:"t1", cat:"tool", name:"Wax melting pitcher, 1.5 litre",  unit:"Each",   price:45000, desc:"Aluminium pouring pitcher for double-boiler melting.", img: photo(6755804) },
    { id:"t2", cat:"tool", name:"Digital thermometer",             unit:"Each",   price:30000, desc:"Probe thermometer for checking melt and pour temperatures.", img: photo(8271829) },
    { id:"t3", cat:"tool", name:"Wick centring bars",              unit:"Pack of 10", price:10000, desc:"Metal bars that keep wicks straight while wax sets.", img: photo(6755809) },
    { id:"t4", cat:"tool", name:"Heat gun",                        unit:"Each",   price:85000, desc:"Smooths tops and removes sink holes after cooling.", img: photo(7004669) },
    { id:"s1", cat:"kit",  name:"Beginner soy candle kit",         unit:"Kit",    price:120000, desc:"2 kg soy wax, 20 wicks, two fragrance oils, dye chips, thermometer and pitcher. Bring your own containers.", tag:"Gift idea", img: photo(6831672) }
  ],

  /* fee: a number (5000), or words ("UGX 5,000 – 20,000"), or 0 for free */
  delivery: [
    { name:"Pickup at our shop", note:"ESERI Complex, Room B18, Ntinda", fee:0 },
    { name:"Central Kampala",    note:"Delivered by boda the same or next day", fee:"UGX 5,000 – 20,000" },
    { name:"Greater Kampala",    note:"Kira, Najjera, Kyanja, Makindye, Nansana and nearby", fee:"UGX 10,000 – 35,000" },
    { name:"Upcountry",          note:"Sent by bus parcel, usually 1 to 3 days", fee:"UGX 20,000 – 100,000" },
    { name:"Worldwide",          note:"We also deliver worldwide. Ask us for a quote on WhatsApp.", fee:"Ask us" }
  ],
  deliveryNote: "Delivery prices are not fixed. They change according to the distance of the client.",

  faq: [
    ["How do I order?", "Tap any product. WhatsApp opens with the product, pack size and price already written. Press send and we confirm stock, delivery and payment with you."],
    ["Where are you?", "ESERI Complex, Ntinda, Kampala, Room No B18. You can pick up your order there."],
    ["Do I need an account?", "No. There is no sign-up and no cart. Just message us on WhatsApp, call or email."],
    ["Can I order several products at once?", "Yes. Send one product, then add the rest in the same WhatsApp chat, or list everything you need in one message."],
    ["Do you deliver outside Uganda?", "Yes, we deliver worldwide. Send us your address on WhatsApp and we will give you the delivery price."],
    ["Do you run classes?", "Yes. Our classes are not free: there is a fee. We teach candle making, scents and anything about candles, on any day and at any time. Ask us on WhatsApp first: we will tell you the fee and give you a day and time to come for your class."],
    ["How do I pay?", "MTN Mobile Money, Airtel Money, or cash on delivery in and around Kampala. We send payment details when we confirm your order."],
    ["Do you sell jars and tins?", "No. We sell what goes into a candle: wax, wicks, fragrance, dye, additives and tools. Bring your own containers or moulds."],
    ["How much wax do I need?", "Roughly 0.86 g of soy wax for every ml your container holds, plus about 5% for spills. Tell us your container size and how many candles and we will work it out with you."]
  ]
};
