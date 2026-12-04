import type { Locale } from "@/i18n/translations";

export const nearbyLocales = ["es", "en", "zh", "qu"] as const;

export function nearbyPath(locale: string, slug?: string) {
  return `/${locale}/nearby${slug ? `/${slug}` : ""}`;
}

export const nearbyCopy = {
  es: {
    title: "Qué visitar cerca del Cristo de la Concordia",
    intro: "Combina la visita al cerro San Pedro con el centro de Cochabamba o una salida por los valles. Elige un lugar para ver su ubicación y planificar la visita.",
    home: "Cristo de la Concordia", map: "Abrir mapa", reviews: "Ver valoraciones y reseñas en Google Maps",
    about: "Acerca del lugar", operator: "Gestión", facts: "Datos para la visita", location: "Ubicación", duration: "Tiempo sugerido",
    hours: "Horario y acceso", tickets: "Entradas", transport: "Cómo llegar", route: "Recorrido sugerido",
    photo: "Dónde sacar fotos", stay: "Dónde alojarse", faq: "Preguntas frecuentes", more: "Más lugares de la zona",
    guide: "Información para la visita", photography: "Fotografía", legal: ["Privacidad", "Términos", "Cookies"],
    getThere: "Para ir desde el Cristo, baja primero del cerro San Pedro. Abre el destino en el mapa para comparar el trayecto desde tu punto de partida.",
    stayText: "Si vas a combinar esta visita con el Cristo y otros lugares de la ciudad, el centro de Cochabamba te sirve de base. Para una salida a los valles, deja preparada también la vuelta.",
    questions: ["¿Dónde queda?", "¿Cuánto tiempo conviene reservar?", "¿Cómo organizo la llegada desde el Cristo?", "¿Qué puedo fotografiar?", "¿Dónde veo las opiniones de visitantes?"],
  },
  en: {
    title: "Places to visit near the Christ of the Concord",
    intro: "Pair Cerro San Pedro with central Cochabamba or a trip into the surrounding valleys. Choose a place for directions and help planning your visit.",
    home: "Christ of the Concord", map: "Open map", reviews: "See ratings and visitor reviews on Google Maps",
    about: "About the attraction", operator: "Management", facts: "Visitor information", location: "Location", duration: "Suggested visit",
    hours: "Hours and access", tickets: "Admission", transport: "Getting there", route: "Suggested route",
    photo: "Photo spots", stay: "Where to stay", faq: "Frequently asked questions", more: "More places nearby",
    guide: "Visitor resources", photography: "Photograph", legal: ["Privacy", "Terms", "Cookies"],
    getThere: "From the monument, descend Cerro San Pedro first. Open the destination in Maps for directions from your actual starting point.",
    stayText: "Central Cochabamba is a practical base for combining the monument with city sights. If you are heading into the valleys, plan your return before leaving.",
    questions: ["Where is it?", "How much time should I allow?", "How do I get there from the monument?", "What can I photograph?", "Where can I read visitor reviews?"],
  },
  zh: {
    title: "和谐基督纪念碑周边景点",
    intro: "从圣佩德罗山下来，可以逛科恰班巴老城，也可以安排一天去河谷。点开景点查看地图和游览建议。",
    home: "和谐基督纪念碑", map: "打开地图", reviews: "在 Google 地图查看评分与游客评价",
    about: "关于景点", operator: "管理主体", facts: "基础信息", location: "地点", duration: "建议停留",
    hours: "开放时间与入场", tickets: "门票", transport: "交通方式", route: "推荐游览路线",
    photo: "拍照机位", stay: "住宿建议", faq: "常见问题", more: "更多周边景点",
    guide: "游览资讯", photography: "实景照片", legal: ["隐私政策", "服务条款", "Cookie 设置"],
    getThere: "从纪念碑出发，先下圣佩德罗山。打开景点地图，把实际下山的位置设为起点，再选择合适路线。",
    stayText: "如果要把纪念碑和市内几个景点排在一起，住科恰班巴市中心较方便。往河谷走一日游时，可以出发前同时安排回程。",
    questions: ["景点在哪里？", "建议预留多久？", "从纪念碑怎么安排交通？", "到现场可以拍什么？", "在哪里看游客评价？"],
  },
  qu: {
    title: "Cristo de la Concordia qayllanpi rikuna kiti",
    intro: "San Pedro urqumanta uraykamuspa Quchapampa chawpinta utaq qichwakunata puriy. Huk kitita akllay, maypi kasqanta riqsiy.",
    home: "Cristo de la Concordia", map: "Mapa kichariy", reviews: "Google Maps nisqapi watukuqkunap qillqasqanta ñawiriy",
    about: "Kay kiti", operator: "Kamachiq", facts: "Watukuqpaq willay", location: "Maypi", duration: "Unay kay",
    hours: "Yaykuna pacha", tickets: "Yaykunap chanin", transport: "Imayna chayay", route: "Purina ñan",
    photo: "Rikch’a hurquna kiti", stay: "Maypi samay", faq: "Tapuykuna", more: "Qayllapi aswan rikuna kiti",
    guide: "Watukuypaq willay", photography: "Rikch’a", legal: ["Sapa kay", "Kamachiykuna", "Cookies"],
    getThere: "Cristo monumentomanta ñawpaqta San Pedro urqumanta uraykamuy. Maymanta purisqaykita mapapi churay, ñanta akllay.",
    stayText: "Cristota llaqtapa huk kitinkunawan rikunaykipaq Quchapampa chawpinpi samay. Qichwaman rispa kutimuna ñanniykitapas wakichiy.",
    questions: ["Maypitaq kachkan?", "Hayk’a unaytaq kayman riyman?", "Cristomanta imaynataq chayasaq?", "Imatataq rikch’ata hurquyman?", "Maypitaq watukuqkunap qillqasqanta ñawirisaq?"],
  },
} satisfies Record<Locale, Record<string, string | string[]>>;

export function nearbyLocale(locale: string): Locale {
  return nearbyLocales.find((value) => value === locale) ?? "es";
}
