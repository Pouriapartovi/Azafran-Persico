import type { Locale } from "./config";

// Cookie banner, footer links and the cookie and privacy policies, in every language.
// {owner}, {nif}, {email} and {address} are filled from site.legal and site.address.

type Section = { h: string; p: string[] };
type Row = [name: string, who: string, purpose: string, lasts: string, kind: string];

type Legal = {
  banner: { title: string; text: string; accept: string; reject: string; policy: string; after: string };
  footer: { settings: string; cookies: string; privacy: string };
  cookies: { title: string; description: string; updated: string; intro: string; tableHead: Row; rows: Row[]; sections: Section[]; change: string };
  privacy: { title: string; description: string; updated: string; sections: Section[] };
  pending: string;
};

const updated = { es: "Última actualización: 23 de diciembre de 2026", en: "Last updated: 23 December 2026", ca: "Darrera actualització: 23 de desembre de 2026", fr: "Dernière mise à jour : 23 décembre 2026", fa: "آخرین به‌روزرسانی: ۲۳ دسامبر ۲۰۲۶" };

export const legal: Record<Locale, Legal> = {
  es: {
    banner: {
      title: "Cookies",
      text: "Utilizamos cookies propias y de terceros para el correcto funcionamiento de la web y, con tu consentimiento, para medir y mejorar el rendimiento de nuestra publicidad. Puedes aceptarlas o rechazarlas. Más información en nuestra",
      accept: "Aceptar",
      reject: "Rechazar",
      policy: "Política de cookies",
      after: ".",
    },
    footer: { settings: "Cookies", cookies: "Política de cookies", privacy: "Privacidad" },
    cookies: {
      title: "Política de cookies",
      description: "Qué cookies y qué almacenamiento usa la web de Azafrán Pérsico y cómo cambiar tu elección.",
      updated: updated.es,
      intro: "Esta web usa muy pocas cookies. Las de Google Ads solo se activan si pulsas «Aceptar» en el aviso. Si pulsas «Rechazar», no se carga nada de Google Ads. No hacemos remarketing ni usamos Google Analytics.",
      tableHead: ["Nombre", "De quién", "Para qué", "Duración", "Tipo"],
      rows: [
        ["NEXT_LOCALE", "Azafrán Pérsico", "Recordar el idioma que eliges.", "12 meses", "Necesaria (cookie)"],
        ["azafran-consent-v1", "Azafrán Pérsico", "Recordar si aceptaste o rechazaste las cookies.", "12 meses", "Necesario (almacenamiento del navegador)"],
        ["azafran-order-v1", "Azafrán Pérsico", "Guardar los platos que apuntas en la carta. No sale de tu navegador.", "Hasta que lo borres", "Funcional (almacenamiento del navegador)"],
        ["_gcl_au, _gcl_aw, _gcl_gs", "Google Ads (Google Ireland Limited), tercero", "Saber si una visita que llega desde un anuncio nos escribe por WhatsApp, nos llama, pide cómo llegar o envía una reserva.", "90 días", "Publicidad, solo si aceptas"],
      ],
      sections: [
        { h: "Cookies de terceros: Google Ads", p: ["El único tercero que instala cookies en esta web, si das tu consentimiento, es Google Ads (Google Ireland Limited). Sus cookies (_gcl_au, _gcl_aw, _gcl_gs) duran como máximo 90 días.", "Usamos Google Ads solo para medir conversiones: cuántas personas que vienen de un anuncio nos contactan. No hacemos remarketing ni anuncios personalizados, y no usamos Google Analytics. A Google solo le llega qué acción se hizo (por ejemplo, «clic en WhatsApp»), nunca tu nombre, tu teléfono ni lo que escribes en el formulario.", "Google también puede usar cookies en sus propios dominios. Lo explica en policies.google.com/technologies/cookies."] },
        { h: "Estadísticas de Vercel", p: ["Contamos visitas y clics de forma agregada con Vercel Web Analytics. No usa cookies ni te identifica."] },
        { h: "Mapa de Google", p: ["Las páginas de inicio y de contacto muestran un mapa de Google Maps. Al cargarse, Google puede guardar sus propias cookies y recibir tu dirección IP. Si lo prefieres, usa el enlace «Cómo llegar» en lugar del mapa."] },
      ],
      change: "Puedes cambiar tu elección cuando quieras con el botón «Cookies» del pie de página. Si retiras el consentimiento, borramos las cookies _gcl de esta web y dejamos de enviar datos a Google Ads.",
    },
    privacy: {
      title: "Política de privacidad",
      description: "Quién trata tus datos en la web de Azafrán Pérsico, para qué y cuáles son tus derechos.",
      updated: updated.es,
      sections: [
        { h: "Responsable", p: ["{owner}, NIF {nif}. {address}. Correo: {email}. Teléfono: 627 99 85 68."] },
        { h: "Qué datos tratamos", p: ["Si nos pides mesa con el formulario: nombre, teléfono, fecha, hora, número de personas y lo que escribas en notas. Ese mensaje se abre en tu WhatsApp para que nos lo envíes, y una copia llega a nuestro servidor para no perder la reserva.", "Si nos escribes por WhatsApp o nos llamas: los datos que nos des en esa conversación.", "Si aceptas las cookies de Google Ads: datos de navegación ligados a la acción que haces en la web (ver la política de cookies)."] },
        { h: "Para qué y con qué base", p: ["Gestionar tu reserva o tu consulta: lo necesitamos para atender lo que nos pides (art. 6.1.b RGPD).", "Medir nuestros anuncios: solo con tu consentimiento (art. 6.1.a RGPD), que puedes retirar cuando quieras."] },
        { h: "Cuánto tiempo", p: ["Los datos de una reserva, el tiempo necesario para gestionarla y atender cualquier consulta posterior. Las cookies de Google Ads, 90 días como máximo."] },
        { h: "Quién más los ve", p: ["WhatsApp (Meta), cuando tú nos envías el mensaje. Vercel, que aloja la web. Google, si aceptas sus cookies. Algunos de estos servicios pueden tratar datos fuera de la UE, con las garantías que exige el RGPD (como el Marco de Privacidad de Datos UE-EE. UU.). No vendemos tus datos."] },
        { h: "Tus derechos", p: ["Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a {email}. Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es)."] },
      ],
    },
    pending: "PENDIENTE",
  },
  en: {
    banner: {
      title: "Cookies",
      text: "We use our own and third-party cookies to make this website work properly and, with your consent, to measure and improve the performance of our advertising. You can accept or reject them. Learn more in our",
      accept: "Accept",
      reject: "Reject",
      policy: "Cookie Policy",
      after: ".",
    },
    footer: { settings: "Cookies", cookies: "Cookie policy", privacy: "Privacy" },
    cookies: {
      title: "Cookie policy",
      description: "Which cookies and browser storage the Azafrán Pérsico website uses, and how to change your choice.",
      updated: updated.en,
      intro: "This website uses very few cookies. The Google Ads ones only switch on if you press \"Accept\" in the notice. If you press \"Reject\", nothing from Google Ads is loaded. We don't do remarketing and we don't use Google Analytics.",
      tableHead: ["Name", "Set by", "What for", "Lasts", "Type"],
      rows: [
        ["NEXT_LOCALE", "Azafrán Pérsico", "Remembers the language you pick.", "12 months", "Necessary (cookie)"],
        ["azafran-consent-v1", "Azafrán Pérsico", "Remembers whether you accepted or rejected cookies.", "12 months", "Necessary (browser storage)"],
        ["azafran-order-v1", "Azafrán Pérsico", "Keeps the dishes you note down on the menu. It never leaves your browser.", "Until you delete it", "Functional (browser storage)"],
        ["_gcl_au, _gcl_aw, _gcl_gs", "Google Ads (Google Ireland Limited), third party", "Shows whether a visit from one of our ads messages us on WhatsApp, calls, asks for directions or sends a booking.", "90 days", "Advertising, only if you accept"],
      ],
      sections: [
        { h: "Third-party cookies: Google Ads", p: ["The only third party that sets cookies on this website, if you consent, is Google Ads (Google Ireland Limited). Its cookies (_gcl_au, _gcl_aw, _gcl_gs) last up to 90 days.", "We use Google Ads only to measure conversions: how many people who come from an ad get in touch. No remarketing, no personalised ads, no Google Analytics. Google only receives which action happened (for example \"WhatsApp click\"), never your name, your phone number or anything you type in the form.", "Google may also use cookies on its own domains. It explains them at policies.google.com/technologies/cookies."] },
        { h: "Vercel statistics", p: ["We count visits and clicks in aggregate with Vercel Web Analytics. It uses no cookies and does not identify you."] },
        { h: "Google map", p: ["The home and contact pages show a Google Maps map. When it loads, Google may set its own cookies and receive your IP address. If you prefer, use the \"Directions\" link instead of the map."] },
      ],
      change: "You can change your choice at any time with the \"Cookies\" button in the footer. If you withdraw consent, we delete the _gcl cookies on this site and stop sending data to Google Ads.",
    },
    privacy: {
      title: "Privacy policy",
      description: "Who handles your data on the Azafrán Pérsico website, what for, and your rights.",
      updated: updated.en,
      sections: [
        { h: "Who we are", p: ["{owner}, tax ID (NIF) {nif}. {address}. Email: {email}. Phone: +34 627 99 85 68."] },
        { h: "What data we handle", p: ["If you ask for a table with the form: name, phone, date, time, number of people and anything you write in the notes. The message opens in your WhatsApp so you can send it to us, and a copy reaches our server so the booking is not lost.", "If you message us on WhatsApp or call us: whatever you tell us in that conversation.", "If you accept Google Ads cookies: browsing data linked to the action you take on the site (see the cookie policy)."] },
        { h: "Why, and on what basis", p: ["To handle your booking or question: we need it to do what you ask (Art. 6.1.b GDPR).", "To measure our ads: only with your consent (Art. 6.1.a GDPR), which you can withdraw at any time."] },
        { h: "How long", p: ["Booking data, as long as needed to handle the booking and any follow-up question. Google Ads cookies, 90 days at most."] },
        { h: "Who else sees it", p: ["WhatsApp (Meta), when you send us the message. Vercel, which hosts the site. Google, if you accept its cookies. Some of these services may process data outside the EU, with the safeguards the GDPR requires (such as the EU-US Data Privacy Framework). We do not sell your data."] },
        { h: "Your rights", p: ["You can ask for access, correction, deletion, objection, restriction and portability by writing to {email}. If you think we have not handled your data properly, you can complain to the Spanish Data Protection Agency (aepd.es)."] },
      ],
    },
    pending: "PENDING",
  },
  ca: {
    banner: {
      title: "Galetes",
      text: "Utilitzem galetes pròpies i de tercers perquè el web funcioni correctament i, amb el teu consentiment, per mesurar i millorar el rendiment de la nostra publicitat. Pots acceptar-les o rebutjar-les. Trobaràs més informació a la nostra",
      accept: "Acceptar",
      reject: "Rebutjar",
      policy: "Política de galetes",
      after: ".",
    },
    footer: { settings: "Galetes", cookies: "Política de galetes", privacy: "Privacitat" },
    cookies: {
      title: "Política de galetes",
      description: "Quines galetes i quin emmagatzematge fa servir el web d'Azafrán Pérsico i com canviar la teva elecció.",
      updated: updated.ca,
      intro: "Aquest web fa servir molt poques galetes. Les de Google Ads només s'activen si prems «Acceptar» a l'avís. Si prems «Rebutjar», no es carrega res de Google Ads. No fem remàrqueting ni fem servir Google Analytics.",
      tableHead: ["Nom", "De qui", "Per a què", "Durada", "Tipus"],
      rows: [
        ["NEXT_LOCALE", "Azafrán Pérsico", "Recordar l'idioma que tries.", "12 mesos", "Necessària (galeta)"],
        ["azafran-consent-v1", "Azafrán Pérsico", "Recordar si has acceptat o rebutjat les galetes.", "12 mesos", "Necessari (emmagatzematge del navegador)"],
        ["azafran-order-v1", "Azafrán Pérsico", "Guardar els plats que apuntes a la carta. No surt del teu navegador.", "Fins que l'esborris", "Funcional (emmagatzematge del navegador)"],
        ["_gcl_au, _gcl_aw, _gcl_gs", "Google Ads (Google Ireland Limited), tercer", "Saber si una visita que arriba d'un anunci ens escriu per WhatsApp, ens truca, demana com arribar o envia una reserva.", "90 dies", "Publicitat, només si acceptes"],
      ],
      sections: [
        { h: "Galetes de tercers: Google Ads", p: ["L'únic tercer que instal·la galetes en aquest web, si hi dones el consentiment, és Google Ads (Google Ireland Limited). Les seves galetes (_gcl_au, _gcl_aw, _gcl_gs) duren com a màxim 90 dies.", "Fem servir Google Ads només per mesurar conversions: quantes persones que vénen d'un anunci es posen en contacte amb nosaltres. No fem remàrqueting ni anuncis personalitzats, i no fem servir Google Analytics. A Google només li arriba quina acció s'ha fet (per exemple, «clic a WhatsApp»), mai el teu nom, el teu telèfon ni el que escrius al formulari.", "Google també pot fer servir galetes als seus propis dominis. Ho explica a policies.google.com/technologies/cookies."] },
        { h: "Estadístiques de Vercel", p: ["Comptem visites i clics de manera agregada amb Vercel Web Analytics. No fa servir galetes ni t'identifica."] },
        { h: "Mapa de Google", p: ["Les pàgines d'inici i de contacte mostren un mapa de Google Maps. Quan es carrega, Google pot desar les seves pròpies galetes i rebre la teva adreça IP. Si ho prefereixes, fes servir l'enllaç «Com arribar» en lloc del mapa."] },
      ],
      change: "Pots canviar la teva elecció quan vulguis amb el botó «Galetes» del peu de pàgina. Si retires el consentiment, esborrem les galetes _gcl d'aquest web i deixem d'enviar dades a Google Ads.",
    },
    privacy: {
      title: "Política de privacitat",
      description: "Qui tracta les teves dades al web d'Azafrán Pérsico, per a què i quins són els teus drets.",
      updated: updated.ca,
      sections: [
        { h: "Responsable", p: ["{owner}, NIF {nif}. {address}. Correu: {email}. Telèfon: 627 99 85 68."] },
        { h: "Quines dades tractem", p: ["Si ens demanes taula amb el formulari: nom, telèfon, data, hora, nombre de persones i el que escriguis a les notes. El missatge s'obre al teu WhatsApp perquè ens l'enviïs, i una còpia arriba al nostre servidor perquè no es perdi la reserva.", "Si ens escrius per WhatsApp o ens truques: les dades que ens donis en aquella conversa.", "Si acceptes les galetes de Google Ads: dades de navegació lligades a l'acció que fas al web (vegeu la política de galetes)."] },
        { h: "Per a què i amb quina base", p: ["Gestionar la teva reserva o consulta: ho necessitem per atendre el que ens demanes (art. 6.1.b RGPD).", "Mesurar els nostres anuncis: només amb el teu consentiment (art. 6.1.a RGPD), que pots retirar quan vulguis."] },
        { h: "Quant de temps", p: ["Les dades d'una reserva, el temps necessari per gestionar-la i atendre qualsevol consulta posterior. Les galetes de Google Ads, 90 dies com a màxim."] },
        { h: "Qui més les veu", p: ["WhatsApp (Meta), quan tu ens envies el missatge. Vercel, que allotja el web. Google, si acceptes les seves galetes. Alguns d'aquests serveis poden tractar dades fora de la UE, amb les garanties que exigeix el RGPD (com el Marc de Privacitat de Dades UE-EUA). No venem les teves dades."] },
        { h: "Els teus drets", p: ["Pots demanar accés, rectificació, supressió, oposició, limitació i portabilitat escrivint a {email}. Si creus que no hem tractat bé les teves dades, pots reclamar davant l'Agència Espanyola de Protecció de Dades (aepd.es)."] },
      ],
    },
    pending: "PENDENT",
  },
  fr: {
    banner: {
      title: "Cookies",
      text: "Nous utilisons des cookies propres et tiers pour assurer le bon fonctionnement du site et, avec votre consentement, pour mesurer et améliorer l'efficacité de nos publicités. Vous pouvez les accepter ou les refuser. Pour en savoir plus, consultez notre",
      accept: "Accepter",
      reject: "Refuser",
      policy: "Politique de cookies",
      after: ".",
    },
    footer: { settings: "Cookies", cookies: "Politique de cookies", privacy: "Confidentialité" },
    cookies: {
      title: "Politique de cookies",
      description: "Les cookies et le stockage du navigateur utilisés par le site d'Azafrán Pérsico, et comment modifier votre choix.",
      updated: updated.fr,
      intro: "Ce site utilise très peu de cookies. Ceux de Google Ads ne s'activent que si vous cliquez sur « Accepter » dans le bandeau. Si vous cliquez sur « Refuser », rien de Google Ads n'est chargé. Nous ne faisons pas de remarketing et n'utilisons pas Google Analytics.",
      tableHead: ["Nom", "Déposé par", "À quoi il sert", "Durée", "Type"],
      rows: [
        ["NEXT_LOCALE", "Azafrán Pérsico", "Mémoriser la langue choisie.", "12 mois", "Nécessaire (cookie)"],
        ["azafran-consent-v1", "Azafrán Pérsico", "Mémoriser si vous avez accepté ou refusé les cookies.", "12 mois", "Nécessaire (stockage du navigateur)"],
        ["azafran-order-v1", "Azafrán Pérsico", "Garder les plats que vous notez sur la carte. Il ne quitte pas votre navigateur.", "Jusqu'à ce que vous l'effaciez", "Fonctionnel (stockage du navigateur)"],
        ["_gcl_au, _gcl_aw, _gcl_gs", "Google Ads (Google Ireland Limited), tiers", "Savoir si une visite venue d'une annonce nous écrit sur WhatsApp, nous appelle, demande l'itinéraire ou envoie une réservation.", "90 jours", "Publicité, seulement si vous acceptez"],
      ],
      sections: [
        { h: "Cookies tiers : Google Ads", p: ["Le seul tiers qui dépose des cookies sur ce site, si vous y consentez, est Google Ads (Google Ireland Limited). Ses cookies (_gcl_au, _gcl_aw, _gcl_gs) durent au maximum 90 jours.", "Nous utilisons Google Ads uniquement pour mesurer les conversions : combien de personnes venues d'une annonce nous contactent. Pas de remarketing, pas d'annonces personnalisées, pas de Google Analytics. Google reçoit seulement l'action effectuée (par exemple « clic WhatsApp »), jamais votre nom, votre téléphone ni ce que vous écrivez dans le formulaire.", "Google peut aussi utiliser des cookies sur ses propres domaines. Il les explique sur policies.google.com/technologies/cookies."] },
        { h: "Statistiques Vercel", p: ["Nous comptons les visites et les clics de façon agrégée avec Vercel Web Analytics. Il n'utilise pas de cookies et ne vous identifie pas."] },
        { h: "Carte Google", p: ["Les pages d'accueil et de contact affichent une carte Google Maps. Quand elle se charge, Google peut déposer ses propres cookies et recevoir votre adresse IP. Si vous préférez, utilisez le lien « Itinéraire » plutôt que la carte."] },
      ],
      change: "Vous pouvez modifier votre choix à tout moment avec le bouton « Cookies » en bas de page. Si vous retirez votre consentement, nous effaçons les cookies _gcl de ce site et n'envoyons plus de données à Google Ads.",
    },
    privacy: {
      title: "Politique de confidentialité",
      description: "Qui traite vos données sur le site d'Azafrán Pérsico, dans quel but, et vos droits.",
      updated: updated.fr,
      sections: [
        { h: "Responsable", p: ["{owner}, NIF {nif}. {address}. E-mail : {email}. Téléphone : +34 627 99 85 68."] },
        { h: "Quelles données", p: ["Si vous demandez une table avec le formulaire : nom, téléphone, date, heure, nombre de personnes et ce que vous écrivez dans les notes. Le message s'ouvre dans votre WhatsApp pour que vous nous l'envoyiez, et une copie arrive sur notre serveur pour que la réservation ne se perde pas.", "Si vous nous écrivez sur WhatsApp ou nous appelez : ce que vous nous dites dans cette conversation.", "Si vous acceptez les cookies Google Ads : des données de navigation liées à l'action effectuée sur le site (voir la politique de cookies)."] },
        { h: "Pourquoi, et sur quelle base", p: ["Gérer votre réservation ou votre question : c'est nécessaire pour répondre à votre demande (art. 6.1.b RGPD).", "Mesurer nos annonces : uniquement avec votre consentement (art. 6.1.a RGPD), que vous pouvez retirer à tout moment."] },
        { h: "Combien de temps", p: ["Les données d'une réservation, le temps nécessaire pour la gérer et répondre à toute question ultérieure. Les cookies Google Ads, 90 jours au maximum."] },
        { h: "Qui d'autre les voit", p: ["WhatsApp (Meta), quand vous nous envoyez le message. Vercel, qui héberge le site. Google, si vous acceptez ses cookies. Certains de ces services peuvent traiter des données hors de l'UE, avec les garanties exigées par le RGPD (comme le cadre de protection des données UE-États-Unis). Nous ne vendons pas vos données."] },
        { h: "Vos droits", p: ["Vous pouvez demander l'accès, la rectification, l'effacement, l'opposition, la limitation et la portabilité en écrivant à {email}. Si vous pensez que vos données n'ont pas été bien traitées, vous pouvez saisir l'Agence espagnole de protection des données (aepd.es)."] },
      ],
    },
    pending: "EN ATTENTE",
  },
  fa: {
    banner: {
      title: "کوکی‌ها",
      text: "ما از کوکی‌های خودمان و کوکی‌های سرویس‌های دیگر استفاده می‌کنیم تا سایت درست کار کند و، اگر اجازه بدهید، بتوانیم نتیجه‌ی تبلیغاتمان را بسنجیم و بهترش کنیم. می‌توانید آن‌ها را بپذیرید یا نپذیرید. توضیحات بیشتر در",
      accept: "می‌پذیرم",
      reject: "نمی‌پذیرم",
      policy: "سیاست کوکی‌ها",
      after: " آمده است.",
    },
    footer: { settings: "کوکی‌ها", cookies: "سیاست کوکی‌ها", privacy: "حریم خصوصی" },
    cookies: {
      title: "سیاست کوکی‌ها",
      description: "سایت Azafrán Pérsico از چه کوکی‌هایی استفاده می‌کند و چطور می‌توانید انتخابتان را عوض کنید.",
      updated: updated.fa,
      intro: "این سایت خیلی کم کوکی دارد. کوکی‌های گوگل ادز فقط وقتی فعال می‌شوند که در پیام کوکی «می‌پذیرم» را بزنید. اگر «نمی‌پذیرم» را بزنید، هیچ چیزی از گوگل ادز بارگذاری نمی‌شود. ریمارکتینگ نداریم و از گوگل آنالیتیکس هم استفاده نمی‌کنیم.",
      tableHead: ["نام", "از طرف", "برای چه", "مدت", "نوع"],
      rows: [
        ["NEXT_LOCALE", "Azafrán Pérsico", "یادش می‌ماند چه زبانی انتخاب کرده‌اید.", "۱۲ ماه", "ضروری (کوکی)"],
        ["azafran-consent-v1", "Azafrán Pérsico", "یادش می‌ماند کوکی‌ها را قبول کرده‌اید یا نه.", "۱۲ ماه", "ضروری (حافظه‌ی مرورگر)"],
        ["azafran-order-v1", "Azafrán Pérsico", "غذاهایی را که در منو یادداشت می‌کنید نگه می‌دارد. از مرورگر شما بیرون نمی‌رود.", "تا وقتی پاکش کنید", "کاربردی (حافظه‌ی مرورگر)"],
        ["_gcl_au, _gcl_aw, _gcl_gs", "گوگل ادز (Google Ireland Limited)، سرویس بیرونی", "معلوم می‌کند کسی که از تبلیغ ما آمده، در واتس‌اپ پیام داده، زنگ زده، مسیر را گرفته یا رزرو فرستاده یا نه.", "۹۰ روز", "تبلیغاتی، فقط اگر قبول کنید"],
      ],
      sections: [
        { h: "کوکی‌های سرویس‌های دیگر: گوگل ادز", p: ["تنها سرویس بیرونی که با اجازه‌ی شما در این سایت کوکی می‌گذارد، گوگل ادز است (Google Ireland Limited). کوکی‌هایش (_gcl_au، _gcl_aw، _gcl_gs) حداکثر ۹۰ روز می‌مانند.", "از گوگل ادز فقط برای اندازه‌گیری نتیجه‌ی تبلیغ استفاده می‌کنیم: اینکه چند نفر از کسانی که از تبلیغ می‌آیند با ما تماس می‌گیرند. ریمارکتینگ و تبلیغ شخصی‌سازی‌شده نداریم و از گوگل آنالیتیکس هم استفاده نمی‌کنیم. به گوگل فقط نوع کار می‌رسد (مثلاً «کلیک روی واتس‌اپ»)، نه اسم شما، نه شماره‌تان و نه چیزی که در فرم می‌نویسید.", "گوگل ممکن است روی دامنه‌های خودش هم کوکی بگذارد. توضیحش در policies.google.com/technologies/cookies آمده است."] },
        { h: "آمار Vercel", p: ["تعداد بازدیدها و کلیک‌ها را به‌صورت کلی با Vercel Web Analytics می‌شماریم. این ابزار کوکی ندارد و شما را شناسایی نمی‌کند."] },
        { h: "نقشه‌ی گوگل", p: ["صفحه‌ی اصلی و صفحه‌ی تماس یک نقشه‌ی گوگل مپس نشان می‌دهند. وقتی نقشه باز می‌شود، گوگل ممکن است کوکی‌های خودش را بگذارد و آدرس IP شما را ببیند. اگر نمی‌خواهید، به‌جای نقشه از لینک «مسیریابی» استفاده کنید."] },
      ],
      change: "هر وقت خواستید می‌توانید با دکمه‌ی «کوکی‌ها» در پایین صفحه انتخابتان را عوض کنید. اگر رضایتتان را پس بگیرید، کوکی‌های _gcl این سایت را پاک می‌کنیم و دیگر چیزی برای گوگل ادز نمی‌فرستیم.",
    },
    privacy: {
      title: "حریم خصوصی",
      description: "چه کسی در سایت Azafrán Pérsico با اطلاعات شما سروکار دارد، برای چه، و چه حقی دارید.",
      updated: updated.fa,
      sections: [
        { h: "مسئول", p: ["{owner}، شناسه‌ی مالیاتی (NIF) {nif}. {address}. ایمیل: {email}. تلفن: ۶۲۷ ۹۹ ۸۵ ۶۸."] },
        { h: "چه اطلاعاتی", p: ["اگر با فرم میز رزرو کنید: اسم، شماره تلفن، تاریخ، ساعت، تعداد نفرات و هر چیزی که در یادداشت بنویسید. پیام در واتس‌اپ خودتان باز می‌شود تا برایمان بفرستید، و یک نسخه هم به سرور ما می‌رسد که رزرو گم نشود.", "اگر در واتس‌اپ پیام بدهید یا زنگ بزنید: همان چیزهایی که در آن گفتگو به ما می‌گویید.", "اگر کوکی‌های گوگل ادز را قبول کنید: اطلاعات بازدید که به کاری که در سایت می‌کنید مربوط است (سیاست کوکی‌ها را ببینید)."] },
        { h: "برای چه و بر چه اساسی", p: ["رسیدگی به رزرو یا سؤالتان: برای انجام کاری که از ما خواسته‌اید لازم است (ماده‌ی ۶.۱.ب مقررات GDPR).", "اندازه‌گیری تبلیغ‌هایمان: فقط با رضایت شما (ماده‌ی ۶.۱.الف GDPR) که هر وقت بخواهید می‌توانید پس بگیرید."] },
        { h: "تا چه مدت", p: ["اطلاعات رزرو، تا وقتی که برای رسیدگی به رزرو و سؤال‌های بعدی لازم است. کوکی‌های گوگل ادز، حداکثر ۹۰ روز."] },
        { h: "چه کسان دیگری می‌بینند", p: ["واتس‌اپ (متا)، وقتی خودتان پیام را می‌فرستید. Vercel که سایت روی آن است. گوگل، اگر کوکی‌هایش را قبول کنید. بعضی از این سرویس‌ها ممکن است اطلاعات را بیرون از اتحادیه‌ی اروپا پردازش کنند، با ضمانت‌هایی که GDPR لازم می‌داند (مثل چارچوب حریم خصوصی داده‌ی اروپا و آمریکا). اطلاعات شما را به کسی نمی‌فروشیم."] },
        { h: "حقوق شما", p: ["می‌توانید با ایمیل به {email} بخواهید اطلاعاتتان را ببینید، اصلاح کنید، پاک کنید، با پردازشش مخالفت کنید، محدودش کنید یا نسخه‌ای از آن بگیرید. اگر فکر می‌کنید درست با اطلاعاتتان رفتار نکرده‌ایم، می‌توانید به سازمان حفاظت از داده‌ی اسپانیا (aepd.es) شکایت کنید."] },
      ],
    },
    pending: "در انتظار",
  },
};
