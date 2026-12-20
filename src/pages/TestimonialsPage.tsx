import React, { useState } from 'react';
import { ArrowRight, HeartHandshake, ChevronDown, Sparkles, X, ZoomIn } from 'lucide-react';
import type { PageId } from '../data/missionData';
import { useLanguage } from '../i18n';

interface TestimonialsPageProps {
  onNavigate: (page: PageId) => void;
}

type LanguageCopy = {
  eyebrow: string; title: string; intro: string; section: string; sectionIntro: string;
  read: string; close: string; viewPhoto: string; closePhoto: string; invitation: string; invitationText: string; contact: string;
  oldTitle: string; oldSubtitle: string; oldParagraphs: string[]; oldClosing: string;
  youngTitle: string; youngSubtitle: string; youngParagraphs: string[]; youngClosing: string;
  boyTitle: string; boySubtitle: string; boyImageAlt: string; boyParagraphs: string[]; boyClosing: string;
  photoNote: string;
};

const COPY: Record<'en' | 'fr' | 'es', LanguageCopy> = {
  en: {
    eyebrow: 'Stories of grace',
    title: 'Lives touched. Hope renewed.',
    intro: 'Every testimony is a reminder that the love of Christ is more than words: it is the Gospel shared and compassion put into action.',
    section: 'Voices from the mission field',
    sectionIntro: 'Read accounts of lives encountered through Harvest Field Gospel Mission’s evangelism, prayer and practical care.',
    read: 'Read the full testimony', close: 'Close testimony', viewPhoto: 'View photo', closePhoto: 'Close photo',
    invitation: 'Has Harvest Field been part of your story?',
    invitationText: 'We would be honoured to hear how the mission has encouraged, supported or impacted you.',
    contact: 'Share your story',
    oldTitle: 'The Old Man of Ubimini',
    oldSubtitle: 'A practical demonstration of the love of Christ',
    oldParagraphs: [
      'During one of our evangelistic outreaches, my wife and one of our pastors met an elderly man in an unfinished building without windows or doors. He was lying on a mat and wearing dirty, unpleasant-smelling clothes.',
      'After we shared the Gospel with him, he repented. With tears rolling down his face, he told us how his wife had left him after their house and belongings were destroyed by fire.',
      'Moved with compassion, my wife gave him her own King James Version (KJV) Bible, and the old man rejoiced greatly. Pastor Peter also took money from his pocket and gave it to him so he could buy a meal.',
      'We shared his needs with our team and set a date to visit him again with whatever the Lord would provide. We took a mattress from our home and several clothes from my wardrobe. Our brethren also brought food items and financial support. It was a joyful celebration when we arrived.',
      'This photograph shows the old man seated on our crusade ground, with my wife standing beside him, several months later when we visited the same Ubimini community in Emohua Local Government Area, Rivers State.',
      'The last time we saw him at one of our crusades, he was shivering from the cold. My wife went close to him and gave him her own cardigan—a practical demonstration of the love of Christ.',
      'He has now gone to be with the Lord. His story remains a reminder that the Gospel must also be demonstrated through practical love and compassion.'
    ],
    oldClosing: 'Join forces with us in the numerous harvest fields to preserve the harvest. ONLY JESUS MAKES THE DIFFERENCE.',
    youngTitle: 'Jesus Makes the Difference',
    youngSubtitle: 'A young life encouraged through prayer and the Gospel',
    youngParagraphs: [
      'We took the Gospel of Christ to Emmanuel College, Ebocha, in Ogba/Egbema/Ndoni Local Government Area, Rivers State.',
      'During the counselling session, several situations were addressed. One account I would like to share was that of a young student who spoke to me privately about her struggle with alcohol.',
      'She explained that she often heard a strange voice telling her to take sachets of alcoholic drink from her mother’s shop. What began with one sachet grew into a habit, and she said she sometimes took as many as three at once.',
      'I prayed passionately with her, and, as we testified, she was delivered from that bondage that same hour.',
      'Eight months later, we returned to the same school, and she confirmed that she had not taken alcohol again.',
      'Thank you for standing with us in the Gospel and helping us reach the younger generation with the message of Jesus Christ.'
    ],
    youngClosing: 'JESUS MAKES THE DIFFERENCE.',
    boyTitle: 'The Boy on the Tree',
    boySubtitle: 'A school-fees need met with compassion',
    boyImageAlt: 'A young student seated in a tree during a school outreach',
    boyParagraphs: [
      'During a visit to St. Michael School, which hosted four schools, our team noticed a primary school boy sitting in a tree during school hours, still wearing his uniform.',
      'When asked why, he replied, “For school fees drive, sir.” He explained that he did not live with his parents and had been sent home for unpaid fees the previous term, missing school until the examinations were over. His class teacher confirmed his account.',
      'By God’s grace, we paid his school fees that day so he could return to learning. We have continued to support the same boy whenever the need has arisen.',
      'Glory to Master Jesus, and thank you to everyone partnering with us to touch lives time and time again.'
    ],
    boyClosing: 'Your partnership helps keep children in school and hope alive. TO GOD BE THE GLORY.',
    photoNote: 'Photographs are illustrative mission and school-outreach images; they are not necessarily the individuals described in each testimony.'
  },
  fr: {
    eyebrow: 'Récits de grâce',
    title: 'Des vies touchées. Une espérance renouvelée.',
    intro: 'Chaque témoignage rappelle que l’amour du Christ ne se limite pas aux paroles : c’est l’Évangile annoncé et la compassion mise en pratique.',
    section: 'Voix du terrain missionnaire',
    sectionIntro: 'Découvrez des récits de personnes rencontrées grâce à l’évangélisation, à la prière et à l’aide concrète de Harvest Field Gospel Mission.',
    read: 'Lire le témoignage complet', close: 'Fermer le témoignage', viewPhoto: 'Voir la photo', closePhoto: 'Fermer la photo',
    invitation: 'Harvest Field fait-il partie de votre histoire ?',
    invitationText: 'Nous serions honorés de savoir comment la mission vous a encouragé, soutenu ou marqué.',
    contact: 'Partager votre témoignage',
    oldTitle: 'Le vieil homme d’Ubimini',
    oldSubtitle: 'Une démonstration concrète de l’amour du Christ',
    oldParagraphs: [
      'Lors d’une campagne d’évangélisation, mon épouse et l’un de nos pasteurs ont rencontré un homme âgé dans un bâtiment inachevé, sans fenêtres ni portes. Il était couché sur une natte et portait des vêtements sales qui dégageaient une mauvaise odeur.',
      'Après lui avoir annoncé l’Évangile, il s’est repenti. Les larmes aux yeux, il nous a raconté que son épouse l’avait quitté après que leur maison et leurs biens eurent été détruits par un incendie.',
      'Émue de compassion, mon épouse lui a offert sa propre Bible King James (KJV), ce qui l’a rempli de joie. Le pasteur Peter lui a également donné de l’argent pour qu’il puisse acheter un repas.',
      'Nous avons présenté ses besoins à notre équipe et fixé une date pour lui rendre visite avec ce que le Seigneur nous permettrait d’apporter. Nous avons pris un matelas de notre maison et plusieurs vêtements de ma garde-robe. Nos frères et sœurs ont aussi apporté des vivres et une aide financière. Notre arrivée fut un moment de grande joie.',
      'Cette photo montre le vieil homme assis sur notre terrain de campagne, avec mon épouse à ses côtés, plusieurs mois plus tard, lors de notre visite dans la communauté d’Ubimini, dans la zone administrative locale d’Emohua, État de Rivers.',
      'La dernière fois que nous l’avons vu lors d’une de nos campagnes, il tremblait de froid. Mon épouse s’est approchée de lui et lui a donné son propre cardigan : une démonstration concrète de l’amour du Christ.',
      'Il est maintenant auprès du Seigneur. Son histoire nous rappelle que l’Évangile doit aussi se manifester par un amour concret et la compassion.'
    ],
    oldClosing: 'Unissez vos forces aux nôtres dans les nombreux champs de moisson afin de préserver la récolte. JÉSUS SEUL FAIT LA DIFFÉRENCE.',
    youngTitle: 'Jésus fait la différence',
    youngSubtitle: 'Une jeune vie encouragée par la prière et l’Évangile',
    youngParagraphs: [
      'Nous avons apporté l’Évangile du Christ au collège Emmanuel, à Ebocha, dans la zone administrative locale d’Ogba/Egbema/Ndoni, État de Rivers.',
      'Pendant la séance de conseil, plusieurs situations ont été prises en charge. Je souhaite partager le témoignage d’une jeune élève qui m’a parlé en privé de son combat contre l’alcool.',
      'Elle a expliqué qu’elle entendait souvent une voix étrange lui disant de prendre des sachets de boisson alcoolisée dans la boutique de sa mère. Ce qui avait commencé par un sachet était devenu une habitude, et elle disait en prendre parfois jusqu’à trois à la fois.',
      'J’ai prié avec ferveur avec elle et, selon notre témoignage, elle a été délivrée de cette emprise au cours de cette même heure.',
      'Huit mois plus tard, nous sommes retournés dans la même école et elle a confirmé qu’elle n’avait plus consommé d’alcool.',
      'Merci de vous tenir à nos côtés dans l’Évangile et de nous aider à atteindre la jeune génération avec le message de Jésus-Christ.'
    ],
    youngClosing: 'JÉSUS FAIT LA DIFFÉRENCE.',
    boyTitle: 'Le garçon dans l’arbre',
    boySubtitle: 'Des frais de scolarité pris en charge avec compassion',
    boyImageAlt: 'Un jeune élève assis dans un arbre lors d’une action scolaire',
    boyParagraphs: [
      'Lors d’une visite à l’école St. Michael, qui accueillait quatre établissements scolaires, notre équipe a remarqué un élève du primaire assis dans un arbre pendant les heures de classe, toujours vêtu de son uniforme.',
      'Interrogé sur la raison de sa présence, il a répondu : « Pour la collecte des frais de scolarité, monsieur. » Il a expliqué qu’il ne vivait pas avec ses parents et qu’au trimestre précédent, il avait été renvoyé chez lui faute de paiement, sans pouvoir retourner en classe avant la fin des examens. Son enseignant a confirmé son récit.',
      'Par la grâce de Dieu, nous avons payé ses frais de scolarité ce jour-là afin qu’il puisse reprendre les cours. Nous avons continué à soutenir ce même garçon chaque fois que le besoin s’est présenté.',
      'Gloire au Maître Jésus, et merci à tous ceux qui s’associent à nous pour toucher des vies, encore et encore.'
    ],
    boyClosing: 'Votre partenariat aide les enfants à poursuivre leur scolarité et à garder espoir. À DIEU SOIT LA GLOIRE.',
    photoNote: 'Les photos illustrent les activités missionnaires et scolaires ; elles ne représentent pas nécessairement les personnes décrites dans chaque témoignage.'
  },
  es: {
    eyebrow: 'Historias de gracia',
    title: 'Vidas transformadas. Esperanza renovada.',
    intro: 'Cada testimonio nos recuerda que el amor de Cristo es más que palabras: es compartir el Evangelio y poner la compasión en acción.',
    section: 'Voces del campo misionero',
    sectionIntro: 'Lee relatos de personas encontradas mediante la evangelización, la oración y la ayuda práctica de Harvest Field Gospel Mission.',
    read: 'Leer el testimonio completo', close: 'Cerrar testimonio', viewPhoto: 'Ver foto', closePhoto: 'Cerrar foto',
    invitation: '¿Harvest Field ha sido parte de tu historia?',
    invitationText: 'Nos encantaría saber cómo la misión te ha animado, apoyado o impactado.',
    contact: 'Compartir tu historia',
    oldTitle: 'El anciano de Ubimini',
    oldSubtitle: 'Una demostración práctica del amor de Cristo',
    oldParagraphs: [
      'Durante una jornada de evangelización, mi esposa y uno de nuestros pastores conocieron a un hombre mayor en un edificio sin terminar, sin ventanas ni puertas. Estaba acostado sobre una estera y llevaba ropa sucia y con mal olor.',
      'Después de compartir el Evangelio con él, se arrepintió. Con lágrimas en el rostro, nos contó que su esposa lo había dejado después de que un incendio destruyera su casa y sus pertenencias.',
      'Conmovida por la compasión, mi esposa le regaló su propia Biblia King James (KJV), y el anciano se llenó de alegría. El pastor Peter también sacó dinero de su bolsillo y se lo dio para que pudiera comprar comida.',
      'Compartimos sus necesidades con nuestro equipo y fijamos una fecha para visitarlo de nuevo con lo que el Señor nos permitiera llevar. Llevamos un colchón de nuestra casa y varias prendas de mi armario. Nuestros hermanos también aportaron alimentos y ayuda económica. Nuestra llegada fue motivo de gran alegría.',
      'Esta fotografía muestra al anciano sentado en el terreno de nuestra campaña, con mi esposa a su lado, meses después, cuando visitamos nuevamente la comunidad de Ubimini, en el Área de Gobierno Local de Emohua, estado de Rivers.',
      'La última vez que lo vimos en una de nuestras campañas, temblaba de frío. Mi esposa se acercó y le entregó su propio cárdigan: una demostración práctica del amor de Cristo.',
      'Ahora está con el Señor. Su historia nos recuerda que el Evangelio también debe demostrarse mediante el amor práctico y la compasión.'
    ],
    oldClosing: 'Únete a nosotros en los numerosos campos de cosecha para preservar la cosecha. SOLO JESÚS HACE LA DIFERENCIA.',
    youngTitle: 'Jesús hace la diferencia',
    youngSubtitle: 'Una joven recibió ánimo mediante la oración y el Evangelio',
    youngParagraphs: [
      'Llevamos el Evangelio de Cristo al Emmanuel College, en Ebocha, en el Área de Gobierno Local de Ogba/Egbema/Ndoni, estado de Rivers.',
      'Durante la sesión de orientación se atendieron varias situaciones. Quiero compartir el caso de una estudiante que habló conmigo en privado sobre su lucha con el alcohol.',
      'Explicó que a menudo escuchaba una voz extraña que le decía que tomara sobres de bebida alcohólica de la tienda de su madre. Lo que comenzó con un sobre se convirtió en un hábito, y dijo que a veces tomaba hasta tres a la vez.',
      'Oré fervientemente con ella y, según nuestro testimonio, fue liberada de esa atadura durante esa misma hora.',
      'Ocho meses después regresamos a la misma escuela y ella confirmó que no había vuelto a consumir alcohol.',
      'Gracias por permanecer a nuestro lado en el Evangelio y ayudarnos a alcanzar a la generación joven con el mensaje de Jesucristo.'
    ],
    youngClosing: 'JESÚS HACE LA DIFERENCIA.',
    boyTitle: 'El niño en el árbol',
    boySubtitle: 'Una necesidad escolar atendida con compasión',
    boyImageAlt: 'Un joven estudiante sentado en un árbol durante una jornada escolar',
    boyParagraphs: [
      'Durante una visita a las instalaciones de St. Michael School, que albergaban cuatro escuelas, nuestro equipo vio a un alumno de primaria sentado en un árbol durante el horario escolar y todavía con su uniforme.',
      'Cuando le preguntamos por qué estaba allí, respondió: «Por la campaña para pagar las cuotas escolares, señor». Explicó que no vivía con sus padres y que el trimestre anterior lo habían enviado a casa por falta de pago; no pudo volver a clases hasta después de los exámenes. Su maestro confirmó lo que contó.',
      'Por la gracia de Dios, pagamos sus cuotas escolares ese mismo día para que pudiera regresar a estudiar. Hemos seguido ayudando al mismo niño cada vez que ha surgido la necesidad.',
      'Gloria al Maestro Jesús, y gracias a todos los que colaboran con nosotros para transformar vidas una y otra vez.'
    ],
    boyClosing: 'Tu colaboración ayuda a que los niños sigan estudiando y mantengan viva la esperanza. TODA LA GLORIA SEA PARA DIOS.',
    photoNote: 'Las fotografías ilustran actividades misioneras y escolares; no necesariamente muestran a las personas descritas en cada testimonio.'
  }
};

const StoryCard: React.FC<{
  image: string; imageAlt: string; title: string; subtitle: string;
  paragraphs: string[]; closing: string; readLabel: string; closeLabel: string;
  index: string; viewPhoto: string; closePhoto: string;
}> = ({ image, imageAlt, title, subtitle, paragraphs, closing, readLabel, closeLabel, index, viewPhoto, closePhoto }) => {
  const [expanded, setExpanded] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-[#dce5e2] bg-white shadow-[0_18px_50px_rgba(7,56,107,0.07)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e8f2ef] sm:aspect-[4/3]">
        <button
          type="button"
          onClick={() => setImageOpen(true)}
          aria-label={`${viewPhoto}: ${title}`}
          className="group relative block h-full w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#e5b94f]"
        >
          <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]" />
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-black/75 to-transparent px-4 pb-4 pt-12 text-sm font-semibold text-white">
            <ZoomIn className="h-4 w-4" aria-hidden="true" /> View photo
          </span>
        </button>
        <span className="pointer-events-none absolute left-5 top-5 rounded-full bg-[#07386b]/90 px-4 py-2 text-xs font-bold tracking-[0.16em] text-white">{index}</span>
      </div>
      {imageOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setImageOpen(false)}
        >
          <button
            type="button"
            onClick={() => setImageOpen(false)}
            aria-label={closePhoto}
            className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#07386b] shadow-xl transition hover:bg-[#e5b94f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <div className="flex h-full w-full max-w-7xl flex-col items-center justify-center gap-3" onClick={(event) => event.stopPropagation()}>
            <img src={image} alt={imageAlt} className="max-h-[84vh] max-w-full rounded-lg object-contain shadow-2xl" />
            <p className="max-w-3xl px-4 text-center text-sm font-semibold text-white sm:text-base">{title}</p>
          </div>
        </div>
      )}
      <div className="p-6 sm:p-8 lg:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#008064]">{subtitle}</p>
        <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-[#07386b] sm:text-3xl">{title}</h3>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
          {(expanded ? paragraphs : paragraphs.slice(0, 2)).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {expanded && <p className="rounded-2xl bg-[#edf3f1] p-5 font-semibold leading-relaxed text-[#07386b]">{closing}</p>}
        </div>
        <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#008064]/25 px-5 py-2.5 text-sm font-semibold text-[#00745d] transition hover:bg-[#edf3f1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008064]">
          {expanded ? closeLabel : readLabel}
          <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const copy = COPY[language as keyof typeof COPY] ?? COPY.en;
  return (
    <main className="bg-[#f7f8f5]">
      <section className="relative isolate overflow-hidden bg-[#07386b] text-white">
        <div aria-hidden="true" className="absolute inset-0 opacity-20">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/30" />
          <div className="absolute -right-4 -top-12 h-52 w-52 rounded-full border border-white/30" />
          <div className="absolute -bottom-36 left-[-4rem] h-80 w-80 rounded-full bg-[#008064]/50 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#e5b94f]"><Sparkles className="h-4 w-4" aria-hidden="true" />{copy.eyebrow}</p>
          <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{copy.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-blue-50/85 sm:text-lg">{copy.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="mb-9 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#008064]">{copy.eyebrow}</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#07386b] sm:text-4xl">{copy.section}</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{copy.sectionIntro}</p>
        </div>
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-2">
          <StoryCard image="/assets/field/mission-outreach-team.jpeg" imageAlt="Harvest Field mission outreach team serving in a community" title={copy.oldTitle} subtitle={copy.oldSubtitle} paragraphs={copy.oldParagraphs} closing={copy.oldClosing} readLabel={copy.read} closeLabel={copy.close} index="01" viewPhoto={copy.viewPhoto} closePhoto={copy.closePhoto} />
          <StoryCard image="/assets/field/school-outreach-counseling.jpeg" imageAlt="School outreach counselling activity" title={copy.youngTitle} subtitle={copy.youngSubtitle} paragraphs={copy.youngParagraphs} closing={copy.youngClosing} readLabel={copy.read} closeLabel={copy.close} index="02" viewPhoto={copy.viewPhoto} closePhoto={copy.closePhoto} />
          <StoryCard image="/assets/field/student-under-tree.jpeg" imageAlt={copy.boyImageAlt} title={copy.boyTitle} subtitle={copy.boySubtitle} paragraphs={copy.boyParagraphs} closing={copy.boyClosing} readLabel={copy.read} closeLabel={copy.close} index="03" viewPhoto={copy.viewPhoto} closePhoto={copy.closePhoto} />
        </div>
        <p className="mt-6 text-xs text-slate-500">{copy.photoNote}</p>
        <div className="mt-12 grid gap-6 rounded-3xl bg-[#edf3f1] p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#008064] sm:flex"><HeartHandshake className="h-6 w-6" aria-hidden="true" /></div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#07386b]">{copy.invitation}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{copy.invitationText}</p>
            </div>
          </div>
          <button type="button" onClick={() => onNavigate('contact')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c9183e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a31333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#07386b] focus-visible:ring-offset-2">
            {copy.contact} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
};
