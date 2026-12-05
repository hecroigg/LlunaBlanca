import { CONTACT, SERVICE_GROUPS, SERVICE_PAGES } from './site';
import { COPY } from '../context/LanguageContext';

export const SITE_URL = 'https://www.llunablancablanes.com';
export const LANGUAGES = ['es', 'ca', 'en'];
export const ROUTES = {
  home: { es: '/', ca: '/ca/', en: '/en/' },
  massages: { es: '/masajes-blanes/', ca: '/ca/massatges-blanes/', en: '/en/massage-blanes/' },
  beauty: { es: '/estetica-blanes/', ca: '/ca/estetica-blanes/', en: '/en/beauty-blanes/' },
  therapies: { es: '/terapias-naturales-blanes/', ca: '/ca/terapies-naturals-blanes/', en: '/en/natural-therapies-blanes/' },
  relaxing: { es: '/masajes-blanes/relajante/', ca: '/ca/massatges-blanes/relaxant/', en: '/en/massage-blanes/relaxing/' },
  tension: { es: '/masajes-blanes/descontracturante/', ca: '/ca/massatges-blanes/descontracturant/', en: '/en/massage-blanes/tension-release/' },
  facial: { es: '/estetica-blanes/limpieza-facial/', ca: '/ca/estetica-blanes/higiene-facial/', en: '/en/beauty-blanes/facial-cleansing/' },
  legal: { es: '/aviso-legal/', ca: '/ca/avis-legal/', en: '/en/legal-notice/' },
  privacy: { es: '/privacidad/', ca: '/ca/privacitat/', en: '/en/privacy/' },
  cookies: { es: '/cookies/', ca: '/ca/cookies/', en: '/en/cookies/' },
};
export const routeFor = (key, lang) => ROUTES[key]?.[lang] || ROUTES.home[lang];
export const resolveRoute = (path = '/') => {
  const normalized = path.endsWith('/') ? path : `${path}/`;
  for (const [key, versions] of Object.entries(ROUTES)) {
    for (const [language, url] of Object.entries(versions)) if (url === normalized) return { key, language, path: url };
  }
  return { key: '404', language: path.startsWith('/ca/') ? 'ca' : path.startsWith('/en/') ? 'en' : 'es', path: normalized };
};
export const bookingUrl = (language, treatment) => {
  const messages = {
    es: treatment ? `Hola Lluna Blanca, quisiera consultar disponibilidad para ${treatment}.` : 'Hola Lluna Blanca, quisiera consultar disponibilidad para una cita.',
    ca: treatment ? `Hola Lluna Blanca, voldria consultar disponibilitat per a ${treatment}.` : 'Hola Lluna Blanca, voldria consultar disponibilitat per a una cita.',
    en: treatment ? `Hello Lluna Blanca, I would like to ask about availability for ${treatment}.` : 'Hello Lluna Blanca, I would like to ask about appointment availability.',
  };
  return `https://wa.me/${CONTACT.phone.replace('+', '')}?text=${encodeURIComponent(messages[language])}`;
};

export const UI = {
 es: {
  experience: '15 años de experiencia',
  heroA: 'Masajes, terapias naturales', heroB: 'y estética en Blanes',
  heroDescription: 'Nuri e Isa te atienden sin prisas, con masajes adaptados a ti y tratamientos de estética facial y corporal.',
  homeDescription: 'Masajes, terapias naturales y estética facial y corporal en Blanes. Nuri e Isa te atienden con 15 años de experiencia. Reserva por WhatsApp o teléfono.',
  book: 'Reservar cita', whatsappBook: 'Reservar por WhatsApp', explore: 'Ver tratamientos', appointment: 'Con cita previa', personal: 'Atención personalizada', location: 'Blanes, Girona', skip: 'Saltar al contenido', home: 'Inicio', from: 'Desde', consult: 'Consultar', allPrices: 'Ver tratamientos y precios', category: 'Explora nuestros servicios', servicesTitle: '¿Cómo te apetece cuidarte?', serviceIntro: 'Desde un masaje para soltar tensión hasta un tratamiento facial. Consulta las opciones y sus precios.',
  categories: ['Masajes', 'Estética y belleza', 'Terapias naturales'], categoryDescriptions: ['Relajante, descontracturante y drenante-circulatorio. Un cuidado adaptado a ti.', 'Higiene facial, rituales, cuidado corporal, manicura y pedicura.', 'Reflexología y reiki para dedicar un espacio a tu bienestar.'],
  featured: 'ENCUENTRA TU MOMENTO', featuredTitle: 'Tres formas de empezar', featuredIntro: 'Una pausa para desconectar, un masaje para zonas con tensión o un cuidado facial.', details: 'Ver tratamiento', treatmentOverview: 'En qué consiste el tratamiento',
  teamEyebrow: 'EL LADO HUMANO DE LLUNA BLANCA', teamTitle: 'Nuri e Isa, 15 años de experiencia', teamIntro: 'Te escuchamos y te orientamos para que encuentres el masaje, la terapia o el tratamiento de estética que mejor encaje contigo.', nuri: 'Masajes y terapias de bienestar', nuriText: 'Nuri se ocupa principalmente de los masajes, la reflexología y el reiki. El ritmo y la presión del masaje se adaptan a cada persona.', isa: 'Estética facial y corporal', isaText: 'Isa cuida la parte de estética: higiene y rituales faciales, tratamientos corporales, manicura y pedicura.',
  values: [['A tu ritmo', 'Sesiones con cita previa y un trato cercano.'], ['Todo en un mismo espacio', 'Masajes, bienestar y estética en Blanes.'], ['Puedes preguntar primero', 'Te orientamos por teléfono o WhatsApp antes de reservar.']],
  galleryTitle: 'El centro por dentro', galleryOpen: 'Ampliar foto', galleryPrevious: 'Foto anterior', galleryNext: 'Foto siguiente', galleryText: 'Fotografías reales de nuestro centro y nuestros tratamientos.', reviewsTitle: 'Conoce las experiencias de quienes nos visitan', reviewsText: 'Consulta las opiniones publicadas en el perfil de Google de Lluna Blanca.', reviews: 'Ver opiniones en Google', writeReview: 'Compartir mi experiencia',
  contactTitle: 'Nos encontrarás en Blanes.', directions: 'Cómo llegar', loadMap: 'Ver mapa de Google', mapNote: 'El mapa se carga cuando lo solicitas y conecta con Google.', finalA: 'Tu próximo momento', finalB: 'de bienestar empieza aquí.', finalText: 'Escríbenos o llámanos. Confirmamos contigo la disponibilidad de forma personal.',
  treatments: 'Tratamientos y tarifas', session: 'Qué esperar de tu visita', sessionSteps: [['Cuéntanos qué buscas', 'Al consultar la cita, explícanos el tipo de cuidado que necesitas.'], ['Elige con nuestra ayuda', 'Te orientamos sobre las opciones. Consulta la duración antes de confirmar.'], ['Ven con cita confirmada', 'Te atendemos en nuestro centro de Carrer de la Fe, 15, en Blanes.']], related: 'También te puede interesar', back: 'Volver al inicio',
  legalTitles: { legal: 'Aviso legal', privacy: 'Política de privacidad', cookies: 'Política de cookies' }, notFound: 'Esta página no está aquí.', notFoundText: 'Puedes volver al inicio o consultar nuestros tratamientos.',
  imageAlts: ['Sesión de masaje en Lluna Blanca, Blanes', 'Sala de masajes de Lluna Blanca en Blanes', 'Espacio de manicura y estética de Lluna Blanca', 'Entrada de Lluna Blanca en Carrer de la Fe, 15, Blanes'],
  cookie: { title: 'Tu privacidad, a tu elección', text: 'Recordamos tu elección con una cookie necesaria. Los servicios opcionales solo se activan con tu permiso.', accept: 'Aceptar', reject: 'Rechazar', settings: 'Gestionar cookies', save: 'Guardar preferencias', description: 'Puedes cambiar tu elección desde el pie de página.', necessary: 'Cookies necesarias', necessaryText: 'Recuerdan tu elección durante un máximo de 12 meses.', analytics: 'Analítica opcional', analyticsText: 'No hay herramientas analíticas opcionales instaladas en el código actual.', marketing: 'Marketing opcional', marketingText: 'No utilizamos cookies publicitarias.', close: 'Cerrar' },
 },
 ca: {
  experience: '15 anys d’experiència',
  heroA: 'Massatges, teràpies naturals', heroB: 'i estètica a Blanes',
  heroDescription: 'La Nuri i la Isa t’atenen sense presses, amb massatges adaptats a tu i tractaments d’estètica facial i corporal.',
  homeDescription: 'Massatges, teràpies naturals i estètica facial i corporal a Blanes. La Nuri i la Isa t’atenen amb 15 anys d’experiència. Reserva per WhatsApp o telèfon.',
  book: 'Reservar cita', whatsappBook: 'Reservar per WhatsApp', explore: 'Veure tractaments', appointment: 'Amb cita prèvia', personal: 'Atenció personalitzada', location: 'Blanes, Girona', skip: 'Saltar al contingut', home: 'Inici', from: 'Des de', consult: 'Consultar', allPrices: 'Veure tractaments i preus', category: 'Explora els nostres serveis', servicesTitle: 'Com et ve de gust cuidar-te?', serviceIntro: 'Des d’un massatge per alleujar la tensió fins a un tractament facial. Consulta les opcions i els preus.',
  categories: ['Massatges', 'Estètica i bellesa', 'Teràpies naturals'], categoryDescriptions: ['Relaxant, descontracturant i drenant-circulatori. Un tracte adaptat a tu.', 'Higiene facial, rituals, cura corporal, manicura i pedicura.', 'Reflexologia i reiki per dedicar un espai al teu benestar.'],
  featured: 'TROBA EL TEU MOMENT', featuredTitle: 'Tres maneres de començar', featuredIntro: 'Una pausa per desconnectar, un massatge per a zones amb tensió o una cura facial.', details: 'Veure tractament', treatmentOverview: 'En què consisteix el tractament',
  teamEyebrow: 'EL COSTAT HUMÀ DE LLUNA BLANCA', teamTitle: 'Nuri i Isa, 15 anys d’experiència', teamIntro: 'T’escoltem i t’orientem perquè trobis el massatge, la teràpia o el tractament d’estètica que més et convingui.', nuri: 'Massatges i teràpies de benestar', nuriText: 'La Nuri s’ocupa principalment dels massatges, la reflexologia i el reiki. El ritme i la pressió del massatge s’adapten a cada persona.', isa: 'Estètica facial i corporal', isaText: 'La Isa cuida la part d’estètica: higiene i rituals facials, tractaments corporals, manicura i pedicura.',
  values: [['Al teu ritme', 'Sessions amb cita prèvia i un tracte proper.'], ['Tot en un mateix espai', 'Massatges, benestar i estètica a Blanes.'], ['Pots preguntar primer', 'T’orientem per telèfon o WhatsApp abans de reservar.']],
  galleryTitle: 'El centre per dins', galleryOpen: 'Ampliar foto', galleryPrevious: 'Foto anterior', galleryNext: 'Foto següent', galleryText: 'Fotografies reals del nostre centre i dels nostres tractaments.', reviewsTitle: 'Coneix les experiències de qui ens visita', reviewsText: 'Consulta les opinions publicades al perfil de Google de Lluna Blanca.', reviews: 'Veure opinions a Google', writeReview: 'Compartir la meva experiència',
  contactTitle: 'Ens trobaràs a Blanes.', directions: 'Com arribar-hi', loadMap: 'Veure mapa de Google', mapNote: 'El mapa es carrega quan el demanes i connecta amb Google.', finalA: 'El teu pròxim moment', finalB: 'de benestar comença aquí.', finalText: 'Escriu-nos o truca’ns. Confirmem amb tu la disponibilitat de manera personal.',
  treatments: 'Tractaments i tarifes', session: 'Què esperar de la teva visita', sessionSteps: [['Explica’ns què busques', 'En consultar la cita, explica’ns el tipus de cura que necessites.'], ['Tria amb la nostra ajuda', 'T’orientem sobre les opcions. Consulta la durada abans de confirmar.'], ['Vine amb cita confirmada', 'T’atenem al nostre centre del Carrer de la Fe, 15, a Blanes.']], related: 'També et pot interessar', back: 'Tornar a l’inici',
  legalTitles: { legal: 'Avís legal', privacy: 'Política de privacitat', cookies: 'Política de cookies' }, notFound: 'Aquesta pàgina no és aquí.', notFoundText: 'Pots tornar a l’inici o consultar els nostres tractaments.',
  imageAlts: ['Sessió de massatge a Lluna Blanca, Blanes', 'Sala de massatges de Lluna Blanca a Blanes', 'Espai de manicura i estètica de Lluna Blanca', 'Entrada de Lluna Blanca al Carrer de la Fe, 15, Blanes'],
  cookie: { title: 'La teva privacitat, tu tries', text: 'Recordem la teva elecció amb una cookie necessària. Els serveis opcionals només s’activen amb el teu permís.', accept: 'Acceptar', reject: 'Rebutjar', settings: 'Gestionar cookies', save: 'Desar preferències', description: 'Pots canviar la teva elecció des del peu de pàgina.', necessary: 'Cookies necessàries', necessaryText: 'Recorden la teva elecció durant un màxim de 12 mesos.', analytics: 'Analítica opcional', analyticsText: 'No hi ha eines analítiques opcionals instal·lades al codi actual.', marketing: 'Màrqueting opcional', marketingText: 'No utilitzem cookies publicitàries.', close: 'Tancar' },
 },
 en: {
  experience: '15 years of experience',
  heroA: 'Massage, natural therapies', heroB: 'and beauty treatments in Blanes',
  heroDescription: 'Nuri and Isa offer unhurried care, with massage tailored to you and beauty treatments for the face and body.',
  homeDescription: 'Massage, natural therapies and beauty treatments in Blanes. Nuri and Isa bring 15 years of experience to your care. Book by WhatsApp or phone.',
  book: 'Book an appointment', whatsappBook: 'Book on WhatsApp', explore: 'Explore treatments', appointment: 'By appointment', personal: 'Personalised care', location: 'Blanes, Girona', skip: 'Skip to content', home: 'Home', from: 'From', consult: 'Ask for prices', allPrices: 'See treatments and prices', category: 'Explore our services', servicesTitle: 'How would you like to feel cared for?', serviceIntro: 'From a massage to ease tension to a facial treatment. Explore the options and see what each one costs.',
  categories: ['Massage', 'Beauty treatments', 'Natural therapies'], categoryDescriptions: ['Relaxing, tension-release and draining/circulatory massage. Care adapted to you.', 'Facial cleansing, rituals, body care, manicures and pedicures.', 'Reflexology and reiki to make time for your wellbeing.'],
  featured: 'FIND YOUR MOMENT', featuredTitle: 'Three ways to begin', featuredIntro: 'A pause to switch off, a massage for tense areas or a facial treatment.', details: 'Explore treatment', treatmentOverview: 'What the treatment involves',
  teamEyebrow: 'THE PEOPLE BEHIND LLUNA BLANCA', teamTitle: 'Nuri and Isa, 15 years of experience', teamIntro: 'Tell us what you need and we’ll help you choose the massage, natural therapy or beauty treatment that suits you.', nuri: 'Massage and wellness therapies', nuriText: 'Nuri focuses mainly on massage, reflexology and reiki. Massage pressure and pace are adapted to each person.', isa: 'Facial and body beauty treatments', isaText: 'Isa looks after beauty treatments: facial cleansing and rituals, body treatments, manicures and pedicures.',
  values: [['At your pace', 'Sessions by appointment and warm, personal care.'], ['All in one space', 'Massage, wellness and beauty in Blanes.'], ['Ask us first', 'We can guide you by phone or WhatsApp before you book.']],
  galleryTitle: 'Inside the studio', galleryOpen: 'Enlarge photo', galleryPrevious: 'Previous photo', galleryNext: 'Next photo', galleryText: 'Real photographs of our studio and treatments.', reviewsTitle: 'Discover our visitors’ experiences', reviewsText: 'Read the reviews published on Lluna Blanca’s Google profile.', reviews: 'Read reviews on Google', writeReview: 'Share my experience',
  contactTitle: 'Find us in Blanes.', directions: 'Get directions', loadMap: 'Show Google map', mapNote: 'The map connects to Google only when you choose to load it.', finalA: 'Your next moment', finalB: 'of wellbeing begins here.', finalText: 'Message or call us. We will confirm availability with you personally.',
  treatments: 'Treatments and prices', session: 'What to expect from your visit', sessionSteps: [['Tell us what you need', 'When you enquire, tell us the kind of care you are looking for.'], ['Choose with our help', 'We can guide you through the options. Ask about session length before confirming.'], ['Visit with a confirmed appointment', 'Your session takes place at Carrer de la Fe, 15, in Blanes.']], related: 'You may also like', back: 'Back to home',
  legalTitles: { legal: 'Legal notice', privacy: 'Privacy policy', cookies: 'Cookie policy' }, notFound: 'This page is not here.', notFoundText: 'You can return home or explore our treatments.',
  imageAlts: ['Massage session at Lluna Blanca in Blanes', 'Massage room at Lluna Blanca in Blanes', 'Manicure and beauty area at Lluna Blanca', 'Entrance to Lluna Blanca at Carrer de la Fe, 15, Blanes'],
  cookie: { title: 'Your privacy, your choice', text: 'An essential cookie remembers your choice. Optional services are only enabled with your permission.', accept: 'Accept', reject: 'Reject', settings: 'Manage cookies', save: 'Save preferences', description: 'You can change your choice from the footer.', necessary: 'Essential cookies', necessaryText: 'Remember your choice for up to 12 months.', analytics: 'Optional analytics', analyticsText: 'No optional analytics tools are installed in the current source.', marketing: 'Optional marketing', marketingText: 'We do not use advertising cookies.', close: 'Close' },
 },
};

const translatedGroups = {
 ca: [
 ['Massatges','Sessions adaptades a cada persona, amb un ritme i una pressió ajustats al que necessites.',[
 ['Massatge descontracturant','Treball manual centrat en zones amb tensió acumulada.'],['Massatge relaxant','Maniobres suaus i contínues per afavorir la calma i la desconnexió.'],['Massatge drenant – circulatori','Moviments rítmics orientats a aportar una sensació de lleugeresa.'],['Ritual peeling corporal','Ritual d’exfoliació corporal per cuidar i suavitzar la pell.'],['Bo de 3 massatges','Tres sessions per utilitzar al teu ritme. Preu habitual: 120 €.']]],
 ['Maderoteràpia i pressoteràpia','Tractaments corporals disponibles individualment o en bons de diverses sessions.',[
 ['Maderoteràpia · 1 sessió','Tècnica manual corporal amb utensilis de fusta.'],['Maderoteràpia · 5 sessions + 1 de regal','Bo complet de sis sessions al preu de cinc.'],['Pressoteràpia · 1 sessió','Sessió de pressoteràpia per a la cura i el benestar corporal.'],['Pressoteràpia · 4 sessions','Bo amb un 10 % de descompte. Preu habitual: 60 €.'],['Pressoteràpia · 6 sessions','Bo amb un 15 % de descompte. Preu habitual: 90 €.'],['Pressoteràpia · 8 sessions','Bo amb un 20 % de descompte. Preu habitual: 120 €.'],['Benes fredes','Tractament corporal complementari amb benes fredes.']]],
 ['Radiofreqüència','Tractaments estètics facials i corporals amb massatge complementari.',[
 ['Facial · 1 sessió','Radiofreqüència facial amb massatge activador.'],['Facial · 4 sessions','Radiofreqüència facial amb massatge activador i un 10 % de descompte.'],['Facial · 6 sessions','Radiofreqüència facial amb massatge activador i un 15 % de descompte.'],['Facial · 8 sessions','Radiofreqüència facial amb massatge activador i un 20 % de descompte.'],['Corporal · 1 sessió','Radiofreqüència corporal amb massatge reductor.'],['Corporal · 4 sessions','Radiofreqüència corporal amb massatge reductor i un 10 % de descompte.'],['Corporal · 6 sessions','Radiofreqüència corporal amb massatge reductor i un 15 % de descompte.'],['Corporal · 8 sessions','Radiofreqüència corporal amb massatge reductor i un 20 % de descompte.']]],
 ['Teràpies de benestar','Sessions individuals de reflexologia, reiki i acompanyament personal.',[
 ['Reflexologia · 1 sessió','Treball manual en punts reflexos del peu orientat al benestar general.'],['Reiki · 1 sessió','Sessió orientada a la relaxació i al benestar personal.'],['Tarot · sessió d’1 hora','Sessió individual d’acompanyament.'],['Tarot · sessió de 30 min','Sessió individual d’acompanyament.']]],
 ['Estètica i facial','Cura facial, manicura i pedicura amb opcions per a diferents necessitats.',[
 ['Higiene facial completa','Neteja facial completa per a la cura habitual de la pell.'],['Ritual Vitality-Aquah','Ritual facial d’hidratació i vitalitat.'],['Ritual Gold','Ritual facial de cura intensiva.'],['Ritual Vit C','Ritual facial amb vitamina C.'],['Massatge facial ritual lifting','Massatge facial manual dins d’un ritual de cura.'],['Fils de col·lagen · 1a sessió','Tractament estètic facial amb fils de col·lagen.'],['Lifting, tint de pestanyes i laminat de celles','Servei combinat per a la cura de pestanyes i celles.'],['Manicura · tradicional completa','Cura i esmaltat tradicional de mans.'],['Manicura · semipermanent','Manicura amb esmaltat semipermanent.'],['Manicura · acrigel / soft gel','Manicura amb acabat acrigel o soft gel.'],['Parafina · 1 sessió','Tractament de parafina per a la cura de les mans.'],['Parafina · 6 sessions','Bo de sis sessions de parafina.'],['Pedicura · pedi spa','Cura spa per als peus.'],['Pedicura · pedi spa esmalt','Pedicura spa amb esmaltat.'],['Pedicura · pedi spa permanent','Pedicura spa amb esmaltat permanent.']]],
 ['Aparells estètics','Serveis d’aparells estètics que es valoren de manera personalitzada.',[
 ['Depilació làser','Servei de depilació làser amb cita prèvia.'],['Ultrasons','Tractament estètic amb ultrasons.'],['Radiofreqüència facial i corporal','Tractament de radiofreqüència facial o corporal.']]],
 ],
 en: [
 ['Massage','Sessions adapted to each person, with pressure and pace adjusted to your needs.',[
 ['Tension-release massage','Manual massage focused on areas with accumulated tension.'],['Relaxing massage','Gentle, continuous movements to encourage calm and relaxation.'],['Draining – circulatory massage','Rhythmic movements intended to create a feeling of lightness.'],['Body peeling ritual','Body exfoliation ritual to care for and soften the skin.'],['3-massage package','Three sessions to use at your own pace. Usual total: €120.']]],
 ['Wood therapy and pressotherapy','Body treatments available individually or as multi-session packages.',[
 ['Wood therapy · 1 session','Manual body technique using wooden tools.'],['Wood therapy · 5 sessions + 1 free','Six sessions for the price of five.'],['Pressotherapy · 1 session','Pressotherapy session for body care and wellbeing.'],['Pressotherapy · 4 sessions','Package with a 10% discount. Usual total: €60.'],['Pressotherapy · 6 sessions','Package with a 15% discount. Usual total: €90.'],['Pressotherapy · 8 sessions','Package with a 20% discount. Usual total: €120.'],['Cold wraps','Complementary body treatment using cold wraps.']]],
 ['Radiofrequency','Facial and body beauty treatments with complementary massage.',[
 ['Facial · 1 session','Facial radiofrequency with activating massage.'],['Facial · 4 sessions','Facial radiofrequency with activating massage and a 10% discount.'],['Facial · 6 sessions','Facial radiofrequency with activating massage and a 15% discount.'],['Facial · 8 sessions','Facial radiofrequency with activating massage and a 20% discount.'],['Body · 1 session','Body radiofrequency with contouring massage.'],['Body · 4 sessions','Body radiofrequency with contouring massage and a 10% discount.'],['Body · 6 sessions','Body radiofrequency with contouring massage and a 15% discount.'],['Body · 8 sessions','Body radiofrequency with contouring massage and a 20% discount.']]],
 ['Wellness therapies','Individual reflexology, reiki and personal guidance sessions.',[
 ['Reflexology · 1 session','Manual work on reflex points of the foot for general wellbeing.'],['Reiki · 1 session','Session focused on relaxation and personal wellbeing.'],['Tarot · 1-hour session','Individual personal guidance session.'],['Tarot · 30-minute session','Individual personal guidance session.']]],
 ['Beauty and facial care','Facial care, manicures and pedicures for different needs.',[
 ['Complete facial cleansing','Complete facial cleansing for regular skin care.'],['Vitality-Aquah ritual','Facial hydration and vitality ritual.'],['Gold ritual','Intensive facial care ritual.'],['Vitamin C ritual','Facial ritual with vitamin C.'],['Lifting ritual facial massage','Manual facial massage as part of a care ritual.'],['Collagen threads · first session','Facial beauty treatment with collagen threads.'],['Lash lift, lash tint and brow lamination','Combined eyelash and eyebrow care service.'],['Manicure · complete traditional','Hand care and traditional nail polish.'],['Manicure · semi-permanent','Manicure with semi-permanent polish.'],['Manicure · acrygel / soft gel','Manicure with an acrygel or soft gel finish.'],['Paraffin · 1 session','Paraffin treatment for hand care.'],['Paraffin · 6 sessions','Six-session paraffin package.'],['Pedicure · pedi spa','Spa care for feet.'],['Pedicure · pedi spa with polish','Spa pedicure with nail polish.'],['Pedicure · pedi spa permanent','Spa pedicure with permanent polish.']]],
 ['Aesthetic technology','Beauty technology services assessed individually.',[
 ['Laser hair removal','Laser hair removal by appointment.'],['Ultrasound','Beauty treatment using ultrasound.'],['Facial and body radiofrequency','Facial or body radiofrequency treatment.']]],
 ],
};
export function getGroups(language) {
  return SERVICE_GROUPS.map((group, gi) => {
    const translated = translatedGroups[language]?.[gi];
    return { ...group, label: translated?.[0] || group.label, intro: translated?.[1] || group.intro,
      items: group.items.map((item, ii) => ({ ...item, name: translated?.[2][ii][0] || item.name, desc: translated?.[2][ii][1] || item.desc,
        price: item.price === 'Consultar' ? UI[language].consult : item.price,
        detail: language === 'es' ? item.detail : item.detail === 'Cita previa' ? UI[language].appointment : item.detail.replace('sesiones', language === 'ca' ? 'sessions' : 'sessions').replace('sesión', language === 'ca' ? 'sessió' : 'session').replace('Tratamiento', language === 'ca' ? 'Tractament' : 'Treatment').replace('hora', language === 'ca' ? 'hora' : 'hour'),
      })),
    };
  });
}
const categoryKeys = ['massages', 'beauty', 'therapies'];
const categoryTranslations = {
 ca: [
 ['Massatges a Blanes adaptats a tu','Massatge relaxant, descontracturant i drenant-circulatori a Lluna Blanca. Preus des de 40 €. Consulta disponibilitat per WhatsApp o telèfon.','A Lluna Blanca cada massatge s’adapta a com arribes aquell dia. Abans de començar parlem amb tu per ajustar l’enfocament, el ritme i la pressió, amb un tracte proper i sense presses.'],
 ['Tractaments d’estètica a Blanes','Higiene facial, rituals, radiofreqüència, pressoteràpia, maderoteràpia, manicura i pedicura a Lluna Blanca. Consulta preus i reserva cita.','La Isa cuida la part d’estètica de Lluna Blanca amb serveis facials i corporals, manicura, pedicura i aparells estètics. Ens pots consultar quina opció encaixa millor amb tu abans de reservar.'],
 ['Teràpies naturals a Blanes','Reflexologia i reiki a Lluna Blanca, centre de benestar a Blanes. Sessions a 30 €. Atenció propera i reserva per WhatsApp o telèfon.','La Nuri acompanya les sessions de teràpies i benestar amb una atenció propera i personalitzada. Pots reservar reflexologia o reiki en un ambient tranquil al centre de Blanes.'],
 ],
 en: [
 ['Massage in Blanes, adapted to you','Relaxing, tension-release and draining/circulatory massage at Lluna Blanca in Blanes. Prices from €40. Ask about availability by WhatsApp or phone.','Every massage at Lluna Blanca is adapted to how you feel that day. Before we begin, we discuss the approach, pace and pressure with you, with warm, unhurried care.'],
 ['Beauty treatments in Blanes','Facial cleansing, rituals, radiofrequency, pressotherapy, wood therapy, manicures and pedicures at Lluna Blanca. Check prices and book an appointment.','Isa looks after beauty at Lluna Blanca, with facial and body services, manicures, pedicures and aesthetic technology. Ask us which option suits you before booking.'],
 ['Natural therapies in Blanes','Reflexology and reiki at Lluna Blanca, a wellness studio in Blanes. Sessions at €30. Warm care and appointment enquiries by WhatsApp or phone.','Nuri offers personal, welcoming care during wellness sessions. You can book reflexology or reiki in a calm setting in central Blanes.'],
 ],
};
const treatmentParents = { relaxing: 'massages', tension: 'massages', facial: 'beauty' };
const treatmentCopy = {
  es: {
    location: 'en Blanes',
    facialSearchName: 'Limpieza facial',
    relaxing: [
      'Nuri combina movimientos manuales suaves y continuos para ayudarte a desconectar.',
      'Antes de empezar, Nuri te pregunta qué zonas quieres trabajar y qué presión te resulta cómoda. Durante el masaje mantiene un ritmo pausado y adapta los movimientos a tus preferencias.',
    ],
    tension: [
      'Nuri centra el masaje manual en las zonas donde notas más tensión.',
      'La sesión empieza hablando de las zonas que quieres trabajar. Nuri ajusta la presión contigo y dedica más tiempo a esas zonas. Si prefieres un ritmo suave y continuo, puedes elegir el masaje relajante.',
    ],
    facial: [
      'Isa realiza la limpieza facial completa para el cuidado habitual de la piel.',
      'Isa te pregunta qué buscas y te explica cómo será la limpieza facial. Si te interesa un cuidado distinto, también puede orientarte sobre los rituales faciales disponibles en el centro.',
    ],
  },
  ca: {
    location: 'a Blanes',
    facialSearchName: 'Higiene facial',
    relaxing: [
      'La Nuri combina moviments manuals suaus i continus per ajudar-te a desconnectar.',
      'Abans de començar, la Nuri et pregunta quines zones vols treballar i quina pressió et resulta còmoda. Durant el massatge manté un ritme pausat i adapta els moviments a les teves preferències.',
    ],
    tension: [
      'La Nuri centra el massatge manual en les zones on notes més tensió.',
      'La sessió comença parlant de les zones que vols treballar. La Nuri ajusta la pressió amb tu i dedica més temps a aquestes zones. Si prefereixes un ritme suau i continu, pots triar el massatge relaxant.',
    ],
    facial: [
      'La Isa fa la higiene facial completa per a la cura habitual de la pell.',
      'La Isa et pregunta què busques i t’explica com serà la higiene facial. Si t’interessa una altra mena de cura, també et pot orientar sobre els rituals facials disponibles al centre.',
    ],
  },
  en: {
    location: 'in Blanes',
    facialSearchName: 'Facial cleansing',
    relaxing: [
      'Nuri uses gentle, continuous massage movements to help you unwind.',
      'Before the massage, Nuri asks which areas you would like to focus on and how much pressure feels comfortable. She keeps a steady, unhurried pace and adapts the movements to suit you.',
    ],
    tension: [
      'Nuri focuses the massage on the areas where you feel the most tension.',
      'The session starts with a conversation about the areas you would like Nuri to work on. She adjusts the pressure with you and spends more time on those areas. Choose the relaxing massage if you prefer a gentler, steady pace.',
    ],
    facial: [
      'Isa offers complete facial cleansing for regular skin care.',
      'Isa asks what you are looking for and explains what the facial cleansing involves. If you have a different type of facial care in mind, she can talk you through the other facial treatments available at the studio.',
    ],
  },
};
export function pageContent(key, language) {
 const ui = UI[language];
 if (key === 'home') return { title: `${ui.heroA} ${ui.heroB}`, description: ui.homeDescription };
 if (ui.legalTitles[key]) return { title: ui.legalTitles[key], description: `${ui.legalTitles[key]} · Lluna Blanca, ${CONTACT.addressFull}.` };
 const index = categoryKeys.indexOf(key);
 if (index !== -1) {
   const original = SERVICE_PAGES[routeFor(key, 'es')];
   const translated = categoryTranslations[language]?.[index];
   return { ...original, title: translated?.[0] || original.title, description: translated?.[1] || original.description, intro: translated?.[2] || original.intro,
     faqs: language === 'es' ? original.faqs.map(f => [f.q,f.a]) : [COPY[language].faq.items[index === 0 ? 1 : index === 1 ? 2 : 5], COPY[language].faq.items[3], COPY[language].faq.items[4]], parent: 'home' };
 }
 const parent = treatmentParents[key];
 if (parent) {
   const item = getGroups(language).flatMap(group => group.items).find(service => service.pageKey === key);
   const treatment = treatmentCopy[language];
   const [intro, explanation] = treatment[key];
   const searchName = key === 'facial' ? treatment.facialSearchName : item.name;
   const title = `${searchName} ${treatment.location}`;
   return {
     title,
     seoTitle: `${title} · ${item.price}`,
     description: `${title} · ${item.price}. ${intro} ${ui.whatsappBook}.`,
     intro, explanation, item, parent, groupIds: [],
     faqs: key === 'facial'
       ? [COPY[language].faq.items[2], COPY[language].faq.items[3], COPY[language].faq.items[4]]
       : [COPY[language].faq.items[1], COPY[language].faq.items[3], COPY[language].faq.items[4]],
   };
 }
 return { title: ui.notFound, description: ui.notFoundText };
}
