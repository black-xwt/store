/* ============ Store data (simulates the database; admin will manage later) ============
   Every text field is bilingual: *_ar / *_en. If *_en is empty the Arabic shows. */
window.DATA = {

settings: {
  storeName_ar:"فوكس ستور", storeName_en:"Foxe Store",
  logoEmoji:"🦊",
  colors:{primary:"#FF6B00", secondary:"#FFD600", accent:"#1C1B18"}, // used via CSS vars on load
  currency_ar:"د.ل", currency_en:"LYD",
  freeShipThreshold:150,
  minOrder:30,
  whatsapp:"218910000000",          // <-- put your real number here (international, no +)
  phone:"+218 91 000 0000",
  email:"info@foxestore.ly",
  address_ar:"طرابلس، ليبيا", address_en:"Tripoli, Libya",
  hours_ar:"السبت - الخميس: 9 صباحاً - 6 مساءً | الجمعة: مغلق",
  hours_en:"Sat - Thu: 9 AM - 6 PM | Fri: Closed",
  social:[{n:"facebook",u:"https://facebook.com/foxestore"},{n:"instagram",u:"https://instagram.com/foxestore"},{n:"twitter",u:"https://x.com/foxestore"},{n:"tiktok",u:"https://tiktok.com/@foxestore"}],
  announcement:{active:true, text_ar:"🚚 توصيل مجاني للطلبات فوق 150 د.ل — لكل مدن ليبيا!", text_en:"🚚 Free delivery on orders over 150 LYD — all Libyan cities!", link:"#/{LANG}/categories"},
  copyright_ar:"© 2026 فوكس ستور — جميع الحقوق محفوظة. صُنع بحب في ليبيا 🇱🇾",
  copyright_en:"© 2026 Foxe Store — All rights reserved. Made with love in Libya 🇱🇾",
  showWhatsAppFloat:true,
  sections:["banners","trust","cats","featured","deals","new","reviews","news"],
  bank:{name_ar:"بنك الجمهورية", name_en:"Jumhouria Bank", acc:"0012345678901", iban:"LY83002048000020100120361"},
  wallet:{name_ar:"سداد / كريد", name_en:"Sadad / Tadawul", no:"091-0000000"}
},

categories:[
  {id:"electronics", ico:"📱", name_ar:"إلكترونيات",   name_en:"Electronics",   count:2},
  {id:"fashion",     ico:"👕", name_ar:"ملابس وأحذية", name_en:"Fashion",       count:2},
  {id:"home",        ico:"🏠", name_ar:"منزل ومعيشة",  name_en:"Home & Living", count:2},
  {id:"beauty",      ico:"💄", name_ar:"جمال وعناية",  name_en:"Beauty & Care", count:1},
  {id:"sports",      ico:"⚽", name_ar:"رياضة ولياقة", name_en:"Sports",        count:1},
  {id:"kids",        ico:"🧸", name_ar:"أطفال وألعاب", name_en:"Kids & Toys",   count:1},
  {id:"auto",        ico:"🚗", name_ar:"السيارات",     name_en:"Automotive",    count:1},
  {id:"books",       ico:"📚", name_ar:"كتب وقرطاسية", name_en:"Books",         count:1}
],

products:[
 {id:1, sku:"FX-EL-001", cat:"electronics", price:1250, oldPrice:1450, rating:4.6, reviews:128, stock:12,
  name_ar:"هاتف ذكي 128GB — شاشة 6.7 بوصة", name_en:"Smartphone 128GB — 6.7\" Display",
  short_ar:"هاتف سريع بكاميرا 50 ميجابكسل وبطارية تكفي يومين. ضمان سنة كاملة.",
  short_en:"Fast phone with a 50MP camera and a two-day battery. 1-year warranty.",
  desc_ar:"هاتف ذكي بأداء ممتاز وسعر مناسب للسوق الليبي. شاشة AMOLED مقاس 6.7 بوصة بمعدل تحديث 120 هرتز تعطيك سلاسة في التمرير والألعاب. الكاميرا الرئيسية 50 ميجابكسل تصور تفاصيل واضحة نهاراً وليلاً، والبطارية 5000 مللي أمبير تكفي لاستخدام يوم كامل أو أكثر. الشحن السريع 33 واط يملأ نصف البطارية في 30 دقيقة فقط. الجهاز جديد بالكرتون مع الشاحن الأصلي وضمان سنة من الوكيل المحلي.",
  desc_en:"A high-performance smartphone priced right for the Libyan market. The 6.7\" AMOLED screen with 120Hz refresh makes scrolling and gaming buttery smooth. The 50MP main camera captures sharp detail day and night, and the 5000mAh battery lasts a full day or more. 33W fast charging fills half the battery in 30 minutes. Ships brand new in box with original charger and a 1-year local warranty.",
  specs_ar:{"الشاشة":"AMOLED 6.7\" — 120Hz","المعالج":"Octa-core 2.4GHz","الذاكرة":"8GB RAM","التخزين":"128GB","الكاميرا":"50MP + 8MP + 2MP","البطارية":"5000mAh","الشحن":"33W سريع","الضمان":"سنة"},
  specs_en:{Display:"AMOLED 6.7\" — 120Hz",Processor:"Octa-core 2.4GHz",Memory:"8GB RAM",Storage:"128GB",Camera:"50MP + 8MP + 2MP",Battery:"5000mAh",Charging:"33W fast",Warranty:"1 year"},
  features_ar:["ضمان سنة رسمي","كاميرا ليلية واضحة","شاشة 120 هرتز","شحن سريع 33 واط"],
  features_en:["1-year official warranty","Clear night camera","120Hz display","33W fast charging"],
  images:["https://picsum.photos/seed/fx-phone1/700/700","https://picsum.photos/seed/fx-phone2/700/700","https://picsum.photos/seed/fx-phone3/700/700"],
  variants:{colors:[{n_ar:"أسود",n_en:"Black",hex:"#1C1B18",img:0,stock:6},{n_ar:"أزرق",n_en:"Blue",hex:"#2456D6",img:1,stock:4},{n_ar:"فضي",n_en:"Silver",hex:"#C8CCD4",img:2,stock:2}]},
  badge:"sale", created:"2026-12-10"},

 {id:2, sku:"FX-EL-002", cat:"electronics", price:285, oldPrice:349, rating:4.7, reviews:89, stock:25,
  name_ar:"سماعات لاسلكية مع إلغاء الضوضاء", name_en:"Wireless Earbuds with Noise Cancelling",
  short_ar:"عزل ضوضاء نشط، 30 ساعة تشغيل، مقاومة للعرق والرشاش.",
  short_en:"Active noise cancelling, 30h battery, sweat & splash resistant.",
  desc_ar:"سماعات أذن لاسلكية بصوت نقي وعزل نشط للضوضاء يخفي صوت الشارع في طرابلس أو المقهى. تتصل فوراً عند فتح العلبة، وتدوم 7 ساعات في التشغيل المتواصل و30 ساعة مع علبة الشحن. مقاومة للعرق IPX4 تصلح للرياضة والمشي. تعمل مع أندرويد وآيفون، وأزرار اللمس تتحكم بالمكالمات والموسيقى بدون إخراج هاتفك.",
  desc_en:"True wireless earbuds with clean sound and active noise cancelling that hushes street noise in Tripoli or your café. They pair instantly when you open the case, run 7 hours on a charge and 30 hours with the case. IPX4 sweat resistance makes them gym and walk friendly. Works with Android and iPhone; touch controls handle calls and music without pulling out your phone.",
  specs_ar:{  "التشغيل":"7 ساعات + 30 مع العلبة","العزل":"ANC نشط","المقاومة":"IPX4","الاتصال":"Bluetooth 5.3","الشحن":"USB-C","الضمان":"6 أشهر"},
  specs_en:{Playback:"7h + 30 with case",Cancelling:"Active ANC",Resistance:"IPX4",Connection:"Bluetooth 5.3",Charging:"USB-C",Warranty:"6 months"},
  features_ar:["إلغاء ضوضاء فعّال","30 ساعة مع العلبة","مقاومة IPX4","لمس ذكي"],
  features_en:["Effective ANC","30h with case","IPX4 rated","Smart touch"],
  images:["https://picsum.photos/seed/fx-buds1/700/700","https://picsum.photos/seed/fx-buds2/700/700"],
  variants:{colors:[{n_ar:"أبيض",n_en:"White",hex:"#F2F2F2",img:0,stock:15},{n_ar:"أسود",n_en:"Black",hex:"#222",img:1,stock:10}]},
  badge:"sale", created:"2026-12-08"},

 {id:3, sku:"FX-FA-001", cat:"fashion", price:49, oldPrice:65, rating:4.5, reviews:234, stock:60,
  name_ar:"تيشيرت قطن 100% — قصة كلاسيكية", name_en:"100% Cotton T-Shirt — Classic Fit",
  short_ar:"قطن ناعم يتحمل الغسيل المتكرر، قصة مريحة لكل اليوم.",
  short_en:"Soft cotton that survives repeated washing, comfy all-day fit.",
  desc_ar:"تيشيرت قطن 100% بخيوط مزدوجة، ملمسه ناعم من أول لبسة ولا يبهت لونه مع الغسيل. القصة كلاسيكية تناسب الجسم بدون ضيق أو اتساع زائد. مثالي للجامعة، الشغل، أو الخروجات العائلية. متوفر بمقاسات من S إلى XXL وخمسة ألوان أساسية تناسب أي إطلالة. اغسله بماء بارد وسيبقى كالجديد.",
  desc_en:"100% cotton tee in double yarn — soft from the first wear and keeps its color wash after wash. The classic cut fits the body without feeling tight or baggy. Perfect for university, work, or family outings. Available in sizes S to XXL and five core colors that match any look. Wash cold and it stays like new.",
  specs_ar:{"الخامة":"قطن 100%","المقاسات":"S — XXL","العناية":"غسيل بارد","المنشأ":"مستورد"},
  specs_en:{Material:"100% cotton",Sizes:"S — XXL",Care:"Cold wash",Origin:"Imported"},
  features_ar:["قطن تنفس عالي","لا ينكمش","خياطة مزدوجة","5 ألوان"],
  features_en:["Breathable cotton","No shrinkage","Double stitching","5 colors"],
  images:["https://picsum.photos/seed/fx-tee1/700/700","https://picsum.photos/seed/fx-tee2/700/700"],
  variants:{
    colors:[{n_ar:"أبيض",n_en:"White",hex:"#FFFFFF",img:0,stock:20},{n_ar:"أسود",n_en:"Black",hex:"#1C1B18",img:1,stock:20},{n_ar:"رملي",n_en:"Sand",hex:"#D8C7A9",img:0,stock:12}],
    sizes:[{n_ar:"S",n_en:"S",stock:10},{n_ar:"M",n_en:"M",stock:18},{n_ar:"L",n_en:"L",stock:20},{n_ar:"XL",n_en:"XL",stock:8},{n_ar:"XXL",n_en:"XXL",stock:4}]},
  badge:"sale", created:"2026-12-05"},

 {id:4, sku:"FX-FA-002", cat:"fashion", price:185, oldPrice:229, rating:4.4, reviews:167, stock:18,
  name_ar:"حذاء رياضي خفيف للجري اليومي", name_en:"Lightweight Running Sneakers",
  short_ar:"نعل يمتص الصدمات وشبكة تنفس — مثالي للجري والمشي.",
  short_en:"Shock-absorbing sole, breathable mesh — great for runs and walks.",
  desc_ar:"حذاء رياضي بوزن خفيف يريح قدمك في المشي الطويل والجري الخفيف. النعل الداخلي يمتص الصدمات ويحمي المفاصل، وشبكة الجانب تنفس وتمنع تعرق القدم. النعل الخارجي مطاطي مانع للانزلاق يناسب الأرصفة والحصى. متوفر بمقاسات 39 إلى 45، ويلبس مع الجينز أو الملابس الرياضية.",
  desc_en:"A lightweight sneaker that keeps your feet comfortable on long walks and light runs. The insole absorbs shock and protects your joints, while the mesh upper breathes and prevents sweat. The rubber outsole grips pavement and gravel without slipping. Sizes 39–45; pairs with jeans or sportswear.",
  specs_ar:{"المقاسات":"39 — 45","الوزن":"280 جرام","النعل":"مطاط EVA","الخامة":"شبك + جلد صناعي"},
  specs_en:{Sizes:"39 — 45",Weight:"280 g",Sole:"EVA rubber",Upper:"Mesh + synthetic"},
  features_ar:["امتصاص صدمات","تنفس عالي","مانع انزلاق","خفيف الوزن"],
  features_en:["Shock absorbing","High breathability","Anti-slip","Feather-light"],
  images:["https://picsum.photos/seed/fx-shoe1/700/700","https://picsum.photos/seed/fx-shoe2/700/700"],
  variants:{sizes:[{n_ar:"39",n_en:"39",stock:3},{n_ar:"40",n_en:"40",stock:4},{n_ar:"41",n_en:"41",stock:3},{n_ar:"42",n_en:"42",stock:4},{n_ar:"43",n_en:"43",stock:2},{n_ar:"44",n_en:"44",stock:1},{n_ar:"45",n_en:"45",stock:1}]},
  badge:"sale", created:"2026-12-02"},

 {id:5, sku:"FX-HM-001", cat:"home", price:329, oldPrice:389, rating:4.8, reviews:92, stock:9,
  name_ar:"طقم أواني طهي 10 قطع — عدم الالتصاق", name_en:"10-Piece Non-Stick Cookware Set",
  short_ar:"طقم كامل للطبخ اليومي، طبقة تيفال صحية بدون PFOA.",
  short_en:"Complete daily-cooking set, healthy non-stick coating, PFOA free.",
  desc_ar:"طقم أواني طهي كامل يغنيك عن شراء القطع منفردة: قدرين بحجمين، مقلاة عميقة، مقلاة عادية، وأغطية زجاجية مقاومة للحرارة. الطبقة الداخلية غير اللاصقة تمنع التصاق الطعام وتنظف بمسح واحد، وخالية من مادة PFOA الضارة. المقابض عازلة للحرارة تظل باردة على النار، والقاعدة تتوزع الحرارة بالتساوي على كل الأنواع من الغاز حتى الكهربائي.",
  desc_en:"A complete cookware set so you never buy pieces one by one: two pots in two sizes, a deep sauté pan, a frying pan, and heat-resistant glass lids. The non-stick interior keeps food from sticking and wipes clean in one pass — PFOA free. Heat-insulated handles stay cool on the stove, and the base spreads heat evenly on gas and electric cooktops alike.",
  specs_ar:{"القطع":"10 قطع","الطبقة":"غير لاصقة بدون PFOA","المقابض":"باكليت عازل","الأغطية":"زجاج مقوى","المصادر":"غاز / كهرباء"},
  specs_en:{Pieces:"10",Coating:"PFOA-free non-stick",Handles:"Bakelite insulator",Lids:"Tempered glass","Heat sources":"Gas / Electric"},
  features_ar:["بدون PFOA","توزيع حرارة متساوي","أغطية زجاجية","آمن لغسالة الأطباق"],
  features_en:["PFOA free","Even heat spread","Glass lids","Dishwasher safe"],
  images:["https://picsum.photos/seed/fx-cook1/700/700","https://picsum.photos/seed/fx-cook2/700/700"],
  badge:"sale", created:"2026-11-28"},

 {id:6, sku:"FX-HM-002", cat:"home", price:189, oldPrice:null, rating:4.4, reviews:67, stock:14,
  name_ar:"مكتبة جدارية 5 رفوف — معدن", name_en:"5-Tier Wall Shelf — Metal",
  short_ar:"رفوف معدنية قوية تناسب الكتب والنباتات والديكور.",
  short_en:"Sturdy metal shelves for books, plants and decor.",
  desc_ar:"مكتبة جدارية معدنية بخمسة رفوف توفر مساحة تخزين أنيقة بدون أن تحتل أرضية الغرفة. تحمل حتى 15 كيلو للرف الواحد، فتستوعب الكتب الثقيلة والنباتات وأدوات المطبخ. الطلاء المسحوق مقاوم للصدأ والخدوش، والتركيب سهل مع البراغي المرفقة ودليل مصور. اللون أبيض نظيف يناسب أي ديكور.",
  desc_en:"A 5-tier metal wall shelf that adds elegant storage without eating floor space. Each tier holds up to 15 kg — heavy books, plants, and kitchenware alike. Powder coating resists rust and scratches, and mounting is easy with included screws and a picture guide. Clean white fits any interior.",
  specs_ar:{"الرفوف":"5","التحمل":"15 كجم / رف","المقاس":"60×30×160 سم","المادة":"معدن مطلي"},
  specs_en:{Tiers:"5",Capacity:"15 kg / tier",Size:"60×30×160 cm",Material:"Coated metal"},
  features_ar:["تحمل عالي","مقاومة صدأ","تركيب سهل","توفير مساحة"],
  features_en:["High capacity","Rust resistant","Easy assembly","Space saving"],
  images:["https://picsum.photos/seed/fx-shelf1/700/700"],
  badge:"new", created:"2026-12-15"},

 {id:7, sku:"FX-BT-001", cat:"beauty", price:69, oldPrice:85, rating:4.7, reviews:145, stock:40,
  name_ar:"كريم مرطب للوجه بحمض الهيالورونيك 50مل", name_en:"Hyaluronic Face Moisturizer 50ml",
  short_ar:"ترطيب 24 ساعة لبشرة ناعمة، مناسب لكل أنواع البشرة.",
  short_en:"24-hour hydration for soft skin, suits every skin type.",
  desc_ar:"كريم يومي خفيف التركيبة يرطب البشرة لمدة 24 ساعة بفضل حمض الهيالورونيك وفيتامين E. يُمتص سريعاً بدون لزوجة، فيصلح تحت المكياج صباحاً وروتين المساء. خالٍ من البارابين والعطور الصناعية والكحول، ومختبر على البشرة الحساسة. النتيجة: بشرة ممتلئة، ناعمة، ومظهر صحي من أول أسبوع.",
  desc_en:"A lightweight daily cream that hydrates for 24 hours thanks to hyaluronic acid and vitamin E. It absorbs fast with no greasy feel, so it works under makeup in the morning and in your evening routine. Paraben, synthetic-fragrance and alcohol free, and dermatologically tested on sensitive skin. The result: plump, soft, healthy-looking skin from week one.",
  specs_ar:{"الحجم":"50 مل","النوع":"لجميع أنواع البشرة","المكونات الأساسية":"هيالورونيك + فيتامين E","خالٍ من":"بارابين / كحول / عطور"},
  specs_en:{Volume:"50 ml",Type:"All skin types","Key actives":"Hyaluronic + Vit E","Free from":"Parabens / Alcohol / Fragrance"},
  features_ar:["ترطيب 24 ساعة","يمتص سريعاً","خالٍ من البارابين","مناسب للمكياج"],
  features_en:["24h hydration","Fast absorbing","Paraben free","Makeup friendly"],
  images:["https://picsum.photos/seed/fx-cream1/700/700"],
  badge:"sale", created:"2026-11-20"},

 {id:8, sku:"FX-SP-001", cat:"sports", price:79, oldPrice:99, rating:4.5, reviews:78, stock:22,
  name_ar:"سجادة يوغا 6مم مضادة للانزلاق", name_en:"6mm Anti-Slip Yoga Mat",
  short_ar:"سماكة مريحة للمفاصل، سطح مانع للانزلاق من الجهتين.",
  short_en:"Joint-friendly thickness, grippy on both sides.",
  desc_ar:"سجادة يوغا بسماكة 6 مم تحمي ركبتك وكوعك على الأرض الصلبة، بسطح مضاد للانزلاق من الجهتين فتثبت في وضعيات التمدد. مادة TPE صديقة للبيئة بدون رائحة كيميائية، وخفيفة الوزن مع حزام حمل يسهل نقلها للنادي أو الحديقة. تنظفها بقطعة قماش مبللة وتجف بسرعة.",
  desc_en:"A 6mm yoga mat that cushions knees and elbows on hard floors, with a double-sided grip that holds steady in stretches. Eco-friendly TPE with no chemical smell, light to carry with the included strap — easy to take to the gym or the park. Wipe clean with a damp cloth and it dries fast.",
  specs_ar:{"السماكة":"6 مم","المقاس":"183×61 سم","المادة":"TPE صديقة للبيئة","الوزن":"1 كجم"},
  specs_en:{Thickness:"6 mm",Size:"183×61 cm",Material:"Eco TPE",Weight:"1 kg"},
  features_ar:["مضادة للانزلاق","حماية للمفاصل","حزام حمل","بدون رائحة"],
  features_en:["Non-slip","Joint protection","Carry strap","Odor free"],
  images:["https://picsum.photos/seed/fx-yoga1/700/700"],
  badge:"sale", created:"2026-11-18"},

 {id:9, sku:"FX-KD-001", cat:"kids", price:129, oldPrice:159, rating:4.9, reviews:203, stock:30,
  name_ar:"مكعبات بناء 100 قطعة + حقيبة", name_en:"100-Piece Building Blocks + Bag",
  short_ar:"لعبة تعلم آمنة تنمي الإبداع، من عمر 3 سنوات.",
  short_en:"Safe learning toy that grows creativity, ages 3+.",
  desc_ar:"مئة مكعب بألوان زاهية وأحجام مختلفة تفتح مجال الإبداع لطفلك: بيوت، أبراج، سيارات، وأشكال بلا حدود. البلاستيك ABS آمن وثابت ضد الكسر، والحواف ناعمة لا تجرح الأصابع. اللعبة تنمي المهارات الحركية والتنسيق بين العين واليد، وتأتي بحقيبة تخزين تجمع القطع بعد اللعب. مناسبة لعمر 3+ وتناسب اللعب الجماعي مع الأصدقاء.",
  desc_en:"A hundred bright blocks in mixed sizes open endless creativity for your child: houses, towers, cars, and anything they imagine. The ABS plastic is safe and crack-resistant, edges are smooth on little fingers. It builds motor skills and hand-eye coordination, and the storage bag collects pieces after play. Ages 3+; great for group play with friends.",
  specs_ar:{"القطع":"100","العمر":"3+ سنوات","المادة":"ABS آمن","التنظيف":"قابل للغسل"},
  specs_en:{Pieces:"100",Age:"3+ years",Material:"Safe ABS",Cleaning:"Washable"},
  features_ar:["بلاستيك آمن","ألوان زاهية","حقيبة تخزين","تنمي الإبداع"],
  features_en:["Safe plastic","Bright colors","Storage bag","Grows creativity"],
  images:["https://picsum.photos/seed/fx-blocks1/700/700","https://picsum.photos/seed/fx-blocks2/700/700"],
  badge:"sale", created:"2026-11-15"},

 {id:10, sku:"FX-AU-001", cat:"auto", price:259, oldPrice:299, rating:4.2, reviews:41, stock:8,
  name_ar:"غطاء مقاعد سيارة جلد فاخر", name_en:"Premium Leather Car Seat Cover",
  short_ar:"حماية كاملة للمقاعد بلمسة فاخرة، تركيب في دقائق.",
  short_en:"Full seat protection with a luxury feel, installs in minutes.",
  desc_ar:"غطاء مقاعد من الجلد الصناعي الفاخر يحمي المقاعد الأصلية من البقع والشمس والحركة اليومية، ويعطي سيارتك مظهراً جديداً. القماش مقاوم للماء، والخياطة مقواة تتحمل الاستخدام الطويل. التصميم يناسب معظم سيارات السيدان والدفع الرباعي، والتركيب لا يحتاج أدوات — خمس دقائق لكل مقعد.",
  desc_en:"Premium synthetic leather covers shield your original seats from stains, sun and daily wear, and give your car a fresh look. Water-resistant fabric with reinforced stitching that endures long use. The design fits most sedans and SUVs, and installation needs no tools — five minutes per seat.",
  specs_ar:{"المقاعد":"5 مقاعد","المادة":"جلد صناعي","المقاومة":"ماء / بقع","التركيب":"بدون أدوات"},
  specs_en:{Seats:"5 seats",Material:"Synthetic leather",Resists:"Water / stains","Install":"Tool-free"},
  features_ar:["مقاوم للماء","خياطة قوية","تناسب أغلب السيارات","تنظيف سهل"],
  features_en:["Water resistant","Strong stitching","Fits most cars","Easy to clean"],
  images:["https://picsum.photos/seed/fx-seat1/700/700"],
  badge:"new", created:"2026-12-12"},

 {id:11, sku:"FX-BK-001", cat:"books", price:39, oldPrice:null, rating:4.8, reviews:312, stock:35,
  name_ar:"رواية «أرض الزيتون» — طبعة جديدة", name_en:"\"Olive Land\" Novel — New Edition",
  short_ar:"رواية ليبية عن ثلاثة أجيال وذاكرة المكان، 320 صفحة.",
  short_en:"A Libyan novel about three generations and the memory of place, 320 pages.",
  desc_ar:"رواية ليبية معاصرة تتبع عائلة عبر ثلاثة أجيال بين حقول الزيتون ومدينة تتجدد. أسلوب سردي هادئ يلتقط تفاصيل الحياة اليومية والذاكرة الجماعية. الطبعة الجديدة بغلاف فني وورق مريح للعين، بحجم 320 صفحة. هدية ممتازة لعشاق الأدب العربي، ومتوفرة بكمية محدودة في هذا السعر.",
  desc_en:"A contemporary Libyan novel following a family across three generations between olive groves and a city that keeps renewing itself. A calm narrative voice captures daily life and collective memory. The new edition has an art cover and easy-on-the-eyes paper, 320 pages. A great gift for Arabic literature lovers — limited stock at this price.",
  specs_ar:{"الصفحات":"320","اللغة":"العربية","التجليد":"غلاف فني","الناشر":"دار الليبي"},
  specs_en:{Pages:"320",Language:"Arabic",Binding:"Softcover",Publisher:"Dar Al-Libi"},
  features_ar:["أدب ليبى معاصر","طبعة جديدة","غلاف فني","ورق مريح"],
  features_en:["Contemporary Libyan lit","New edition","Art cover","Comfortable paper"],
  images:["https://picsum.photos/seed/fx-book1/700/700"],
  badge:"new", created:"2026-12-16"},

 {id:12, sku:"FX-HM-003", cat:"home", price:145, oldPrice:175, rating:4.3, reviews:53, stock:3,
  name_ar:"غلاية كهربائية ستانلس 1.7 لتر", name_en:"Stainless Electric Kettle 1.7L",
  short_ar:"غليان سريع في 5 دقائق، إيقاف تلقائي آمن.",
  short_en:"Boils in 5 minutes, safe auto shut-off.",
  desc_ar:"غلاية ستانلس ستيل بسعة 1.7 لتر تغلي الماء في حوالي 5 دقائق بقوة 2200 واط. الإيقاف التلقائي يعمل فور الغليان، والحماية من التشغيل الفارغ تمنع تلف العنصر إذا نسيت. الفلتر يمنع مرور الترسبات لفنجانك، والمقبض عازل للحرارة. تناسب الشاي والقهوة والمشروبات الساخنة للعائلة كاملة.",
  desc_en:"A 1.7L stainless kettle that boils water in about 5 minutes at 2200W. Auto shut-off triggers at boiling, and boil-dry protection saves the element if you forget. The filter keeps limescale out of your cup, and the handle stays cool. Perfect for tea, coffee and hot drinks for the whole family.",
  specs_ar:{"السعة":"1.7 لتر","القدرة":"2200 واط","المادة":"ستانلس 304","الأمان":"إيقاف تلقائي"},
  specs_en:{Capacity:"1.7 L",Power:"2200 W",Material:"304 stainless",Safety:"Auto shut-off"},
  features_ar:["غليان سريع","إيقاف تلقائي","حماية الفراغ","فلتر ترسبات"],
  features_en:["Fast boiling","Auto shut-off","Boil-dry protection","Limescale filter"],
  images:["https://picsum.photos/seed/fx-kettle1/700/700"],
  badge:"low", created:"2026-12-06"}
],

banners:[
 {id:"b1", active:true,
  img:"https://picsum.photos/seed/fx-hero1/1400/600", imgM:"https://picsum.photos/seed/fx-hero1/800/700",
  title_ar:"تسوق بثقة... وصل لباب بيتك", title_en:"Shop with confidence... delivered to your door",
  sub_ar:"منتجات أصلية، أسعار منافسة، وتوصيل لكل مدن ليبيا", sub_en:"Authentic products, fair prices, delivery across Libya",
  btn_ar:"ابدأ التسوق", btn_en:"Start Shopping", link:"#/{LANG}/categories",
  align:"start", overlay:.45, from:"2026-01-01", to:"2027-12-31"},
 {id:"b2", active:true,
  img:"https://picsum.photos/seed/fx-hero2/1400/600", imgM:"https://picsum.photos/seed/fx-hero2/800/700",
  title_ar:"خصومات الموسم تصل 25%", title_en:"Season deals up to 25% OFF",
  sub_ar:"إلكترونيات، ملابس، وأدوات منزلية بأسعار مخفضة", sub_en:"Electronics, fashion and home essentials at reduced prices",
  btn_ar:"اكتشف العروض", btn_en:"See the Deals", link:"#/{LANG}/categories?sort=discount",
  align:"start", overlay:.45, from:"2026-01-01", to:"2027-12-31"},
 {id:"b3", active:true,
  img:"https://picsum.photos/seed/fx-hero3/1400/600", imgM:"https://picsum.photos/seed/fx-hero3/800/700",
  title_ar:"ادفع عند الاستلام", title_en:"Pay when it arrives",
  sub_ar:"اطلب الآن وادفع نقداً للمندوب — بدون بطاقة أو تحويل", sub_en:"Order now and pay the courier in cash — no card needed",
  btn_ar:"تسوق الآن", btn_en:"Shop Now", link:"#/{LANG}/categories",
  align:"start", overlay:.5, from:"2026-01-01", to:"2027-12-31"}
],
sliderMs:6000,

zones:[
  {id:"tripoli", name_ar:"طرابلس وضواحيها", name_en:"Tripoli & suburbs", price:10, free:150, days_ar:"1-2 يوم", days_en:"1-2 days"},
  {id:"benghazi", name_ar:"بنغازي",            name_en:"Benghazi",          price:15, free:150, days_ar:"2-3 أيام", days_en:"2-3 days"},
  {id:"misrata", name_ar:"مصراتة",             name_en:"Misrata",           price:15, free:150, days_ar:"2-3 أيام", days_en:"2-3 days"},
  {id:"zwara",   name_ar:"الزاوية / زليتن",     name_en:"Zawiya / Zliten",   price:18, free:150, days_ar:"2-3 أيام", days_en:"2-3 days"},
  {id:"sebha",   name_ar:"سبها والجنوب",        name_en:"Sebha & South",     price:25, free:200, days_ar:"4-5 أيام", days_en:"4-5 days"},
  {id:"other",   name_ar:"مدن أخرى",            name_en:"Other cities",      price:22, free:200, days_ar:"3-5 أيام", days_en:"3-5 days"}
],

payments:[
  {id:"cod",    enabled:true,  ico:"💵", proof:false,
   name_ar:"الدفع عند الاستلام", name_en:"Cash on Delivery",
   ins_ar:"ادفع نقداً لمندوب التوصيل عند وصول طلبك لباب المنزل. افحص المنتج قبل الدفع.",
   ins_en:"Pay the courier in cash when your order arrives at your door. Inspect the items before paying."},
  {id:"bank",   enabled:true,  ico:"🏦", proof:true,
   name_ar:"تحويل بنكي", name_en:"Bank Transfer",
   ins_ar:"حوّل مبلغ الطلب إلى الحساب التالي ثم أرفق صورة الإيصال. نشحن طلبك بعد تأكيد التحويل (خلال ساعات العمل).",
   ins_en:"Transfer the order amount to the account below, then attach a photo of the receipt. We ship after confirming the transfer (within working hours)."},
  {id:"wallet", enabled:true,  ico:"📲", proof:true,
   name_ar:"محفظة إلكترونية", name_en:"Mobile Wallet",
   ins_ar:"أرسل المبلغ عبر المحفظة إلى الرقم التالي وأرفق لقطة شاشة للعملية. نؤكد ونشحن بعد التحقق.",
   ins_en:"Send the amount via the wallet to the number below and attach a screenshot. We confirm and ship after verification."},
  {id:"pickup", enabled:true,  ico:"🏬", proof:false,
   name_ar:"استلام من المتجر", name_en:"Store Pickup",
   ins_ar:"زرنا في المتجر واستلم طلبك بدون رسوم توصيل. سنتصل بك عندما يجهز الطلب.",
   ins_en:"Visit our store and collect your order with no delivery fee. We'll call when it's ready."}
],

coupons:[
  {code:"FOXE10",    type:"percent", value:10, min:0,   until:"2027-12-31", uses:999},
  {code:"WELCOME15", type:"percent", value:15, min:200, until:"2027-12-31", uses:999},
  {code:"SHIPFREE",  type:"ship",    value:0,  min:100, until:"2027-12-31", uses:999}
],

reviews:[
 {pid:1, n_ar:"أحمد م.", n_en:"Ahmed M.", r:5, d_ar:"جهاز ممتاز وسعره منطقي، وصلني في يومين لطرابلس. البطارية فعلاً تتحمل.", d_en:"Excellent device for the price, arrived in two days in Tripoli. Battery really holds.", ts:"2026-12-01"},
 {pid:1, n_ar:"سارة ع.", n_en:"Sara A.", r:4, d_ar:"الشاشة رائعة، بس كنت أتمنى الأزرق يكون أغمق شوي. الكاميرا ممتازة نهاراً.", d_en:"Great screen; wished the blue was a bit darker. Camera is great in daylight.", ts:"2026-12-05"},
 {pid:2, n_ar:"منير ب.", n_en:"Munir B.", r:5, d_ar:"إلغاء الضوضاء مذهل في المشاوير، والعلبة صغيرة تدخل الجيب.", d_en:"The ANC is amazing on rides, and the case fits the pocket.", ts:"2026-11-29"},
 {pid:5, n_ar:"فاطمة ك.", n_en:"Fatima K.", r:5, d_ar:"الطقم كامل وثقيل وعالي الجودة، ما يلتصق فيه شيء. أنصح فيه بشدة.", d_en:"Full heavy set, great quality — nothing sticks. Highly recommend.", ts:"2026-12-10"},
 {pid:9, n_ar:"عبدالله ط.", n_en:"Abdullah T.", r:5, d_ar:"ولدي يقضي ساعات يبني بيها، والقطع قوية ما تتكسر بسهولة.", d_en:"My son spends hours building with it; the pieces are tough.", ts:"2026-12-03"}
],

faq:[
 {q_ar:"كم تستغرق مدة التوصيل؟", q_en:"How long does delivery take?",
  a_ar:"داخل طرابلس: 1-2 يوم عمل. باقي المدن: 2-5 أيام حسب المدينة. سنتصل بك قبل الوصول بساعة تقريباً.",
  a_en:"Inside Tripoli: 1-2 business days. Other cities: 2-5 days depending on the city. We call you about an hour before arrival."},
 {q_ar:"هل الدفع عند الاستلام متاح لكل المدن؟", q_en:"Is cash on delivery available in every city?",
  a_ar:"نعم، الدفع عند الاستلام متاح لجميع مناطق التوصيل. تفحص الطلب قبل ما تدفع.",
  a_en:"Yes, cash on delivery is available in all delivery zones. You inspect the order before paying."},
 {q_ar:"كيف أرجع منتج؟", q_en:"How do I return a product?",
  a_ar:"اتصل بنا خلال 14 يوم من الاستلام عبر واتساب مع رقم الطلب. إذا كان الخطأ منا نتحمل شحن الإرجاع، وإذا غيرت رأيك يتحمل العميل رسوم الشحن.",
  a_en:"Contact us within 14 days of delivery on WhatsApp with your order number. If the mistake is ours we cover return shipping; if you changed your mind, return shipping is on you."},
 {q_ar:"هل المنتجات أصلية؟", q_en:"Are products authentic?",
  a_ar:"نعم، جميع منتجاتنا أصلية 100% ومستوردة من موردين معتمدين، ومعظم الإلكترونيات عليها ضمان.",
  a_en:"Yes — all our products are 100% authentic, imported from verified suppliers, and most electronics carry a warranty."},
 {q_ar:"ممكن أعدل طلبي بعد الإرسال؟", q_en:"Can I edit my order after placing it?",
  a_ar:"قبل بدء التجهيز نقدر نعدل العنوان أو المنتجات. اتصل بنا فوراً عبر واتساب مع رقم الطلب.",
  a_en:"Before processing starts we can adjust the address or items. Contact us on WhatsApp right away with your order number."},
 {q_ar:"ماذا لو كان المنتج تالفاً عند الاستلام؟", q_en:"What if an item is damaged on arrival?",
  a_ar:"افحص الطلب أمام المندوب. أي تلف أو نقص، سجل ملاحظة على الإيصال واتصل بنا — نستبدل المنتج على حسابنا فوراً.",
  a_en:"Inspect the order in front of the courier. For any damage or shortage, note it on the receipt and call us — we replace it on our side immediately."}
],

/* Static page bodies (HTML strings, bilingual) */
pages:{
 about:{ title_ar:"من نحن", title_en:"About Us", html_ar:`
   <h2>قصة فوكس ستور</h2>
   <p>بدأ فوكس ستور من سؤال بسيط: ليش التسوق أونلاين في ليبيا لازم يكون معقد أو مخاطرة؟ جمعنا فريقاً ليبياً شاباً، واتفقنا على مبدأ واحد: <strong>العميل يدفع بس لما يستلم ويرتاح للمنتج</strong>.</p>
   <h2>شن نوفّر لك</h2>
   <ul>
     <li><strong>منتجات أصلية 100%</strong> — نتعامل بس مع موردين معتمدين، ونفحص كل شحنة قبل التخزين.</li>
     <li><strong>توصيل لكل ليبيا</strong> — من طرابلس لسبها، نوصل لباب البيت مع اتصال قبل الوصول.</li>
     <li><strong>دفع عند الاستلام</strong> — ما تحتاج بطاقة ولا تحويل؛ ادفع لما تشوف طلبك بعينك.</li>
     <li><strong>إرجاع خلال 14 يوم</strong> — غير رأيك؟ نرجعلك فلوسك أو نستبدل المنتج بدون تعقيد.</li>
     <li><strong>دعم يرد فعلاً</strong> — راسلنا على واتساب وأحد الموظفين يرد عليك، مو ردود آلية.</li>
   </ul>
   <h2>رؤيتنا</h2>
   <p>نكون أول اسم يفتكره الليبي لما يحب يشتري أونلاين — تجربة تسوّق عالمية بلمسة محلية تفهم احتياجك وأسعار السوق.</p>`,
  html_en:`
   <h2>The Foxe Store story</h2>
   <p>Foxe Store started with a simple question: why should online shopping in Libya feel complicated or risky? We built a young Libyan team around one principle: <strong>the customer pays only when the order arrives and they're happy with it</strong>.</p>
   <h2>What we give you</h2>
   <ul>
     <li><strong>100% authentic products</strong> — verified suppliers only; we inspect every shipment before stocking.</li>
     <li><strong>Delivery across Libya</strong> — from Tripoli to Sebha, to your door with a courtesy call before arrival.</li>
     <li><strong>Cash on delivery</strong> — no card, no transfer; pay when you see your order.</li>
     <li><strong>14-day returns</strong> — changed your mind? Refund or exchange without hassle.</li>
     <li><strong>Support that answers</strong> — message us on WhatsApp and a person replies, not a bot.</li>
   </ul>
   <h2>Our vision</h2>
   <p>To be the first name Libyans think of when they shop online — a world-class experience with a local touch that understands your needs and the market.</p>`},

 delivery:{ title_ar:"سياسة التوصيل", title_en:"Delivery Policy", html_ar:`
   <p>نوصّل لكل مدن ليبيا عبر شركات شحن محلية موثوقة. المندوب يتصل بك قبل الوصول بحوالي ساعة.</p>
   <table>
     <thead><tr><th>المنطقة</th><th>المدة المتوقعة</th><th>الرسوم</th></tr></thead>
     <tbody>
       <tr><td>طرابلس وضواحيها</td><td>1-2 يوم عمل</td><td>10 د.ل — مجاني فوق 150 د.ل</td></tr>
       <tr><td>بنغازي / مصراتة</td><td>2-3 أيام عمل</td><td>15 د.ل — مجاني فوق 150 د.ل</td></tr>
       <tr><td>الزاوية / زليتن</td><td>2-3 أيام عمل</td><td>18 د.ل — مجاني فوق 150 د.ل</td></tr>
       <tr><td>سبها والجنوب</td><td>4-5 أيام عمل</td><td>25 د.ل — مجاني فوق 200 د.ل</td></tr>
       <tr><td>مدن أخرى</td><td>3-5 أيام عمل</td><td>22 د.ل — مجاني فوق 200 د.ل</td></tr>
     </tbody>
   </table>
   <h2>ملاحظات مهمة</h2>
   <ul>
     <li>المدة تقديرية وقد تتأثر بالطقس أو الظروف الطريقية.</li>
     <li>فترات الأعياد قد تضيف يوم عمل إضافي.</li>
     <li>إذا ما لقيناك، سنجري معك ترتيب استلام بديل.</li>
     <li>بعد الشحن نرسل لك تحديث الحالة عبر واتساب.</li>
   </ul>`,
  html_en:`
   <p>We deliver to every Libyan city through trusted local couriers. The driver calls about an hour before arrival.</p>
   <table>
     <thead><tr><th>Zone</th><th>Estimated time</th><th>Fee</th></tr></thead>
     <tbody>
       <tr><td>Tripoli & suburbs</td><td>1-2 business days</td><td>10 LYD — free over 150</td></tr>
       <tr><td>Benghazi / Misrata</td><td>2-3 business days</td><td>15 LYD — free over 150</td></tr>
       <tr><td>Zawiya / Zliten</td><td>2-3 business days</td><td>18 LYD — free over 150</td></tr>
       <tr><td>Sebha & South</td><td>4-5 business days</td><td>25 LYD — free over 200</td></tr>
       <tr><td>Other cities</td><td>3-5 business days</td><td>22 LYD — free over 200</td></tr>
     </tbody>
   </table>
   <h2>Good to know</h2>
   <ul>
     <li>Times are estimates and may shift with weather or road conditions.</li>
     <li>Holiday periods may add one business day.</li>
     <li>If we miss you, we'll arrange an alternative pickup with you.</li>
     <li>After shipping, we send status updates on WhatsApp.</li>
   </ul>`},

 returns:{ title_ar:"سياسة الإرجاع والاستبدال", title_en:"Returns & Exchange Policy", html_ar:`
   <p>راحتك أهم من أي بيعة. إذا ما عجبك المنتج، عندك <strong>14 يوم</strong> من تاريخ الاستلام لترجعه أو تستبدله.</p>
   <h2>شروط الإرجاع</h2>
   <ul>
     <li>المنتج بحالته الأصلية، غير مستخدم، مع كل ملحقاته وتغليفه.</li>
     <li>رقم الطلب متوفر (من رسالة التأكيد أو صفحة التتبع).</li>
     <li>غير قابل للإرجاع: مستحضرات تجميل مفتوحة، ملابس داخلية، ومنتجات مخصصة بالطلب.</li>
   </ul>
   <h2>من يدفع شحن الإرجاع؟</h2>
   <ul>
     <li><strong>الخطأ منّا</strong> (منتج خاطئ، تالف، أو ناقص): نتحمل كامل تكلفة الإرجاع والاستبدال.</li>
     <li><strong>تغيير رأي</strong>: يتحمل العميل رسوم شحن الإرجاع فقط.</li>
   </ul>
   <h2>خطوات الإرجاع</h2>
   <ol>
     <li>راسلنا على واتساب برقم الطلب وسبب الإرجاع.</li>
     <li>نرسل لك تعليمات التغليف وعنوان أقرب نقطة استلام.</li>
     <li>سلّم الشحنة لمندوب الشحن المتفق عليه.</li>
     <li>نفحص المنتج عند الوصول ونرد المبلغ خلال 3-5 أيام عمل، أو نرسل البديل فوراً.</li>
   </ol>
   <h2>استرداد المبلغ</h2>
   <p>الطلبات المدفوعة كاش عند الاستلام تُرد نقداً أو بتحويل بنكي حسب اختيارك. تحويلات البنك ترد على نفس الحساب المحوَّل منه.</p>`,
  html_en:`
   <p>Your comfort matters more than any sale. If a product isn't right, you have <strong>14 days</strong> from delivery to return or exchange it.</p>
   <h2>Return conditions</h2>
   <ul>
     <li>Item in original condition, unused, with all accessories and packaging.</li>
     <li>Order number available (from the confirmation message or tracking page).</li>
     <li>Non-returnable: opened cosmetics, underwear, and custom-made items.</li>
   </ul>
   <h2>Who pays return shipping?</h2>
   <ul>
     <li><strong>Our mistake</strong> (wrong, damaged or missing item): we cover the full return and replacement cost.</li>
     <li><strong>Change of mind</strong>: the customer covers return shipping only.</li>
   </ul>
   <h2>How to return</h2>
   <ol>
     <li>Message us on WhatsApp with your order number and reason.</li>
     <li>We send packing instructions and your nearest drop-off point.</li>
     <li>Hand the parcel to the agreed courier.</li>
     <li>We inspect on arrival and refund within 3-5 business days, or ship the replacement right away.</li>
   </ol>
   <h2>Refunds</h2>
   <p>Cash-on-delivery orders are refunded in cash or via bank transfer, your choice. Bank transfers are refunded to the original account.</p>`},

 privacy:{ title_ar:"سياسة الخصوصية", title_en:"Privacy Policy", html_ar:`
   <p>نجمع أقل قدر ممكن من بياناتك، ونستخدمها لغرض واحد: تنفيذ طلبك وتحسين تجربتك.</p>
   <h2>البيانات التي نخزنها</h2>
   <ul>
     <li><strong>الاسم ورقم الهاتف والعنوان</strong>: لتوصيل الطلب والتواصل بشأنه فقط.</li>
     <li><strong>تفاصيل الطلب</strong>: المنتجات والمبالغ وحالة التنفيذ.</li>
     <li><strong>بيانات مجهولة</strong>: عدد الزيارات والمنتجات الأكثر مشاهدة — بدون أي معلومات تحدد هويتك.</li>
   </ul>
   <h2>البيانات التي لا نجمعها</h2>
   <ul><li>لا نطلب كلمات مرور ولا بيانات بطاقات بنكية — الدفع كاش أو تحويل مباشر.</li></ul>
   <h2>حقوقك</h2>
   <ul>
     <li>تطلب حذف بياناتك في أي وقت عبر واتساب أو البريد.</li>
     <li>لا نبيع ولا نشارك بياناتك مع أي طرف ثالث لأغراض تسويقية.</li>
     <li>بيانات الطلبات تُحفظ للمدة النظامية لأغراض الفوترة والضمان فقط.</li>
   </ul>
   <h2>ملفات الارتباط (Cookies)</h2>
   <p>نستخدم تخزيناً محلياً بسيطاً في متصفحك لحفظ السلة والمفضلة ولغتك المفضلة. يمكنك حذفه من إعدادات المتصفح في أي وقت.</p>`,
  html_en:`
   <p>We collect the minimum data needed and use it for one purpose: fulfilling your order and improving your experience.</p>
   <h2>What we store</h2>
   <ul>
     <li><strong>Name, phone and address</strong>: only to deliver your order and communicate about it.</li>
     <li><strong>Order details</strong>: items, amounts and fulfilment status.</li>
     <li><strong>Anonymous stats</strong>: visit counts and most-viewed products — nothing that identifies you.</li>
   </ul>
   <h2>What we never collect</h2>
   <ul><li>No passwords, no card data — payment is cash or direct transfer.</li></ul>
   <h2>Your rights</h2>
   <ul>
     <li>Request deletion of your data anytime via WhatsApp or email.</li>
     <li>We never sell or share your data with third parties for marketing.</li>
     <li>Order records are kept only as long as required for invoicing and warranty.</li>
   </ul>
   <h2>Cookies</h2>
   <p>We use simple browser storage to remember your cart, wishlist and language. You can clear it from your browser settings anytime.</p>`},

 terms:{ title_ar:"الشروط والأحكام", title_en:"Terms & Conditions", html_ar:`
   <p>باستخدامك موقع فوكس ستور أو إرسال طلب، فأنت توافق على الشروط التالية:</p>
   <h2>الطلبات والأسعار</h2>
   <ul>
     <li>الأسعار بالدينار الليبي وتشمل الضريبة المطبقة؛ رسوم التوصيل تُحسب حسب المدينة عند إتمام الطلب.</li>
     <li>نحتفظ بحق تعديل الأسعار في أي وقت، لكن طلبك المؤكد يبقى بسعره وقت التأكيد.</li>
     <li>في حال نفاد المنتج بعد الطلب، نتواصل معك فوراً للاستبدال أو الاسترداد الكامل.</li>
     <li>الحد الأدنى للطلب 30 د.ل.</li>
   </ul>
   <h2>الاستخدام الصحيح</h2>
   <ul>
     <li>ممنوع إساءة استخدام نظام الطلبات أو إرسال طلبات وهمية؛ يحق لنا حجب أرقام متكررة الإلغاء.</li>
     <li>محتوى الموقع (الصور والنصوص) ملك لفوكس ستور ولا يجوز نسخه تجارياً بدون إذن.</li>
   </ul>
   <h2>الضمانات</h2>
   <ul>
     <li>الإلكترونيات تتمتع بضمان الشركة أو الوكيل المحلي كما هو موضح في صفحة المنتج.</li>
     <li>سوء الاستخدام يُسقط الضمان وفق سياسة الشركة المصنّعة.</li>
   </ul>
   <h2>القانون المطبق</h2>
   <p>تخضع هذه الشروط لقوانين دولة ليبيا، وأي نزاع يُحل ودياً أولاً ثم عبر الجهات المختصة.</p>`,
  html_en:`
   <p>By using the Foxe Store website or placing an order you agree to the following:</p>
   <h2>Orders & pricing</h2>
   <ul>
     <li>Prices are in Libyan Dinars and include applicable tax; delivery fees are calculated per city at checkout.</li>
     <li>We may change prices anytime, but a confirmed order keeps its confirmed price.</li>
     <li>If an item runs out after ordering, we contact you immediately for a replacement or full refund.</li>
     <li>Minimum order value is 30 LYD.</li>
   </ul>
   <h2>Fair use</h2>
   <ul>
     <li>Abusing the ordering system or sending fake orders is prohibited; we may block numbers with repeated cancellations.</li>
     <li>Site content (images and text) belongs to Foxe Store and may not be copied commercially without permission.</li>
   </ul>
   <h2>Warranties</h2>
   <ul>
     <li>Electronics carry the manufacturer's or local agent's warranty as stated on the product page.</li>
     <li>Misuse voids warranty per the manufacturer's policy.</li>
   </ul>
   <h2>Governing law</h2>
   <p>These terms are governed by the laws of the State of Libya; disputes are resolved amicably first, then through the competent authorities.</p>`}
},

/* Home reviews strip pulls from DATA.reviews */
homeReviews:{title_ar:"ماذا يقول عملاؤنا؟", title_en:"What our customers say"}
};
