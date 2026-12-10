import type { Locale } from "@/i18n/translations";

export const nearbyLocales = ["es", "en", "zh", "qu"] as const;

export function nearbyPath(locale: string, slug?: string) {
  return `/${locale}/nearby${slug ? `/${slug}` : ""}`;
}

export const nearbyHomeLinks = [
  { slug: "plaza-14-de-septiembre", names: { es: "Plaza 14 de Septiembre", en: "September 14 Square", zh: "9月14日广场", qu: "14 de Septiembre pampa" } },
  { slug: "palacio-portales", names: { es: "Palacio Portales", en: "Portales Palace", zh: "波塔莱斯宫", qu: "Portales palacio" } },
  { slug: "laguna-alalay", names: { es: "Laguna Alalay", en: "Alalay Lagoon", zh: "阿拉莱湖", qu: "Alalay qucha" } },
  { slug: "casa-consistorial-sacaba", names: { es: "Museo Municipal Casa Consistorial de Sacaba", en: "Sacaba Municipal Museum", zh: "萨卡瓦市立博物馆", qu: "Sacaba llaqtap museon" } },
  { slug: "sacaba-cretacico", names: { es: "Parque Cretácico de Sacaba", en: "Sacaba Prehistoric Park", zh: "萨卡瓦史前公园", qu: "Sacaba ñawpa uywakunap parken" } },
  { slug: "laguna-corani", names: { es: "Embalse de Corani", en: "Corani Reservoir", zh: "科拉尼水库", qu: "Corani qucha" } },
  { slug: "incachaca", names: { es: "Parque Ecológico de Incachaca", en: "Incachaca Ecological Park", zh: "因卡查卡生态公园", qu: "Incachaca kawsay parken" } },
  { slug: "repechon", names: { es: "Cavernas del Repechón", en: "Repechón Caves", zh: "雷佩琼洞穴", qu: "Repechón mach’aykuna" } },
  { slug: "villa-albina", names: { es: "Villa Albina de Pairumani", en: "Villa Albina at Pairumani", zh: "派鲁马尼阿尔比娜别墅", qu: "Pairumani Villa Albina wasi" } },
] as const;

export const nearbyCopy = {
  es: {
    pairingQuestion: "¿Con qué otra parada puedo combinar la visita?",
    nearbyNav: "Visitas cercanas", entrance: "Entrada de",
    aboutName: "Acerca de", management: "Gestión y mantenimiento", highlights: "Historia y detalles para observar", advice: "Consejos para la visita", firstVisit: "Qué ver en la primera visita", directions: "Indicaciones para", reviewHeading: "Reseñas de visitantes", contact: "Consulta el acceso con el contacto que figura en Información para la visita.",
    title: "Qué visitar cerca del Cristo de la Concordia",
    intro: "Combina la visita al cerro San Pedro con el centro de Cochabamba o una salida por los valles. Elige un lugar para ver su ubicación y planificar la visita.",
    home: "Cristo de la Concordia", map: "Abrir mapa", reviews: "Ver valoraciones y reseñas en Google Maps",
    about: "Acerca del lugar", operator: "Gestión", facts: "Datos para la visita", location: "Ubicación", duration: "Tiempo sugerido",
    hours: "Horario y acceso", tickets: "Entradas", transport: "Cómo llegar", route: "Recorrido sugerido",
    photo: "Dónde sacar fotos", stay: "Dónde alojarse", faq: "Preguntas frecuentes", more: "Más lugares de la zona",
    guide: "Información para la visita", photography: "Fotografía", legal: ["Privacidad", "Términos", "Cookies"],
    getThere: "Para ir desde el Cristo, baja primero del cerro San Pedro. Abre el destino en el mapa para comparar el trayecto desde tu punto de partida.",
    stayText: "Si vas a combinar esta visita con el Cristo y otros lugares de la ciudad, el centro de Cochabamba te sirve de base. Para una salida a los valles, deja preparada también la vuelta.",
    questions: ["¿Dónde queda?", "¿Cuánto tiempo conviene reservar?", "¿Cómo organizo la llegada desde el Cristo?", "¿Qué puedo fotografiar?", "¿Se puede entrar y hay que pagar?"],
  },
  en: {
    pairingQuestion: "What else could I visit on the same trip?",
    nearbyNav: "Nearby places", entrance: "Entrance to",
    aboutName: "About", management: "Management and upkeep", highlights: "History and details to look for", advice: "Visiting tips", firstVisit: "What should I look for on my first visit?", directions: "Directions to", reviewHeading: "Visitor reviews", contact: "Use the visitor resources below to check access arrangements.",
    title: "Places to visit near the Christ of the Concord",
    intro: "Pair Cerro San Pedro with central Cochabamba or a trip into the surrounding valleys. Choose a place for directions and help planning your visit.",
    home: "Christ of the Concord", map: "Open map", reviews: "See ratings and visitor reviews on Google Maps",
    about: "About the attraction", operator: "Management", facts: "Visitor information", location: "Location", duration: "Suggested visit",
    hours: "Hours and access", tickets: "Admission", transport: "Getting there", route: "Suggested route",
    photo: "Photo spots", stay: "Where to stay", faq: "Frequently asked questions", more: "More places nearby",
    guide: "Visitor resources", photography: "Photograph", legal: ["Privacy", "Terms", "Cookies"],
    getThere: "From the monument, descend Cerro San Pedro first. Open the destination in Maps for directions from your actual starting point.",
    stayText: "Central Cochabamba is a practical base for combining the monument with city sights. If you are heading into the valleys, plan your return before leaving.",
    questions: ["Where is it?", "How much time should I allow?", "How do I get there from the monument?", "What can I photograph?", "How does access and admission work?"],
  },
  zh: {
    pairingQuestion: "这一站可以和哪个景点一起安排？",
    nearbyNav: "周边游览", entrance: "入口坐标",
    aboutName: "关于", management: "管理与维护", highlights: "历史与现场看点", advice: "游览建议", firstVisit: "第一次来，最值得留意什么？", directions: "导航前往", reviewHeading: "游客评价", contact: "可通过下方游览资讯查询本景点的参观安排。",
    title: "和谐基督纪念碑周边景点",
    intro: "从圣佩德罗山下来，可以逛科恰班巴老城，也可以安排一天去河谷。点开景点查看地图和游览建议。",
    home: "和谐基督纪念碑", map: "打开地图", reviews: "在 Google 地图查看评分与游客评价",
    about: "关于景点", operator: "管理主体", facts: "基础信息", location: "地点", duration: "建议停留",
    hours: "开放时间与入场", tickets: "门票", transport: "交通方式", route: "推荐游览路线",
    photo: "拍照机位", stay: "住宿建议", faq: "常见问题", more: "更多周边景点",
    guide: "游览资讯", photography: "实景照片", legal: ["隐私政策", "服务条款", "Cookie 设置"],
    getThere: "从纪念碑出发，先下圣佩德罗山。打开景点地图，把实际下山的位置设为起点，再选择合适路线。",
    stayText: "如果要把纪念碑和市内几个景点排在一起，住科恰班巴市中心较方便。往河谷走一日游时，可以出发前同时安排回程。",
    questions: ["景点在哪里？", "建议预留多久？", "从纪念碑怎么安排交通？", "到现场可以拍什么？", "怎样入场，需要买票吗？"],
  },
  qu: {
    pairingQuestion: "Kay watukuyta mayqin huk kitiwan tinkichiyta atini?",
    nearbyNav: "Qayllapi watukuy", entrance: "Yaykuna punku",
    aboutName: "Kay kiti", management: "Kamachiy, waqaychay", highlights: "Ñawpa kawsay, rikuna imakuna", advice: "Watukuypaq yuyay", firstVisit: "Ñawpaq watukuypi imataq qhawanay?", directions: "Kayman puriy", reviewHeading: "Watukuqkunap qillqasqan", contact: "Uraypi watukuy willayta qhaway, yaykuyta tapuy.",
    title: "Cristo de la Concordia qayllanpi rikuna kiti",
    intro: "San Pedro urqumanta uraykamuspa Quchapampa chawpinta utaq qichwakunata puriy. Huk kitita akllay, maypi kasqanta riqsiy.",
    home: "Cristo de la Concordia", map: "Mapa kichariy", reviews: "Google Maps nisqapi watukuqkunap qillqasqanta ñawiriy",
    about: "Kay kiti", operator: "Kamachiq", facts: "Watukuqpaq willay", location: "Maypi", duration: "Unay kay",
    hours: "Yaykuna pacha", tickets: "Yaykunap chanin", transport: "Imayna chayay", route: "Purina ñan",
    photo: "Rikch’a hurquna kiti", stay: "Maypi samay", faq: "Tapuykuna", more: "Qayllapi aswan rikuna kiti",
    guide: "Watukuypaq willay", photography: "Rikch’a", legal: ["Sapa kay", "Kamachiykuna", "Cookies"],
    getThere: "Cristo monumentomanta ñawpaqta San Pedro urqumanta uraykamuy. Maymanta purisqaykita mapapi churay, ñanta akllay.",
    stayText: "Cristota llaqtapa huk kitinkunawan rikunaykipaq Quchapampa chawpinpi samay. Qichwaman rispa kutimuna ñanniykitapas wakichiy.",
    questions: ["Maypitaq kachkan?", "Hayk’a unaytaq kayman riyman?", "Cristomanta imaynataq chayasaq?", "Imatataq rikch’ata hurquyman?", "Imaynataq yaykusaq, qullqitachu pagasaq?"],
  },
} satisfies Record<Locale, Record<string, string | string[]>>;

export function nearbyLocale(locale: string): Locale {
  return nearbyLocales.find((value) => value === locale) ?? "es";
}
