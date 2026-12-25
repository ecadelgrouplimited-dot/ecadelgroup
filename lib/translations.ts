import type { RealityId } from "./realities";

export type Translation = {
  code: string; name: string;
  /** Set to true once a fluent speaker has approved the text. Until then search engines are told not to list the page. */
  reviewed: boolean;
  title: string; description: string; skip: string;
  headline: string; intro: string; whatsapp: string; message: string; write: string;
  why: { heading: string; text: string };
  realities: Record<RealityId, { title: string; text: string }>;
  build: { heading: string; text: string; items: string[] };
  proof: { heading: string; text: string; link: string };
  steps: { heading: string; items: { title: string; text: string }[] };
  end: { heading: string; text: string };
  english: string;
};

export const translations: Translation[] = [
  {
    code: "sw", name: "Kiswahili", reviewed: false,
    title: "Ecadel Group | Programu na mifumo iliyojengwa kwa ajili ya Afrika",
    description: "Ecadel Group hujenga programu na mifumo ya kila aina na ukubwa, iliyobuniwa Kampala ili iendelee kufanya kazi umeme na mtandao vinapokatika.",
    skip: "Nenda kwenye maudhui",
    headline: "Kama haiwezi kuhimili umeme kukatika, haikutengenezwa kwa ajili ya Afrika",
    intro: "Ecadel hujenga programu na mifumo ya kila ukubwa, tukianza na hali halisi ya bara hili.",
    whatsapp: "Tuandikie kwa WhatsApp", message: "Habari Ecadel Group, ningependa kuzungumza kuhusu mfumo tunaohitaji.", write: "Tuma maelezo mafupi",
    why: { heading: "Programu nyingi zilitengenezwa kwa ajili ya mahali pengine", text: "Zinafika hapa zikidhani umeme upo daima na mtandao haukatiki. Ecadel ipo kwa sababu Afrika inahitaji mifumo inayoanza na hali ilivyo." },
    realities: {
      power: { title: "Umeme unakatika", text: "Kila hatua huhifadhiwa kwenye kifaa papo hapo. Kazi inaendelea kwa betri." },
      network: { title: "Mtandao unapotea", text: "Mifumo yetu inafanya kazi bila mtandao, kisha inatuma mabadiliko tu unaporudi." },
      rain: { title: "Mvua na barabara mbovu", text: "Mipango inabadilika. Mfumo unawajulisha wanaohitaji kujua." },
      money: { title: "Pesa kwa simu na pesa taslimu", text: "Watu hulipa kwa simu na kwa pesa taslimu, mara nyingi kidogo kidogo. Vyote viwili vimo tangu siku ya kwanza." },
      language: { title: "Lugha nyingi", text: "Tunatumia maneno rahisi na picha, na kuongeza lugha ambazo watu wako wanatumia." },
    },
    build: {
      heading: "Mfumo wa aina yoyote. Ukubwa wowote.", text: "Hii ni mifano tu. Kama inaweza kufanywa kwa programu, tunaweza kuijenga.",
      items: ["Mifumo ya kuendesha mashirika na biashara", "Usafiri na usambazaji wa mizigo", "Afya, elimu na jamii", "Hoteli na ukarimu", "Serikali na huduma za umma", "Fedha na malipo", "Tovuti, maduka ya mtandaoni na uhifadhi wa nafasi", "Mifumo ya akili bandia", "Data na mifumo iliyounganishwa", "Programu za simu na vifaa vingine", "Mkakati wa teknolojia", "Uhifadhi wa tovuti, usalama na usaidizi"],
    },
    proof: { heading: "Kwenye Mlima Elgon mtandao hukatika. Hoteli haisimami.", text: "Reberon Hotel huendesha vyumba, mgahawa, baa, ghala na wafanyakazi kwa mfumo mmoja. Mtandao ukikatika, mapokezi na mauzo yanaendelea.", link: "Soma kuhusu Reberon (kwa Kiingereza)" },
    steps: { heading: "Tunavyofanya kazi", items: [
      { title: "Tunasikiliza", text: "Unatueleza kazi yako na mahali inapokwama." },
      { title: "Tunapanga", text: "Tunakuonyesha tutakachojenga, bei na muda." },
      { title: "Tunajenga", text: "Unaona kazi inavyoendelea na kuijaribu mapema." },
      { title: "Tunabaki", text: "Tunafundisha timu yako na kuutunza mfumo." },
    ] },
    end: { heading: "Ni kitu gani hakipaswi kusimama?", text: "Tuambie ni nini lazima kiendelee umeme unapokatika. Hapo ndipo tunapoanzia." },
    english: "Tovuti kamili kwa Kiingereza",
  },
  {
    code: "fr", name: "Français", reviewed: false,
    title: "Ecadel Group | Logiciels et systèmes conçus pour l’Afrique",
    description: "Ecadel Group crée des logiciels et des systèmes de toute nature et de toute taille, conçus à Kampala pour continuer à fonctionner sans courant ni connexion.",
    skip: "Aller au contenu",
    headline: "S’il ne résiste pas à une coupure de courant, il n’est pas fait pour l’Afrique",
    intro: "Ecadel crée des logiciels et des systèmes de toute taille, en partant de la réalité du continent.",
    whatsapp: "Écrivez-nous sur WhatsApp", message: "Bonjour Ecadel Group, je voudrais parler d’un système dont nous avons besoin.", write: "Envoyer une courte description",
    why: { heading: "La plupart des logiciels ont été conçus pour ailleurs", text: "Ils supposent que le courant et l’internet sont toujours là. Ecadel existe parce que l’Afrique a besoin de systèmes qui partent de la réalité." },
    realities: {
      power: { title: "Le courant se coupe", text: "Chaque étape est enregistrée sur l’appareil. Le travail continue sur batterie." },
      network: { title: "Le réseau disparaît", text: "Nos systèmes fonctionnent sans lui, puis n’envoient que ce qui a changé." },
      rain: { title: "La pluie et les mauvaises routes", text: "Les plans changent. Le système prévient les personnes concernées." },
      money: { title: "Mobile Money et espèces", text: "On paie par téléphone et en espèces, souvent en plusieurs fois. Les deux sont prévus dès le premier jour." },
      language: { title: "Plusieurs langues", text: "Des mots simples, des images, et les langues que parlent vos équipes et vos clients." },
    },
    build: {
      heading: "Tout type de système. Toute taille.", text: "Ce ne sont que des exemples. Si un logiciel peut le faire, nous pouvons le construire.",
      items: ["Systèmes de gestion pour les organisations", "Transport et logistique", "Santé, éducation et vie associative", "Hôtels et restauration", "État et services publics", "Finance et paiements", "Sites web, boutiques en ligne et réservations", "Systèmes d’intelligence artificielle", "Données et systèmes connectés", "Applications pour tous les appareils", "Stratégie technologique", "Hébergement, sécurité et assistance"],
    },
    proof: { heading: "Sur le mont Elgon, l’internet se coupe. L’hôtel ne s’arrête pas.", text: "Le Reberon Hotel gère ses chambres, son restaurant, son bar, ses stocks et son personnel dans un seul système. Sans connexion, la réception et les caisses continuent.", link: "Lire l’histoire du Reberon (en anglais)" },
    steps: { heading: "Comment se déroule un projet", items: [
      { title: "Nous écoutons", text: "Vous décrivez votre travail et ce qui le bloque." },
      { title: "Nous planifions", text: "Vous voyez ce que nous allons construire, le prix et les délais." },
      { title: "Nous construisons", text: "Vous suivez l’avancement et testez tôt." },
      { title: "Nous restons", text: "Nous formons votre équipe et entretenons le système." },
    ] },
    end: { heading: "Qu’est-ce qui ne doit jamais s’arrêter ?", text: "Dites-nous ce qui doit continuer quand le courant se coupe. C’est là que nous commençons." },
    english: "Le site complet en anglais",
  },
];

export const getTranslation = (code: string) => translations.find((t) => t.code === code);

/** Tells search engines which pages are versions of each other. Only approved ones count. */
export const homeLanguages = () => {
  const ready = translations.filter((t) => t.reviewed);
  return ready.length ? { en: "/", ...Object.fromEntries(ready.map((t) => [t.code, `/${t.code}`])), "x-default": "/" } : undefined;
};
