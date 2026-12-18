// The carta, food and drinks, ported from the restaurant's own table menu.
// Every text is [es, en, ca, fr, fa]. Prices in euros, VAT included.
// To change a price or a dish, edit it here: the menu page, the home page and the journal all read from this file.
import type { Locale } from "./i18n/config";

export type L = [string, string, string, string, string];
const IDX: Record<Locale, number> = { es: 0, en: 1, ca: 2, fr: 3, fa: 4 };
export const tr = (v: L | string | undefined, locale: Locale) => (v === undefined ? "" : typeof v === "string" ? v : v[IDX[locale]] || v[1] || v[0]);
const same = (s: string): L => [s, s, s, s, s];

export type Badge = "top" | "pop" | "try" | "meat";
export type Option = { key: string; label: L; price?: number };
export type Dish = {
  id: string;
  section: string;
  photo?: string;
  persian?: boolean;
  price: number;
  name: L;
  desc?: L;
  note?: "sal" | "srv";
  badge?: Badge;
  options?: { ask: "filling" | "size"; list: Option[] };
  // Optional sub-heading inside a section, e.g. sides and desserts share one section.
  sub?: "sides" | "desserts";
};

// Sub-headings shown inside a section on the menu page (the home page keeps one tile per section).
export const SUBS: Record<NonNullable<Dish["sub"]>, L> = {
  sides: ["Acompañamientos persas", "Persian sides", "Acompanyaments perses", "Accompagnements persans", "مخلفات"],
  desserts: ["Postres", "Desserts", "Postres", "Desserts", "دسر"],
};

export const SECTIONS: { id: string; name: L }[] = [
  { id: "tapas", name: ["Tapas", "Tapas", "Tapes", "Tapas", "تاپاس"] },
  { id: "entrantes", name: ["Entrantes", "Starters", "Entrants", "Entrées", "پیش‌غذا"] },
  { id: "ensaladas", name: ["Ensaladas healthy", "Healthy salads", "Amanides healthy", "Salades healthy", "سالادهای سالم"] },
  { id: "pollo", name: ["Pollo", "Chicken", "Pollastre", "Poulet", "مرغ"] },
  { id: "carnes", name: ["Carnes", "Meat", "Carns", "Viandes", "گوشت"] },
  { id: "especiales", name: ["Platos especiales", "Special dishes", "Plats especials", "Plats signature", "غذاهای ویژه"] },
  { id: "pescados", name: ["Pescados", "Fish", "Peixos", "Poissons", "ماهی"] },
  { id: "mariscos", name: ["Mariscos", "Seafood", "Marisc", "Fruits de mer", "غذاهای دریایی"] },
  { id: "postres", name: ["Acompañamientos y postres", "Sides and desserts", "Acompanyaments i postres", "Accompagnements et desserts", "مخلفات و دسر"] },
];

export const NOTES: Record<"sal" | "srv", L> = {
  sal: ["Con nuestra salsa secreta de la casa.", "With our secret house dressing.", "Amb la nostra salsa secreta de la casa.", "Avec notre sauce secrète maison.", "با سس مخصوص و محرمانه‌ی خانه."],
  srv: ["Con nuestra salsa secreta de la casa.", "Served with our secret house sauce.", "Amb la nostra salsa secreta de la casa.", "Servi avec notre sauce secrète maison.", "همراه با سس مخصوص و محرمانه‌ی خانه."],
};

const FILL_CROQ: Option[] = [
  { key: "carne", label: ["carne", "meat", "carn", "viande", "گوشت"] },
  { key: "jamon", label: ["jamón", "jamón", "pernil", "jambon", "ژامبون"] },
  { key: "verduras", label: ["verduras", "vegetables", "verdures", "légumes", "سبزیجات"] },
  { key: "gambones", label: ["gambones", "prawns", "gambes", "crevettes", "میگو"] },
];

export const DISHES: Dish[] = [
  // Kebabs
  { id: "kubideh", section: "especiales", photo: "kubideh-2", persian: true, price: 23, badge: "top", note: "srv",
    name: ["Pincho de carne picada y arroz con azafrán (Kebab Kubideh)", "Kubideh kebab: minced beef skewer with saffron rice", "Pinxo de vedella picada amb arròs al safrà (Kebab Kubideh)", "Kebab koubideh : brochette de bœuf haché, riz au safran", "کباب کوبیده با چلو زعفرانی"],
    desc: ["250 g de ternera picada especiada, con arroz al azafrán y tomate asado.", "250 g of spiced minced beef with saffron rice and roasted tomato.", "250 g de vedella picada especiada, amb arròs al safrà i tomàquet rostit.", "250 g de bœuf haché épicé, riz au safran et tomate grillée.", "۲۵۰ گرم گوشت چرخ‌کرده‌ی گوساله با ادویه، چلو زعفرانی و گوجه‌ی کبابی."] },
  { id: "k-solom", section: "especiales", photo: "pincho-solomillo", persian: true, price: 21, note: "srv",
    name: ["Pincho de solomillo y arroz con azafrán", "Beef sirloin skewer with saffron rice (Chenjeh)", "Pinxo de filet amb arròs al safrà", "Brochette de filet de bœuf, riz au safran", "کباب چنجه‌ی فیله با چلو زعفرانی"],
    desc: ["250 g de solomillo de ternera marinado y a la brasa, con arroz al azafrán y tomate asado.", "250 g of marinated beef sirloin from the grill, with saffron rice and roasted tomato.", "250 g de filet de vedella marinat a la brasa, amb arròs al safrà i tomàquet rostit.", "250 g de filet de bœuf mariné, grillé, avec riz au safran et tomate grillée.", "۲۵۰ گرم فیله‌ی گوساله‌ی مزه‌دار شده روی آتش، با چلو زعفرانی و گوجه‌ی کبابی."] },
  { id: "k-mix", section: "especiales", photo: "carne-pollo", persian: true, price: 26, badge: "try", note: "srv",
    name: ["Pincho de carne y pollo y arroz con azafrán", "Beef and chicken skewers with saffron rice", "Pinxo de carn i pollastre amb arròs al safrà", "Brochettes bœuf et poulet, riz au safran", "کباب مخلوط گوشت و جوجه با چلو زعفرانی"],
    desc: ["200 g de pollo marinado al azafrán y 125 g de ternera picada, con arroz al azafrán y tomate asado.", "200 g of saffron-marinated chicken and 125 g of minced beef, with saffron rice and roasted tomato.", "200 g de pollastre marinat al safrà i 125 g de vedella picada, amb arròs al safrà i tomàquet rostit.", "200 g de poulet mariné au safran et 125 g de bœuf haché, riz au safran et tomate grillée.", "۲۰۰ گرم جوجه‌ی زعفرانی و ۱۲۵ گرم کوبیده، با چلو زعفرانی و گوجه‌ی کبابی."] },
  // Specials
  { id: "soltani", section: "especiales", photo: "soltani", persian: true, price: 29.5, badge: "pop", note: "srv",
    name: ["Plato Soltani, el rey de los kebabs", "Soltani plate, the king of kebabs", "Plat Soltani, el rei dels kebabs", "Assiette Soltani, le roi des kebabs", "چلوکباب سلطانی، پادشاه کباب‌ها"],
    desc: ["250 g de solomillo de ternera y 125 g de ternera picada, con arroz al azafrán y tomate asado.", "250 g of beef sirloin and 125 g of minced beef, with saffron rice and roasted tomato.", "250 g de filet de vedella i 125 g de vedella picada, amb arròs al safrà i tomàquet rostit.", "250 g de filet de bœuf et 125 g de bœuf haché, riz au safran et tomate grillée.", "۲۵۰ گرم فیله و ۱۲۵ گرم کوبیده، با چلو زعفرانی و گوجه‌ی کبابی."] },
  { id: "cordero", section: "especiales", photo: "cordero", persian: true, price: 38, badge: "pop",
    name: ["Cordero aromático y arroz al azafrán", "Aromatic lamb with saffron rice", "Xai aromàtic amb arròs al safrà", "Agneau parfumé, riz au safran", "گوشت بره‌ی معطر با چلو زعفرانی"],
    desc: ["600 g. Cordero marinado en azafrán.", "600 g of saffron-marinated lamb.", "600 g de xai marinat al safrà.", "600 g d'agneau mariné au safran.", "۶۰۰ گرم گوشت بره‌ی خوابانده در زعفران."] },
  { id: "chuleton", section: "carnes", photo: "chuleton-plato", price: 32.5,
    name: ["Chuletón", "Rib steak (chuletón)", "Costella de vedella (chuletón)", "Côte de bœuf (chuletón)", "استیک دنده (چولتون)"],
    desc: ["520 g. Con patatas fritas o ensalada.", "520 g. With fries or salad.", "520 g. Amb patates fregides o amanida.", "520 g. Avec frites ou salade.", "۵۲۰ گرم. با سیب‌زمینی سرخ‌کرده یا سالاد."] },
  // Chicken
  { id: "p-az", section: "pollo", photo: "pollo-azafran", persian: true, price: 18.9, badge: "top",
    name: ["Pollo al azafrán y arroz con azafrán", "Saffron chicken with saffron rice", "Pollastre al safrà amb arròs al safrà", "Poulet au safran, riz au safran", "مرغ زعفرانی با چلو زعفرانی"],
    desc: ["Pollo marinado en azafrán, con arroz al azafrán.", "Saffron-marinated chicken with saffron rice.", "Pollastre marinat al safrà, amb arròs al safrà.", "Poulet mariné au safran, avec riz au safran.", "مرغ خوابانده در زعفران، با چلو زعفرانی."] },
  { id: "p-pin", section: "pollo", photo: "pincho-pollo-2", persian: true, price: 19, badge: "pop", note: "srv",
    name: ["Pincho de pollo al azafrán y arroz con azafrán", "Saffron chicken skewer with saffron rice", "Pinxo de pollastre al safrà amb arròs al safrà", "Brochette de poulet au safran, riz au safran", "جوجه‌کباب زعفرانی با چلو زعفرانی"],
    desc: ["250 g de pollo marinado en azafrán, con arroz al azafrán y tomate asado.", "250 g of saffron-marinated chicken with saffron rice and roasted tomato.", "250 g de pollastre marinat al safrà amb arròs al safrà i tomàquet rostit.", "250 g de poulet mariné au safran, riz au safran et tomate grillée.", "۲۵۰ گرم جوجه‌ی زعفرانی با چلو زعفرانی و گوجه‌ی کبابی."] },
  { id: "p-cat", section: "pollo", photo: "pollo-catalana-plato", price: 18.9,
    name: ["Pollo a la catalana", "Catalan-style chicken", "Pollastre a la catalana", "Poulet à la catalane", "مرغ به سبک کاتالان"],
    desc: ["Muslo de pollo guisado al estilo catalán con ciruelas, piñones y salsa de vino, con puré de patata.", "Chicken thigh stewed the Catalan way with prunes, pine nuts and wine sauce, with mashed potato.", "Cuixa de pollastre guisada a la catalana amb prunes, pinyons i salsa de vi, amb puré de patata.", "Cuisse de poulet mijotée à la catalane, pruneaux, pignons et sauce au vin, purée de pommes de terre.", "ران مرغ پخته به سبک کاتالان با آلو، چلغوزه و سس شراب، همراه پوره‌ی سیب‌زمینی."] },
  // Tapas
  { id: "pan", section: "tapas", photo: "pan-tomate", price: 3.5, name: ["Pan con tomate", "Bread with tomato", "Pa amb tomàquet", "Pain à la tomate", "نان با گوجه"] },
  { id: "padron", section: "tapas", photo: "padron", price: 5.9, name: ["Pimientos del Padrón", "Padrón peppers", "Pebrots del Padrón", "Poivrons de Padrón", "فلفل پادرون"] },
  { id: "anchoas", section: "tapas", photo: "anchoas", price: 8.5, name: ["Anchoas con tostadas", "Anchovies with toast", "Anxoves amb torrades", "Anchois et toasts", "آنچوی با نان تست"] },
  { id: "medit", section: "tapas", photo: "mediterranea", price: 11, name: ["Mediterránea con anchoas", "Mediterranean plate with anchovies", "Mediterrània amb anxoves", "Assiette méditerranéenne aux anchois", "بشقاب مدیترانه‌ای با آنچوی"] },
  { id: "fritas", section: "tapas", photo: "patatas-fritas", price: 4, name: ["Patatas fritas", "French fries", "Patates fregides", "Frites", "سیب‌زمینی سرخ‌کرده"] },
  { id: "bravas", section: "tapas", photo: "bravas", price: 7, name: ["Patatas bravas", "Patatas bravas", "Patates braves", "Patatas bravas", "پاتاتاس براواس"] },
  { id: "champi", section: "tapas", photo: "champinones", price: 8.5, name: ["Champiñones salteados", "Sautéed mushrooms", "Xampinyons saltejats", "Champignons sautés", "قارچ تفت‌داده"] },
  { id: "croquetas", section: "tapas", photo: "croquetas", price: 2,
    name: ["Croquetas (1 u.)", "Croquettes (1 pc.)", "Croquetes (1 u.)", "Croquettes (1 pièce)", "کروکت (۱ عدد)"],
    desc: ["Carne, jamón, verduras o gambones.", "Meat, jamón, vegetables or prawns.", "Carn, pernil, verdures o gambes.", "Viande, jambon, légumes ou crevettes.", "گوشت، ژامبون، سبزیجات یا میگو."],
    options: { ask: "filling", list: FILL_CROQ } },
  { id: "alitas", section: "tapas", photo: "alitas", price: 8.9, name: ["Alitas de pollo", "Chicken wings", "Aletes de pollastre", "Ailes de poulet", "بال مرغ"],
    desc: ["Con salsa de alitas o al estilo persa con salsa de azafrán.", "Classic wing sauce, or Persian style with saffron sauce.", "Amb salsa d'aletes o a l'estil persa amb salsa de safrà.", "Sauce classique, ou à la persane avec sauce au safran.", "با سس بال یا به سبک ایرانی با سس زعفران."] },
  { id: "gyozas", section: "tapas", photo: "gyozas", price: 11, name: ["Gyozas (6 u.)", "Gyozas (6 pcs.)", "Gyozes (6 u.)", "Gyozas (6 pièces)", "گیوزا (۶ عدد)"],
    desc: ["Verduras o gambones, con salsa especial.", "Vegetables or prawns, with house sauce.", "Verdures o gambes, amb salsa especial.", "Légumes ou crevettes, sauce maison.", "سبزیجات یا میگو، با سس مخصوص."],
    options: { ask: "filling", list: [FILL_CROQ[2], FILL_CROQ[3]] } },
  { id: "queso", section: "tapas", photo: "queso", price: 15.5, name: ["Tabla de queso", "Cheese board", "Taula de formatges", "Plateau de fromages", "پلاتر پنیر"] },
  { id: "jamon", section: "tapas", photo: "jamon", price: 17, name: ["Tabla de jamón", "Jamón board", "Taula de pernil", "Plateau de jambon", "پلاتر ژامبون"] },
  // Starters
  { id: "olivie", section: "entrantes", photo: "olivie", persian: true, price: 7, badge: "pop",
    name: ["Ensalada rusa al estilo persa (Olivie)", "Persian Olivier salad (Olivieh)", "Amanida russa a l'estil persa (Olivie)", "Salade Olivier à la persane", "سالاد الویه"],
    desc: ["Con tostadas.", "With toast.", "Amb torrades.", "Avec toasts.", "با نان تست."] },
  { id: "berenjena", section: "entrantes", photo: "berenjena", persian: true, price: 9.5, badge: "top",
    name: ["Crema de berenjena al estilo persa", "Persian aubergine dip (Kashk-e bademjan)", "Crema d'albergínia a l'estil persa", "Crème d'aubergine à la persane (kashk-e bademjan)", "کشک بادمجان"],
    desc: ["Berenjena ahumada con kashk, con tostadas.", "Smoky aubergine with kashk, with toast.", "Albergínia fumada amb kashk, amb torrades.", "Aubergine fumée au kashk, avec toasts.", "بادمجان دودی با کشک، همراه نان تست."] },
  { id: "tom-mozz", section: "entrantes", photo: "tomate-mozzarella", price: 10, name: ["Tomate y mozzarella", "Tomato and mozzarella", "Tomàquet i mozzarella", "Tomate et mozzarella", "گوجه و موتزارلا"] },
  { id: "cabra", section: "entrantes", photo: "queso-cabra", price: 10, name: ["Ensalada con queso de cabra", "Goat cheese salad", "Amanida amb formatge de cabra", "Salade au chèvre", "سالاد پنیر بز"],
    desc: ["Con nueces.", "With walnuts.", "Amb nous.", "Aux noix.", "با گردو."] },
  { id: "verde", section: "entrantes", photo: "ensalada-verde", price: 8.5, name: ["Ensalada verde", "Green salad", "Amanida verda", "Salade verte", "سالاد سبز"],
    desc: ["Mezclum, aguacate, huevo, zanahoria y tomate.", "Mixed leaves, avocado, egg, carrot and tomato.", "Mesclum, alvocat, ou, pastanaga i tomàquet.", "Mesclun, avocat, œuf, carotte et tomate.", "کاهوی مخلوط، آووکادو، تخم‌مرغ، هویج و گوجه."] },
  { id: "minis", section: "entrantes", photo: "mini-burgers", price: 20.5, name: ["Mini hamburguesas con patatas", "Mini burgers with fries", "Mini hamburgueses amb patates", "Mini burgers et frites", "مینی‌برگر با سیب‌زمینی سرخ‌کرده"] },
  // Salads
  { id: "e-casa", section: "ensaladas", photo: "ens-verde-casa", price: 12, note: "sal",
    name: ["Ensalada verde de la casa", "House green salad", "Amanida verda de la casa", "Salade verte maison", "سالاد سبز مخصوص"],
    desc: ["Lechugas variadas, quinoa blanca y roja, bolitas de mozzarella, maíz, tomate cherry, remolacha, zanahoria y aceitunas.", "Mixed lettuce, white and red quinoa, mozzarella pearls, corn, cherry tomatoes, beetroot, carrot and olives.", "Enciams variats, quinoa blanca i vermella, perles de mozzarella, blat de moro, tomàquet cherry, remolatxa, pastanaga i olives.", "Salades variées, quinoa blanc et rouge, perles de mozzarella, maïs, tomates cerises, betterave, carotte et olives.", "کاهوی مخلوط، کینوای سفید و قرمز، موتزارلای گرد، ذرت، گوجه‌گیلاسی، چغندر، هویج و زیتون."] },
  { id: "e-pq", section: "ensaladas", photo: "ens-pollo-quinoa", price: 14.5, badge: "top", note: "sal",
    name: ["Ensalada de pollo con quinoa", "Chicken and quinoa salad", "Amanida de pollastre amb quinoa", "Salade de poulet au quinoa", "سالاد مرغ و کینوا"],
    desc: ["200 g de pollo marinado en azafrán a la parrilla, quinoa blanca y roja y arroz, tomate cherry, espárragos, alubias, brócoli, maíz y aceitunas.", "200 g of grilled saffron-marinated chicken, white and red quinoa and rice, cherry tomatoes, asparagus, beans, broccoli, corn and olives.", "200 g de pollastre marinat amb safrà a la graella, quinoa blanca i vermella i arròs, tomàquet cherry, espàrrecs, mongetes, bròquil, blat de moro i olives.", "200 g de poulet mariné au safran et grillé, quinoa blanc et rouge et riz, tomates cerises, asperges, haricots, brocoli, maïs et olives.", "۲۰۰ گرم جوجه‌کباب زعفرانی، کینوای سفید و قرمز و برنج، گوجه‌گیلاسی، مارچوبه، لوبیا، بروکلی، ذرت و زیتون."] },
  { id: "e-tern", section: "ensaladas", photo: "ens-ternera", price: 16.5, badge: "pop", note: "sal",
    name: ["Ensalada de ternera a la parrilla", "Grilled beef salad", "Amanida de vedella a la graella", "Salade de bœuf grillé", "سالاد استیک گوساله"],
    desc: ["150 g de steak de ternera, quinoa y arroz, tomate cherry, aceitunas, maíz, rúcula, frijoles negros y coles de Bruselas.", "150 g of beef steak, quinoa and rice, cherry tomatoes, olives, corn, rocket, black beans and Brussels sprouts.", "150 g de vedella, quinoa i arròs, tomàquet cherry, olives, blat de moro, ruca, mongetes negres i cols de Brussel·les.", "150 g de steak de bœuf, quinoa et riz, tomates cerises, olives, maïs, roquette, haricots noirs et choux de Bruxelles.", "۱۵۰ گرم استیک گوساله، کینوا و برنج، گوجه‌گیلاسی، زیتون، ذرت، روکولا، لوبیا سیاه و کلم بروکسل."] },
  { id: "e-veg", section: "ensaladas", photo: "ens-vegetal", price: 12.5, note: "sal",
    name: ["Ensalada vegetal con quinoa", "Veggie quinoa salad", "Amanida vegetal amb quinoa", "Salade végétale au quinoa", "سالاد گیاهی با کینوا"],
    desc: ["60 g de quinoa, judías negras, guisantes, maíz dulce, champiñones, tomate cherry, zanahoria, brotes y cacahuete.", "60 g of quinoa, black beans, peas, sweetcorn, mushrooms, cherry tomatoes, carrot, sprouts and peanuts.", "60 g de quinoa, mongetes negres, pèsols, blat de moro dolç, xampinyons, tomàquet cherry, pastanaga, brots i cacauets.", "60 g de quinoa, haricots noirs, petits pois, maïs doux, champignons, tomates cerises, carotte, pousses et cacahuètes.", "۶۰ گرم کینوا، لوبیا سیاه، نخودفرنگی، ذرت شیرین، قارچ، گوجه‌گیلاسی، هویج، جوانه و بادام‌زمینی."] },
  { id: "e-pm", section: "ensaladas", photo: "ens-pollo-marinado", price: 14.5, badge: "top", note: "sal",
    name: ["Ensalada de pollo al azafrán", "Saffron chicken salad", "Amanida de pollastre al safrà", "Salade de poulet au safran", "سالاد جوجه‌ی زعفرانی"],
    desc: ["200 g de pollo marinado en azafrán a la parrilla, patata asada, huevo cocido, espárragos, aceitunas negras, tomate cherry y brócoli.", "200 g of grilled saffron-marinated chicken, roast potato, boiled egg, asparagus, black olives, cherry tomatoes and broccoli.", "200 g de pollastre marinat amb safrà a la graella, patata al forn, ou bullit, espàrrecs, olives negres, tomàquet cherry i bròquil.", "200 g de poulet mariné au safran et grillé, pomme de terre rôtie, œuf dur, asperges, olives noires, tomates cerises et brocoli.", "۲۰۰ گرم جوجه‌کباب زعفرانی، سیب‌زمینی تنوری، تخم‌مرغ آب‌پز، مارچوبه، زیتون سیاه، گوجه‌گیلاسی و بروکلی."] },
  { id: "e-pqm", section: "ensaladas", photo: "ens-pollo-mozz", price: 15.5, note: "sal",
    name: ["Ensalada de pollo y quinoa con mozzarella", "Chicken, quinoa and mozzarella salad", "Amanida de pollastre i quinoa amb mozzarella", "Salade poulet, quinoa et mozzarella", "سالاد مرغ، کینوا و موتزارلا"],
    desc: ["220 g de pollo marinado en azafrán a la parrilla, tomate seco, edamame, maíz, aceitunas, quinoa, champiñones asados y mozzarella.", "220 g of grilled saffron-marinated chicken, sun-dried tomato, edamame, corn, olives, quinoa, roast mushrooms and mozzarella.", "220 g de pollastre marinat amb safrà a la graella, tomàquet sec, edamame, blat de moro, olives, quinoa, xampinyons rostits i mozzarella.", "220 g de poulet mariné au safran et grillé, tomates séchées, edamame, maïs, olives, quinoa, champignons rôtis et mozzarella.", "۲۲۰ گرم جوجه‌کباب زعفرانی، گوجه‌ی خشک، ادامامه، ذرت، زیتون، کینوا، قارچ کبابی و موتزارلا."] },
  // Meat
  { id: "burger", section: "carnes", photo: "hamburguesa", price: 25, name: ["Hamburguesa con patatas fritas", "Burger with fries", "Hamburguesa amb patates fregides", "Burger et frites", "همبرگر با سیب‌زمینی سرخ‌کرده"],
    desc: ["180 g de solomillo de ternera.", "180 g of beef sirloin.", "180 g de filet de vedella.", "180 g de filet de bœuf.", "۱۸۰ گرم فیله‌ی گوساله."] },
  { id: "tartar", section: "carnes", photo: "tartar-tuetano", price: 25, name: ["Steak tartar sobre tuétano", "Steak tartare on bone marrow", "Steak tàrtar sobre moll d'os", "Tartare de bœuf sur os à moelle", "استیک تارتار روی مغز استخوان"],
    desc: ["Tartar de ternera sobre tuétano asado.", "Beef tartare on roasted bone marrow.", "Tàrtar de vedella sobre moll d'os rostit.", "Tartare de bœuf sur os à moelle rôti.", "تارتار گوساله روی مغز استخوان برشته."] },
  { id: "solom", section: "carnes", photo: "solomillo-plato", price: 27, badge: "meat", name: ["Solomillo con salsa de pimienta", "Beef sirloin with pepper sauce", "Filet amb salsa de pebre", "Filet de bœuf, sauce au poivre", "فیله‌ی گوساله با سس فلفل"],
    desc: ["Con patatas fritas o ensalada.", "With fries or salad.", "Amb patates fregides o amanida.", "Avec frites ou salade.", "با سیب‌زمینی سرخ‌کرده یا سالاد."] },
  // Fish
  { id: "salmon", section: "pescados", photo: "tartar-salmon", price: 15.9, badge: "try", name: ["Tartar de salmón con aguacate", "Salmon tartare with avocado", "Tàrtar de salmó amb alvocat", "Tartare de saumon à l'avocat", "تارتار سالمون با آووکادو"],
    desc: ["Salmón fresco y aguacate.", "Fresh salmon and avocado.", "Salmó fresc i alvocat.", "Saumon frais et avocat.", "سالمون تازه و آووکادو."] },
  { id: "atun", section: "pescados", photo: "tartar-atun", price: 19.9, name: ["Tartar de atún fresco", "Fresh tuna tartare", "Tàrtar de tonyina fresca", "Tartare de thon frais", "تارتار ماهی تن تازه"],
    desc: ["Atún fresco cortado a cuchillo.", "Fresh tuna, cut by hand.", "Tonyina fresca tallada a ganivet.", "Thon frais coupé au couteau.", "ماهی تن تازه، خردشده با چاقو."] },
  { id: "pdia", section: "pescados", photo: "pescado-dia", price: 17.5, badge: "top", name: ["Pescado del día", "Fish of the day", "Peix del dia", "Poisson du jour", "ماهی روز"],
    desc: ["Con patatas fritas o ensalada.", "With fries or salad.", "Amb patates fregides o amanida.", "Avec frites ou salade.", "با سیب‌زمینی سرخ‌کرده یا سالاد."] },
  // Seafood
  { id: "paella", section: "mariscos", photo: "paella", price: 16, badge: "pop",
    name: ["Paella de marisco", "Seafood paella", "Paella de marisc", "Paella aux fruits de mer", "پائلای غذاهای دریایی"],
    desc: ["Arroz con marisco y azafrán. Para 1 persona (16 €) o para 2 (28,90 €).", "Seafood rice made with saffron. For 1 person (€16) or for 2 (€28.90).", "Arròs amb marisc i safrà. Per a 1 persona (16 €) o per a 2 (28,90 €).", "Riz aux fruits de mer et au safran. Pour 1 personne (16 €) ou pour 2 (28,90 €).", "برنج با غذاهای دریایی و زعفران. برای ۱ نفر (۱۶ یورو) یا ۲ نفر (۲۸٫۹۰ یورو)."],
    options: { ask: "size", list: [
      { key: "1", label: ["1 persona", "1 person", "1 persona", "1 personne", "۱ نفر"], price: 16 },
      { key: "2", label: ["2 personas", "2 people", "2 persones", "2 personnes", "۲ نفر"], price: 28.9 },
    ] } },
  { id: "fish", section: "pescados", photo: "fish-and-chips", price: 18.8, name: same("Fish & chips"),
    desc: ["Con salsa tártara.", "With tartare sauce.", "Amb salsa tàrtara.", "Avec sauce tartare.", "با سس تارتار."] },
  { id: "gambones", section: "mariscos", photo: "gambones", price: 26.9, name: ["Gambones a la plancha", "Grilled king prawns", "Gambes a la planxa", "Gambas à la plancha", "میگوی درشت کبابی"] },
  // Persian sides
  { id: "mast", section: "postres", sub: "sides", persian: true, price: 2.5, name: ["Yogur persa (mast)", "Persian yogurt (mast)", "Iogurt persa (mast)", "Yaourt persan (mast)", "ماست"] },
  { id: "mast-khiar", section: "postres", sub: "sides", persian: true, price: 3, name: ["Yogur con pepino (mast-o-khiar)", "Yogurt with cucumber (mast-o-khiar)", "Iogurt amb cogombre (mast-o-khiar)", "Yaourt au concombre (mast-o-khiar)", "ماست و خیار"] },
  { id: "mast-bademjan", section: "postres", sub: "sides", persian: true, price: 3, name: ["Yogur con berenjena (mast-o-bademjan)", "Yogurt with aubergine (mast-o-bademjan)", "Iogurt amb albergínia (mast-o-bademjan)", "Yaourt à l'aubergine (mast-o-bademjan)", "ماست بادمجان"] },
  { id: "shirazi", section: "postres", sub: "sides", persian: true, price: 3, name: ["Ensalada Shirazi", "Shirazi salad", "Amanida Shirazi", "Salade shirazi", "سالاد شیرازی"],
    desc: ["Tomate, pepino y cebolla picados, con limón.", "Chopped tomato, cucumber and onion with lemon.", "Tomàquet, cogombre i ceba tallats, amb llimona.", "Tomate, concombre et oignon hachés, au citron.", "گوجه، خیار و پیاز خردشده با آب‌لیمو."] },
  { id: "torshi-felfel", section: "postres", sub: "sides", persian: true, price: 3, name: ["Pimientos encurtidos (torshi)", "Pickled peppers (torshi)", "Pebrots en vinagre (torshi)", "Piments marinés (torshi)", "ترشی فلفل"] },
  { id: "sir-torshi", section: "postres", sub: "sides", persian: true, price: 5, name: ["Ajo encurtido (sir torshi)", "Pickled garlic (sir torshi)", "All en vinagre (sir torshi)", "Ail mariné (sir torshi)", "سیرترشی"] },
  // Desserts
  { id: "mousse", section: "postres", sub: "desserts", price: 6.5, name: ["Mousse de chocolate", "Chocolate mousse", "Mousse de xocolata", "Mousse au chocolat", "موس شکلات"],
    desc: ["Con frutos secos.", "With nuts.", "Amb fruits secs.", "Aux fruits secs.", "با مغزها."] },
  { id: "tarta", section: "postres", sub: "desserts", price: 5.5, name: ["Tarta de queso", "Cheesecake", "Pastís de formatge", "Cheesecake", "چیزکیک"],
    desc: ["Casera.", "Homemade.", "Casolà.", "Fait maison.", "خانگی."] },
  { id: "crema", section: "postres", sub: "desserts", price: 5, name: ["Crema catalana", "Crema catalana", "Crema catalana", "Crème catalane", "کرم کاتالان"],
    desc: ["Crema con azúcar caramelizado.", "Custard with caramelised sugar.", "Crema amb sucre cremat.", "Crème au sucre caramélisé.", "کرم با شکر کاراملی."] },
  { id: "bizcocho", section: "postres", sub: "desserts", price: 4.5, name: ["Bizcocho", "Sponge cake", "Pa de pessic", "Gâteau moelleux", "کیک اسفنجی"],
    desc: ["Con naranjas confitadas.", "With candied oranges.", "Amb taronges confitades.", "Aux oranges confites.", "با پرتقال شکرپوش."] },
];

// ---------- Drinks ----------
export const DRINK_SECTIONS: { id: string; name: L }[] = [
  { id: "refrescos", name: ["Refrescos y aguas", "Soft drinks & water", "Refrescos i aigües", "Sodas et eaux", "نوشابه و آب"] },
  { id: "cervezas", name: ["Cervezas", "Beers", "Cerveses", "Bières", "آبجو"] },
  { id: "vinos", name: ["Vinos", "Wines", "Vins", "Vins", "شراب"] },
  { id: "cavas", name: ["Espumosos y cavas", "Sparkling & cava", "Escumosos i caves", "Vins effervescents et cavas", "شراب گازدار و کاوا"] },
  { id: "cocteles", name: ["Cócteles", "Cocktails", "Còctels", "Cocktails", "کوکتل"] },
  { id: "sangrias", name: ["Sangrías y vermuts", "Sangria & vermouth", "Sangries i vermuts", "Sangrias et vermouths", "سانگریا و ورموت"] },
  { id: "copas", name: ["Copas y destilados", "Spirits", "Copes i destil·lats", "Spiritueux", "نوشیدنی‌های قوی"] },
  { id: "cafe", name: ["Café y té", "Coffee & tea", "Cafè i te", "Café et thé", "قهوه و چای"] },
];
export const DRINK_GROUPS: Record<string, L> = {
  tintos: ["Tintos", "Red", "Negres", "Rouges", "قرمز"],
  blancos: ["Blancos", "White", "Blancs", "Blancs", "سفید"],
  rosados: ["Rosados", "Rosé", "Rosats", "Rosés", "رزه"],
  sang: ["Sangrías y tintos de verano", "Sangria & tinto de verano", "Sangries i tintos d'estiu", "Sangrias et tinto de verano", "سانگریا و تینتو د ورانو"],
  verm: ["Vermuts y aperitivos", "Vermouth & aperitifs", "Vermuts i aperitius", "Vermouths et apéritifs", "ورموت و پیش‌نوشیدنی"],
  casa: ["De la casa", "House drinks", "De la casa", "De la maison", "نوشیدنی خانه"],
  gin: same("Gin"), ron: ["Ron", "Rum", "Rom", "Rhum", "رام"], whisky: ["Whisky y bourbon", "Whisky & bourbon", "Whisky i bourbon", "Whisky et bourbon", "ویسکی و بوربن"],
  vodka: ["Vodka", "Vodka", "Vodka", "Vodka", "ودکا"], tequila: ["Tequila", "Tequila", "Tequila", "Tequila", "تکیلا"],
  brandy: ["Brandy y coñac", "Brandy & cognac", "Brandi i conyac", "Brandy et cognac", "براندی و کنیاک"],
  licores: ["Licores", "Liqueurs", "Licors", "Liqueurs", "لیکور"],
  cafes: ["Café", "Coffee", "Cafè", "Café", "قهوه"], tes: ["Té e infusiones", "Tea & infusions", "Te i infusions", "Thés et infusions", "چای و دمنوش"],
};
const SIZES: Record<string, [L, L]> = {
  cj: [["Caña", "Small", "Canya", "Petite", "کوچک"], ["Jarra", "Large", "Gerra", "Grande", "بزرگ"]],
  cb: [["Copa", "Glass", "Copa", "Verre", "گیلاس"], ["Botella", "Bottle", "Ampolla", "Bouteille", "بطری"]],
  cc: [["Chupito", "Shot", "Xopet", "Shot", "شات"], ["Copa", "Glass", "Copa", "Verre", "گیلاس"]],
  cja: [["Copa", "Glass", "Copa", "Verre", "گیلاس"], ["Jarra", "Jug", "Gerra", "Pichet", "پارچ"]],
};
const HOUSE: L = ["Nuestra selección", "Our selection", "La nostra selecció", "Notre sélection", "انتخاب ما"];

export type Drink = { id: string; section: string; group?: string; name: L; desc?: L; price: number; sizes?: Option[] };
type Row = [string, string, string, string | L, (string | L)?, number?, string?, number?, number?];
const R: Row[] = [
  ["cocacola", "refrescos", "", "Coca-Cola", "", 3], ["fanta", "refrescos", "", "Fanta", "", 3], ["aquarius", "refrescos", "", "Aquarius", "", 3],
  ["zumo-naranja", "refrescos", "", ["Zumo de naranja", "Orange juice", "Suc de taronja", "Jus d'orange", "آب پرتقال"], "", 2.8],
  ["zumo-melocoton", "refrescos", "", ["Zumo de melocotón", "Peach juice", "Suc de préssec", "Jus de pêche", "آب هلو"], "", 2.8],
  ["zumo-pina", "refrescos", "", ["Zumo de piña", "Pineapple juice", "Suc de pinya", "Jus d'ananas", "آب آناناس"], "", 2.8],
  ["fuze", "refrescos", "", "Fuze Tea Limón", "", 3],
  ["tonica", "refrescos", "", ["Tónica 200 ml", "Tonic water 200 ml", "Tònica 200 ml", "Tonic 200 ml", "تونیک ۲۰۰ میلی‌لیتر"], "", 2.6],
  ["agua", "refrescos", "", ["Agua 500 ml, vidrio", "Still water 500 ml", "Aigua 500 ml, vidre", "Eau plate 500 ml", "آب ۵۰۰ میلی‌لیتر"], "", 2.5],
  ["aquabona", "refrescos", "", ["AquaBona con gas 500 ml", "AquaBona sparkling 500 ml", "AquaBona amb gas 500 ml", "AquaBona gazeuse 500 ml", "آب گازدار آکوابونا ۵۰۰ میلی‌لیتر"], "", 2.6],
  ["estrella", "cervezas", "", "Estrella Damm", ["También sin alcohol", "Also alcohol-free", "També sense alcohol", "Existe aussi sans alcool", "نسخه‌ی بدون الکل هم داریم"], 0, "cj", 2.9, 4.3],
  ["galicia", "cervezas", "", "Estrella Galicia", "", 0, "cj", 2.9, 4.3],
  ["1906", "cervezas", "", "1906", "", 0, "cj", 3.4, 5.5],
  ["clara", "cervezas", "", "Clara", ["Cerveza con limón", "Beer with lemon soda", "Cervesa amb llimona", "Bière au citron", "آبجو با لیموناد"], 0, "cj", 3, 4.3],
  ["damana", "vinos", "tintos", "Damana 5", "Ribera del Duero · Tempranillo", 0, "cb", 3.8, 20],
  ["santes", "vinos", "tintos", "Santes", "Montsant · Garnacha", 0, "cb", 3.8, 20],
  ["lacort", "vinos", "tintos", "Marqués Lacort", "Rioja · Tempranillo", 0, "cb", 3.8, 19],
  ["trufa", "vinos", "tintos", "Trufa Negre", "Terra Alta · Cabernet", 0, "cb", 3.8, 19],
  ["tinto-casa", "vinos", "tintos", ["Tinto de la casa", "House red", "Negre de la casa", "Rouge maison", "شراب قرمز خانه"], HOUSE, 0, "cb", 3, 14],
  ["winner", "vinos", "blancos", "And the Winner Is", "Penedès · Macabeo", 0, "cb", 3.8, 20],
  ["villanueva", "vinos", "blancos", "Villanueva Albariño", "Rías Baixas · Albariño", 0, "cb", 3.8, 20],
  ["armonia", "vinos", "blancos", "Armonía", "Costers del Segre · Chardonnay", 0, "cb", 3.8, 19],
  ["tallo", "vinos", "blancos", "Tallo de Diamante", "Rioja · Viura", 0, "cb", 3.8, 19],
  ["blanco-casa", "vinos", "blancos", ["Blanco de la casa", "House white", "Blanc de la casa", "Blanc maison", "شراب سفید خانه"], HOUSE, 0, "cb", 3, 14],
  ["algons", "vinos", "rosados", "Algons Rosa", "Terra Alta · Garnacha", 0, "cb", 3.5, 15],
  ["cresta", "vinos", "rosados", "Cresta Rosa", "Penedès · Tempranillo", 0, "cb", 3.5, 14],
  ["rosado-casa", "vinos", "rosados", ["Rosado de la casa", "House rosé", "Rosat de la casa", "Rosé maison", "شراب رزه‌ی خانه"], HOUSE, 0, "cb", 3, 14],
  ["lulinet", "cavas", "", "Lulinet", ["Corpinnat · brut, seco y complejo", "Corpinnat · brut, dry and complex", "Corpinnat · brut, sec i complex", "Corpinnat · brut, sec et complexe", "کورپینات · بروت، خشک و پیچیده"], 0, "cb", 4.5, 35],
  ["extremarium", "cavas", "", "Cava Brut Extremarium", ["Brut, fresco", "Brut, fresh", "Brut, fresc", "Brut, frais", "بروت، تازه"], 0, "cb", 3.8, 25],
  ["codorniu", "cavas", "", "Cava Codorníu Rosado", ["Afrutado", "Fruity", "Afruitat", "Fruité", "میوه‌ای"], 0, "cb", 3.8, 17],
  ["castell", "cavas", "", "Cava Castell d'Or", ["Seco, fresco", "Dry, fresh", "Sec, fresc", "Sec, frais", "خشک، تازه"], 0, "cb", 3.8, 17],
  ["girardi", "cavas", "", "Girardi", ["Espumoso de la casa", "House sparkling", "Escumós de la casa", "Effervescent maison", "گازدار خانه"], 0, "cb", 3.7, 15],
  ["brisa", "cavas", "", "Brisa Pescador", ["Espumoso fresco", "Fresh sparkling", "Escumós fresc", "Effervescent frais", "گازدار تازه"], 0, "cb", 3.8, 16],
  ["oldfashioned", "cocteles", "", "Old Fashioned", ["Bourbon, sirope y Angostura, piel de naranja", "Bourbon, syrup and Angostura, orange peel", "Bourbon, xarop i Angostura, pell de taronja", "Bourbon, sirop et Angostura, zeste d'orange", "بوربن، شربت و آنگوستورا، پوست پرتقال"], 11],
  ["drymartini", "cocteles", "", "Dry Martini", ["Ginebra y vermut seco", "Gin and dry vermouth", "Ginebra i vermut sec", "Gin et vermouth sec", "جین و ورموت خشک"], 10.5],
  ["dirtymartini", "cocteles", "", "Dirty Martini", ["Ginebra o vodka, vermut seco y salmuera de aceituna", "Gin or vodka, dry vermouth and olive brine", "Ginebra o vodka, vermut sec i salmorra d'oliva", "Gin ou vodka, vermouth sec et saumure d'olive", "جین یا ودکا، ورموت خشک و آب زیتون"], 10.5],
  ["cosmo", "cocteles", "", "Cosmopolitan", ["Vodka, triple seco, arándano y lima", "Vodka, triple sec, cranberry and lime", "Vodka, triple sec, nabiu i llima", "Vodka, triple sec, cranberry et citron vert", "ودکا، تریپل‌سک، کرن‌بری و لیموترش"], 10.5],
  ["negroni", "cocteles", "", "Negroni", ["Ginebra, Campari y vermut rojo", "Gin, Campari and red vermouth", "Ginebra, Campari i vermut vermell", "Gin, Campari et vermouth rouge", "جین، کامپاری و ورموت قرمز"], 10.5],
  ["margarita", "cocteles", "", "Margarita", ["Tequila blanco, Cointreau y lima", "Blanco tequila, Cointreau and lime", "Tequila blanc, Cointreau i llima", "Tequila blanco, Cointreau et citron vert", "تکیلا، کوانترو و لیموترش"], 10.5],
  ["mojito", "cocteles", "", "Mojito", ["Ron blanco, menta, lima, azúcar y soda", "White rum, mint, lime, sugar and soda", "Rom blanc, menta, llima, sucre i soda", "Rhum blanc, menthe, citron vert, sucre et soda", "رام سفید، نعناع، لیموترش، شکر و سودا"], 10.5],
  ["espresso-m", "cocteles", "", "Espresso Martini", ["Vodka, espresso y licor de café", "Vodka, espresso and coffee liqueur", "Vodka, espresso i licor de cafè", "Vodka, espresso et liqueur de café", "ودکا، اسپرسو و لیکور قهوه"], 11],
  ["spritz", "cocteles", "", "Aperol Spritz", ["Prosecco, Aperol y soda", "Prosecco, Aperol and soda", "Prosecco, Aperol i soda", "Prosecco, Aperol et soda", "پروسکو، آپرول و سودا"], 10.5],
  ["gintonic", "cocteles", "", "Gin & Tonic", ["Ginebra premium, tónica y cítricos", "Premium gin, tonic and citrus", "Ginebra prèmium, tònica i cítrics", "Gin premium, tonic et agrumes", "جین ممتاز، تونیک و مرکبات"], 10.5],
  ["sangria", "sangrias", "sang", ["Sangría de vino tinto", "Red wine sangria", "Sangria de vi negre", "Sangria au vin rouge", "سانگریای شراب قرمز"], ["Con frutas y especias", "With fruit and spices", "Amb fruites i espècies", "Aux fruits et épices", "با میوه و ادویه"], 0, "cja", 5, 18.5],
  ["sangria-cava", "sangrias", "sang", ["Sangría de cava", "Cava sangria", "Sangria de cava", "Sangria au cava", "سانگریای کاوا"], ["Con cítricos y frutas", "With citrus and fruit", "Amb cítrics i fruites", "Aux agrumes et fruits", "با مرکبات و میوه"], 0, "cja", 6, 21],
  ["tinto-verano", "sangrias", "sang", "Tinto de verano", ["Vino tinto con gaseosa de limón", "Red wine with lemon soda", "Vi negre amb gasosa de llimona", "Vin rouge et limonade", "شراب قرمز با لیموناد"], 0, "cja", 5, 18.5],
  ["vermut-casa", "sangrias", "verm", ["Vermut de la casa", "House vermouth", "Vermut de la casa", "Vermouth maison", "ورموت خانه"], "", 4.5],
  ["vermut-res", "sangrias", "verm", ["Vermut reservado", "Reserve vermouth", "Vermut reservat", "Vermouth réserve", "ورموت ممتاز"], "", 5.9],
  ["martini", "sangrias", "verm", "Martini", "", 4.5], ["aperol", "sangrias", "verm", "Aperol", "", 4.5],
  ["roncola", "copas", "casa", ["Ron con cola", "Rum and cola", "Rom amb cola", "Rhum-cola", "رام و کولا"], "", 10.5],
  ["martinitonic", "copas", "casa", "Martini & Tonic", "", 10.5],
  ["bombay", "copas", "gin", "Bombay Original", "", 7], ["beefeater", "copas", "gin", "Beefeater", "", 7], ["sapphire", "copas", "gin", "Bombay Sapphire", "", 10], ["tanqueray", "copas", "gin", "Tanqueray", "", 10],
  ["bacardi", "copas", "ron", "Bacardí", "", 8], ["pypol", "copas", "ron", "Pypol Dorado", "", 8], ["barcelo", "copas", "ron", "Barceló Añejo", "", 9.5],
  ["jb", "copas", "whisky", "J&B", "", 8], ["ballantines", "copas", "whisky", "Ballantine's", "", 8], ["redlabel", "copas", "whisky", "J. W. Red Label", "", 8.5], ["jack", "copas", "whisky", "Jack Daniel's", "", 9.5], ["blacklabel", "copas", "whisky", "J. W. Black Label", "", 11.5],
  ["absolut", "copas", "vodka", "Absolut", "", 11], ["beluga", "copas", "vodka", "Beluga Noble", "", 14], ["belvedere", "copas", "vodka", "Belvedere", "", 14], ["cavalli", "copas", "vodka", "Roberto Cavalli", "", 15], ["greygoose", "copas", "vodka", "Grey Goose", "", 16],
  ["sombrero", "copas", "tequila", "Sombrero Mexicano", "", 0, "cc", 3, 5], ["olmeca", "copas", "tequila", "Olmeca Reposado", "", 0, "cc", 4, 9],
  ["hennessy", "copas", "brandy", "Hennessy", "", 10], ["lepanto", "copas", "brandy", "Lepanto 12 años", "", 14], ["cles", "copas", "brandy", "Clés des Ducs V.S.O.P.", "", 14],
  ["jager", "copas", "licores", "Jägermeister", "", 0, "cc", 4, 7],
  ["hierbas", "copas", "licores", ["Licor de hierbas", "Herb liqueur", "Licor d'herbes", "Liqueur d'herbes", "لیکور گیاهی"], "", 0, "cc", 4, 7],
  ["licorcafe", "copas", "licores", ["Licor de café", "Coffee liqueur", "Licor de cafè", "Liqueur de café", "لیکور قهوه"], "", 0, "cc", 4, 7],
  ["cremalicor", "copas", "licores", ["Crema de licor", "Cream liqueur", "Crema de licor", "Crème de liqueur", "لیکور خامه‌ای"], "", 0, "cc", 4, 7],
  ["baileys", "copas", "licores", "Baileys", ["Crema de whisky irlandés", "Irish cream", "Crema de whisky irlandès", "Crème de whisky irlandais", "خامه‌ی ویسکی ایرلندی"], 5],
  ["chupito", "copas", "licores", ["Chupito de destilados", "Spirit shot", "Xopet de destil·lats", "Shot de spiritueux", "شات"], ["A elegir, pregunta al camarero", "Your choice, ask your waiter", "A triar, pregunta al cambrer", "Au choix, demandez au serveur", "به انتخاب شما، از گارسون بپرسید"], 5],
  ["solo", "cafe", "cafes", ["Café solo", "Espresso", "Cafè sol", "Espresso", "اسپرسو"], "", 1.6],
  ["doble", "cafe", "cafes", ["Doble café solo", "Double espresso", "Cafè sol doble", "Double espresso", "اسپرسو دبل"], "", 1.9],
  ["cortado", "cafe", "cafes", ["Cortado", "Cortado", "Tallat", "Cortado", "کورتادو"], "", 1.7],
  ["conleche", "cafe", "cafes", ["Café con leche", "Coffee with milk", "Cafè amb llet", "Café au lait", "قهوه با شیر"], "", 1.9],
  ["americano", "cafe", "cafes", ["Americano", "Americano", "Americano", "Americano", "آمریکانو"], "", 1.7],
  ["capuchino", "cafe", "cafes", ["Capuchino", "Cappuccino", "Caputxino", "Cappuccino", "کاپوچینو"], "", 2.5],
  ["flatwhite", "cafe", "cafes", ["Flat white", "Flat white", "Flat white", "Flat white", "فلت وایت"], "", 3],
  ["mocca", "cafe", "cafes", ["Mocca", "Mocha", "Mocca", "Moka", "موکا"], "", 3.4],
  ["carajillo", "cafe", "cafes", "Carajillo", ["Café con un toque de licor", "Coffee with a dash of liqueur", "Cafè amb un toc de licor", "Café avec une touche de liqueur", "قهوه با کمی لیکور"], 3],
  ["te-taza", "cafe", "tes", ["Té en taza", "Tea, cup", "Te en tassa", "Thé, tasse", "چای، فنجان"], ["Frutos del bosque, manzanilla, negro, rojo o verde", "Forest fruits, chamomile, black, red or green", "Fruits del bosc, camamilla, negre, vermell o verd", "Fruits rouges, camomille, noir, rouge ou vert", "میوه‌های جنگلی، بابونه، سیاه، قرمز یا سبز"], 2.5],
  ["te-tetera", "cafe", "tes", ["Té en tetera", "Tea, pot", "Te en tetera", "Thé, théière", "چای، قوری"], ["Para compartir", "To share", "Per compartir", "À partager", "برای چند نفر"], 4],
];
const asL = (v: string | L | undefined): L | undefined => (!v ? undefined : typeof v === "string" ? same(v) : v);
export const DRINKS: Drink[] = R.map(([id, section, group, name, desc, price, sz, p1, p2]) => ({
  id, section, group: group || undefined, name: asL(name)!, desc: asL(desc),
  price: sz ? p1! : price!,
  sizes: sz ? SIZES[sz].map((label, i) => ({ key: String(i), label, price: i ? p2 : p1 })) : undefined,
}));

export const dishById = (id: string) => DISHES.find((d) => d.id === id);
export const dishPhoto = (photo?: string) => (photo ? `/img/dishes/${photo}.jpg` : undefined);

const fmt: Record<Locale, Intl.NumberFormat> = {
  es: new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }),
  en: new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" }),
  ca: new Intl.NumberFormat("ca-ES", { style: "currency", currency: "EUR" }),
  fr: new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }),
  fa: new Intl.NumberFormat("fa-IR", { style: "currency", currency: "EUR" }),
};
export const price = (n: number, locale: Locale) => fmt[locale].format(n);
