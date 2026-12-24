/*
 * FUMO menu data — the single source for the web menu (index.html) and the print menu (print.html).
 *
 * Item fields:
 *   price: number, or null to show "—"
 *   from:  number — shows "from ₪X" instead of a fixed price (burgers are priced by size)
 *   img:   file name in images/ (without .jpg), or null to show the FUMO placeholder tile
 *   tempName: true — placeholder name, waiting for the restaurant's real name
 * Category fields:
 *   note:   one line shown under the category title
 *   extras: size / add-on price lines (plus: true shows "+₪X")
 * `info` fields left as null are hidden; fill them in and they appear in the footer.
 * After editing, run ./render.sh to rebuild the PDFs.
 */
window.FUMO = {
  currency: "₪",

  info: {
    phone: null,
    whatsapp: null,   // e.g. "972501234567" (digits only) — adds an "Order on WhatsApp" button
    address: { ar: null, he: null, en: null },
    hours: { ar: null, he: null, en: null },
    instagram: null,  // e.g. "fumo.sakhnin"
  },

  ui: {
    ar: { menu: "قائمة الطعام", lang: "عربي", soon: "—", close: "إغلاق", order: "اطلب عبر واتساب", from: "ابتداءً من" },
    he: { menu: "תפריט", lang: "עברית", soon: "—", close: "סגירה", order: "להזמנה בוואטסאפ", from: "החל מ־" },
    en: { menu: "Menu", lang: "EN", soon: "—", close: "Close", order: "Order on WhatsApp", from: "from" },
  },

  categories: [
    {
      id: "burgers",
      name: { ar: "برجر", he: "בורגרים", en: "Burgers" },
      note: { ar: "كل البرغر يُقدَّم مع بطاطا مقلية", he: "כל הבורגרים מוגשים עם צ׳יפס", en: "All burgers are served with fries" },
      extrasTitle: { ar: "أحجام البرغر", he: "גדלי בורגר", en: "Burger sizes" },
      extras: [
        { price: 30, name: { ar: "برغر جونيور (للأطفال) 120 غرام", he: "בורגר ג׳וניור (ילדים) 120 ג׳", en: "Junior Burger (kids) 120g" } },
        { price: 45, name: { ar: "برغر 180 غرام", he: "בורגר 180 ג׳", en: "Burger 180g" } },
        { price: 52, name: { ar: "برغر 220 غرام", he: "בורגר 220 ג׳", en: "Burger 220g" } },
        { price: 72, name: { ar: "برغر 360 غرام", he: "בורגר 360 ג׳", en: "Burger 360g" } },
        { price: 85, name: { ar: "برغر 440 غرام", he: "בורגר 440 ג׳", en: "Burger 440g" } },
        { price: 5, plus: true, name: { ar: "إضافة: سماش", he: "תוספת: סמאש", en: "Add-on: Smash" } },
      ],
      items: [
        { id: "classic-burger",  img: "classic-burger",  from: 45, name: { ar: "برجر كلاسيك", he: "בורגר קלאסי", en: "Classic Burger" } },
        { id: "jalapeno-burger", img: "jalapeno-burger", from: 45, name: { ar: "برجر هلابينو", he: "בורגר חלפיניו", en: "Jalapeño Burger" } },
        { id: "smash-burger",    img: "smash-burger",    from: 50, name: { ar: "برجر سماش", he: "סמאש בורגר", en: "Smash Burger" } },
        { id: "mushroom-burger", img: "mushroom-burger", from: 45, tempName: true, name: { ar: "برجر مشروم", he: "בורגר פטריות", en: "Mushroom Burger" } },
      ],
    },
    {
      id: "crispy",
      name: { ar: "كرسبي", he: "קריספי", en: "Crispy" },
      items: [
        { id: "crispy",            img: "crispy",            price: 44, name: { ar: "وجبة دجاج كريسبي", he: "מנת קריספי", en: "Crispy Chicken Meal" } },
        { id: "crispy-sandwich",   img: "crispy-sandwich",   price: 44, name: { ar: "ساندويش فومو كريسبي", he: "לחמניה פומו קריספי", en: "FUMO Crispy Sandwich" } },
        { id: "crispy-roll",       img: "crispy-roll",       price: 44, name: { ar: "رول فومو كريسبي", he: "רול פומו קריספי", en: "FUMO Crispy Roll" } },
        { id: "takis-roll",        img: "green-crispy-roll", price: 46, name: { ar: "رول فومو تاكيس", he: "רול פומו טאקיס", en: "FUMO Takis Roll" } },
      ],
    },
    {
      id: "pasta",
      name: { ar: "باستا ونودلز", he: "פסטה ונודלס", en: "Pasta & Noodles" },
      note: {
        ar: "صوص حسب الاختيار: بندورة، روزيه، بيستو، شمينت وفطر",
        he: "רוטב לבחירה: עגבנייה, רוזה, פסטו, שמנת פטריות",
        en: "Choice of sauce: tomato, rosé, pesto, mushroom cream",
      },
      extras: [
        { price: 8, plus: true, name: { ar: "إضافة هكرما لرافيولي الجبنة", he: "תוספת הקרמה לרביולי גבינה", en: "Add gratin to cheese ravioli" } },
      ],
      items: [
        { id: "penne",          img: "penne",         price: 49, name: { ar: "باستا بيني", he: "פסטה פנה", en: "Penne Pasta" } },
        { id: "fettuccine",     img: "fettuccine",    price: 49, name: { ar: "باستا فتوتشيني", he: "פטוצ׳יני", en: "Fettuccine" } },
        { id: "ravioli",        img: "ravioli",       price: 49, name: { ar: "رافيولي بالجبنة أو البطاطا الحلوة", he: "רביולי גבינה / בטטה", en: "Cheese / Sweet Potato Ravioli" } },
        { id: "gnocchi",        img: "pesto-gnocchi", price: 49, name: { ar: "نيوكي بالكستناء", he: "ניוקי ערמונים", en: "Chestnut Gnocchi" } },
        { id: "chicken-noodles", img: "noodles",      price: 54, name: { ar: "نودلز فومو بالدجاج", he: "מוקפץ נודלס עוף פומו", en: "FUMO Chicken Stir-Fry Noodles" } },
        { id: "veggie-noodles",  img: null,           price: 49, name: { ar: "نودلز بالخضار", he: "מוקפץ נודלס ירקות", en: "Vegetable Stir-Fry Noodles" } },
      ],
    },
    {
      id: "salads",
      name: { ar: "سلطات", he: "סלטים", en: "Salads" },
      items: [
        { id: "caesar-salad",   img: "chicken-salad",  price: 53, name: { ar: "سلطة سيزر", he: "סלט קיסר", en: "Caesar Salad" } },
        { id: "halloumi-salad", img: "halloumi-salad", price: 52, name: { ar: "سلطة حلّومي مميّزة", he: "סלט חלומי משובח", en: "Premium Halloumi Salad" } },
        { id: "tabbouleh",      img: "tabbouleh",      price: 44, name: { ar: "سلطة هوا تبولة", he: "סלט הואא תבולה", en: "Hawa Tabbouleh Salad" } },
        { id: "karawan-salad",  img: null,             price: 44, name: { ar: "سلطة كروان", he: "סלט קרואן", en: "Karawan Salad" } },
        { id: "fries-salad",    img: "fries-salad",    price: null, name: { ar: "سلطة شيبس", he: "סלט צ׳יפס", en: "Fries Salad" } },
      ],
    },
    {
      id: "sides",
      name: { ar: "مقبلات", he: "מנות בצד", en: "Sides" },
      items: [
        { id: "fries",        img: "fries",        price: 8,  name: { ar: "بطاطا مقلية مقرمشة", he: "קריספי צ׳יפס", en: "Crispy Fries" } },
        { id: "wedges",       img: "wedges",       price: 12, name: { ar: "بوتيتو", he: "פוטטו", en: "Potato Wedges" } },
        { id: "sweet-potato", img: "sweet-potato", price: 12, name: { ar: "بطاطا حلوة حمراء", he: "בטטה אדומה מתוקה", en: "Sweet Potato Fries" } },
        { id: "onion-rings",  img: "onion-rings",  price: 12, name: { ar: "حلقات بصل", he: "טבעות בצל", en: "Onion Rings" } },
        { id: "potato-balls", img: "potato-balls", price: 25, name: { ar: "كرات بطاطا مهروسة", he: "כדורי פירה", en: "Mashed Potato Balls" } },
        { id: "fried-mix",    img: null,           price: 29, name: { ar: "تشكيلة مقالي", he: "ערבוב מטוגנים", en: "Fried Mix" } },
        { id: "fried-cheese", img: "fried-cheese", price: null, name: { ar: "جبنة مقلية", he: "גבינה מטוגנת", en: "Fried Cheese" } },
      ],
    },
  ],
};
