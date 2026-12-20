import type { JournalPost } from './missionData';
import type { Language } from '../i18n';

type JournalCopy = Partial<Pick<JournalPost,
  'category' | 'title' | 'subtitle' | 'authorRole' | 'readTime' |
  'coverCaption' | 'excerpt' | 'body' | 'marginNote'
>>;

const journalCopy: Record<'fr' | 'es' | 'de' | 'pt' | 'ha' | 'sw', Record<string, JournalCopy>> = {
  fr: {
    "kingdom-advancement-12": { category: "Méditation", title: "Pour quoi travaillons-nous ? | Kingdom Advancement 12", subtitle: "Une méditation sur Jean 6,27 et le travail qui demeure pour la vie éternelle.", authorRole: "Kingdom Advancement", readTime: "2 min de lecture", coverCaption: "Un orateur de Harvest Field partage un message avec des élèves lors d’une conférence.", excerpt: "Pour quoi travaillez-vous ? Méditez sur Jean 6,27 et l’appel à gagner des âmes par une œuvre qui demeure pour la vie éternelle.", marginNote: {"heading":"Passage biblique","detail":"Jean 6,27 nous appelle à travailler non pour ce qui périt, mais pour ce qui demeure jusque dans la vie éternelle."} },

    'post-1': {
      category: 'Récits de mission' as JournalPost['category'],
      title: 'Sur les traces de Linde-Massa et Maroua : faire avancer l’Évangile dans le nord du Cameroun',
      subtitle: 'Un aperçu des champs missionnaires déclarés par le ministère dans le nord du Cameroun',
      authorRole: 'Fondateur',
      readTime: '5 min de lecture',
      coverCaption: 'Fig. 1 — Un rassemblement communautaire dans le champ missionnaire du nord du Cameroun.',
      excerpt: 'Une présentation de la présence missionnaire du ministère et des photographies prises à Linde-Massa et Maroua, dans le nord du Cameroun.',
      body: [
        'Harvest Field Gospel Mission International est basée à Omoku, dans l’État de Rivers, au Nigeria. Les documents de terrain du ministère mentionnent également Linde-Massa et Maroua, dans le nord du Cameroun, parmi ses lieux de mission.',
        'Le ministère décrit son travail comme une œuvre de proclamation de l’Évangile, d’encouragement des croyants et de service aux communautés. Les photographies de la galerie de terrain témoignent visuellement de certaines activités et rencontres du ministère.',
        'L’approche déclarée du ministère comprend l’évangélisation et la formation des croyants à la pratique du témoignage chrétien. Les calendriers précis des programmes et les résultats locaux ne sont pas détaillés ici.',
        'Toute personne souhaitant en savoir plus sur le travail du ministère ou sur les possibilités de participation peut contacter directement la mission.',
      ],
      marginNote: { heading: 'Repères de terrain', detail: 'Linde-Massa et Maroua, dans le nord du Cameroun, figurent parmi les lieux mentionnés dans les documents de terrain du ministère.' },
    },
    'post-2': {
      category: 'Jeunesse et écoles' as JournalPost['category'],
      title: 'Toucher les élèves avant que le monde ne le fasse : au cœur de nos actions scolaires',
      subtitle: 'Pourquoi les établissements secondaires et les conférences d’étudiants restent au cœur du mandat de Harvest Field',
      authorRole: 'Mobilisation des jeunes et des étudiants',
      readTime: '4 min de lecture',
      coverCaption: 'Fig. 2 — Prière personnelle et accompagnement des élèves lors d’une action scolaire intensive dans l’État de Rivers.',
      excerpt: 'Les élèves d’aujourd’hui font face à de fortes pressions scolaires, sociales et spirituelles. Nos équipes jeunesse et étudiants apportent des conseils bibliques et une foi vivante directement dans les établissements.',
      body: [
        'Harvest Field Gospel Mission International compte les actions auprès des écoles et des jeunes parmi ses activités ministérielles. Le ministère est basé à Omoku, dans l’État de Rivers, au Nigeria.',
        'L’approche déclarée du ministère comprend des programmes d’évangélisation scolaire et des échanges pratiques autour de l’Évangile. Son travail comprend également le conseil et le ministère de prière.',
        'Le ministère mentionne aussi les conférences et la formation des croyants parmi ses activités. Pour obtenir les informations actuelles sur les programmes, veuillez contacter la mission.',
      ],
      marginNote: { heading: 'Axe du programme', detail: 'Les activités déclarées du ministère comprennent l’évangélisation scolaire, les conférences pour les jeunes et le conseil.' },
    },
    'post-3': {
      category: 'Récits de mission' as JournalPost['category'],
      title: 'Les Porteurs de Gloire : bâtir des liens missionnaires en Afrique francophone',
      subtitle: 'Regards sur les missions en République du Tchad et les rencontres de prière et d’édification en Côte d’Ivoire',
      authorRole: 'Fondateur',
      readTime: '5 min de lecture',
      coverCaption: 'Fig. 3 — Invitation à la conférence « Les Porteurs de Gloire » (Prière, Enseignement et Impartation) en Côte d’Ivoire.',
      excerpt: 'La langue et les frontières nationales ne limitent pas la Grande Mission. Découvrez l’engagement de Harvest Field dans la prière, l’enseignement et les rencontres en République du Tchad et en Côte d’Ivoire.',
      body: [
        'Harvest Field Gospel Mission International mentionne le Nigeria, le Cameroun, le Tchad et la Côte d’Ivoire dans ses documents missionnaires. Son travail est centré sur l’annonce de l’Évangile et la formation des croyants.',
        'Les photographies et publications du ministère comprennent une conférence en Côte d’Ivoire intitulée Les Porteurs de Gloire, ainsi que des rencontres missionnaires et de louange au Tchad. Ces documents reflètent l’intérêt déclaré du ministère pour l’évangélisation, la prière et l’enseignement.',
        'Le ministère accueille les demandes de renseignements des églises et des personnes qui souhaitent découvrir son travail missionnaire et les possibilités d’y participer.',
      ],
      marginNote: { heading: 'Présence régionale', detail: 'Les documents du ministère mentionnent le Nigeria, le Cameroun, le Tchad et la Côte d’Ivoire.' },
    },
    'post-4': {
      category: 'Formation de disciples' as JournalPost['category'],
      title: 'Partir, prier ou soutenir : former des ouvriers à la Harvest Field Academy',
      subtitle: 'Présentation de l’engagement du ministère à former et équiper les croyants',
      authorRole: 'Ministère',
      readTime: '4 min de lecture',
      coverCaption: 'Fig. 4 — Formation biblique et préparation missionnaire à Harvest Field Gospel Mission International.',
      excerpt: 'Découvrez la Harvest Field Academy et l’engagement du ministère à équiper les croyants pour une évangélisation efficace.',
      body: [
        'La moisson est abondante, mais Jésus a expressément demandé à ses disciples de prier pour des ouvriers : des personnes qui comprennent le message de la croix et la discipline nécessaire pour le transmettre fidèlement.',
        'La Harvest Field Academy s’inscrit dans l’engagement du ministère à équiper les croyants de connaissances utiles à l’évangélisation. Le ministère organise également des conférences et des activités de formation de disciples.',
        'Le ministère accueille les demandes de personnes qui souhaitent en savoir plus sur ses activités de formation et son travail missionnaire.',
      ],
      marginNote: { heading: 'Lieu de rencontre', detail: 'Pour obtenir des informations actuelles sur les activités de la Harvest Field Academy et les modalités de rencontre, veuillez contacter la mission.' },
    },
    'post-5': {
      category: 'Méditation' as JournalPost['category'],
      title: 'As-tu rencontré Jésus ? Une invitation ouverte à la paix et à une vie nouvelle',
      subtitle: 'Une parole pastorale de notre mission à toute personne en quête de pardon, de sens et de grâce',
      authorRole: 'Président et fondateur',
      readTime: '3 min de lecture',
      coverCaption: 'Fig. 5 — Prière personnelle et accompagnement pastoral pour ceux qui répondent à l’appel du Christ.',
      excerpt: 'Avant les programmes, les conférences et les voyages, notre mission commence par une question personnelle : as-tu rencontré Jésus ? Il est prêt à t’accueillir tel que tu es.',
      body: [
        'Au milieu des responsabilités quotidiennes, des regrets silencieux ou des questions sans réponse sur le sens de la vie, il est facile de penser que Dieu attend que tu te répares avant de t’approcher de lui. Pourtant, l’Évangile annonce exactement le contraire.',
        'Jésus-Christ est prêt à t’accueillir aujourd’hui tel que tu es. Tu n’as pas besoin d’attendre une date particulière ni de franchir seul la porte d’une église. Où que tu lises ces mots, tu peux lui confesser sincèrement tes péchés, lui demander de purifier ton cœur et choisir de le suivre comme Seigneur et Sauveur.',
        'Si tu as fait cette prière aujourd’hui — ou si tu souhaites parler avec quelqu’un et examiner les Écritures ensemble — tu peux contacter Harvest Field Gospel Mission International grâce aux coordonnées figurant sur ce site.',
      ],
      marginNote: { heading: 'Accompagnement pastoral', detail: 'Veuillez contacter la mission pour toute demande de conseil et de soutien dans la prière.' },
    },
  },
  es: {
    "kingdom-advancement-12": { category: "Devocional", title: "¿Para qué estamos trabajando? | Kingdom Advancement 12", subtitle: "Una reflexión devocional sobre Juan 6:27 y la labor que permanece para la vida eterna.", authorRole: "Kingdom Advancement", readTime: "2 min de lectura", coverCaption: "Un predicador de Harvest Field comparte un mensaje con estudiantes en una conferencia.", excerpt: "¿Por qué estás trabajando? Reflexiona sobre Juan 6:27 y el llamado a ganar almas mediante una labor que permanece para la vida eterna.", marginNote: {"heading":"Texto bíblico","detail":"Juan 6:27 nos llama a trabajar no por lo que perece, sino por lo que permanece para la vida eterna."} },

    'post-1': {
      category: 'Crónicas misioneras' as JournalPost['category'],
      title: 'Huellas en Linde-Massa y Maroua: el avance del Evangelio en el norte de Camerún',
      subtitle: 'Una mirada a los campos misioneros que el ministerio identifica en el norte de Camerún',
      authorRole: 'Fundador',
      readTime: '5 min de lectura',
      coverCaption: 'Fig. 1 — Una reunión comunitaria en el campo misionero del norte de Camerún.',
      excerpt: 'Una introducción a la presencia misionera del ministerio y a las fotografías de campo de Linde-Massa y Maroua, en el norte de Camerún.',
      body: [
        'Harvest Field Gospel Mission International tiene su sede en Omoku, estado de Rivers, Nigeria. Los materiales de campo del ministerio también identifican Linde-Massa y Maroua, en el norte de Camerún, entre sus lugares de misión.',
        'El ministerio describe su labor como compartir el Evangelio, animar a los creyentes y servir a las comunidades. Las fotografías de la galería de campo ofrecen un registro visual de algunas actividades y reuniones del ministerio.',
        'El enfoque declarado del ministerio incluye la evangelización y la preparación de los creyentes para compartir su fe de manera práctica. Aquí no se especifican calendarios de programas ni resultados locales.',
        'Quienes deseen conocer más sobre la labor del ministerio o las formas de participar pueden comunicarse directamente con la misión.',
      ],
      marginNote: { heading: 'Ubicaciones de campo', detail: 'Linde-Massa y Maroua, en el norte de Camerún, figuran entre los lugares identificados en los materiales de campo del ministerio.' },
    },
    'post-2': {
      category: 'Juventud y escuelas' as JournalPost['category'],
      title: 'Llegar a las aulas antes que el mundo: nuestras jornadas intensivas en las escuelas',
      subtitle: 'Por qué las escuelas secundarias y las conferencias estudiantiles siguen siendo fundamentales para la misión de Harvest Field',
      authorRole: 'Movilización juvenil y estudiantil',
      readTime: '4 min de lectura',
      coverCaption: 'Fig. 2 — Oración personal y orientación a estudiantes durante una jornada escolar intensiva en el estado de Rivers.',
      excerpt: 'Los estudiantes de hoy afrontan fuertes presiones académicas, sociales y espirituales. Nuestros equipos juveniles y estudiantiles llevan consejo bíblico y una fe viva directamente a las escuelas.',
      body: [
        'Harvest Field Gospel Mission International incluye las actividades con escuelas y jóvenes entre sus labores ministeriales. El ministerio tiene su sede en Omoku, estado de Rivers, Nigeria.',
        'El enfoque declarado del ministerio incluye programas de alcance escolar y encuentros prácticos para compartir el Evangelio. Su labor también incluye consejería y oración.',
        'El ministerio también identifica las conferencias y la formación de creyentes como parte de su trabajo. Para conocer los detalles actuales de los programas, comuníquese con la misión.',
      ],
      marginNote: { heading: 'Área del programa', detail: 'Las actividades declaradas del ministerio incluyen alcance escolar, conferencias juveniles y consejería.' },
    },
    'post-3': {
      category: 'Crónicas misioneras' as JournalPost['category'],
      title: 'Les Porteurs de Gloire: colaboración misionera en África occidental y central francófona',
      subtitle: 'Reflexiones sobre las misiones en la República del Chad y los encuentros de oración y edificación en Costa de Marfil',
      authorRole: 'Fundador',
      readTime: '5 min de lectura',
      coverCaption: 'Fig. 3 — Invitación a la conferencia «Les Porteurs de Gloire» (Oración, Enseñanza e Impartición) en Costa de Marfil.',
      excerpt: 'El idioma y las fronteras nacionales no limitan la Gran Comisión. Una mirada al trabajo de Harvest Field mediante la oración, la enseñanza y los encuentros en Chad y Costa de Marfil.',
      body: [
        'Harvest Field Gospel Mission International identifica a Nigeria, Camerún, Chad y Costa de Marfil en sus materiales misioneros. Su labor se centra en compartir el Evangelio y capacitar a los creyentes.',
        'Las fotografías y publicaciones del ministerio incluyen una conferencia en Costa de Marfil titulada Les Porteurs de Gloire, así como reuniones misioneras y de adoración en Chad. Estos materiales reflejan el interés declarado del ministerio por la evangelización, la oración y la enseñanza.',
        'El ministerio recibe consultas de iglesias y personas que desean conocer más sobre su labor misionera y las oportunidades de participar.',
      ],
      marginNote: { heading: 'Alcance regional', detail: 'Los materiales del ministerio identifican a Nigeria, Camerún, Chad y Costa de Marfil.' },
    },
    'post-4': {
      category: 'Discipulado' as JournalPost['category'],
      title: 'Ir, orar o apoyar: preparando obreros en Harvest Field Academy',
      subtitle: 'Una introducción al compromiso del ministerio de capacitar y equipar a los creyentes',
      authorRole: 'Ministerio',
      readTime: '4 min de lectura',
      coverCaption: 'Fig. 4 — Formación bíblica y preparación misionera en Harvest Field Gospel Mission International.',
      excerpt: 'Conozca Harvest Field Academy y el compromiso del ministerio de equipar a los creyentes para una evangelización eficaz.',
      body: [
        'La mies es mucha, pero Jesús pidió expresamente a sus discípulos que oraran por obreros: personas que comprendan tanto el mensaje de la cruz como la disciplina necesaria para llevarlo fielmente.',
        'Harvest Field Academy forma parte del compromiso del ministerio de equipar a los creyentes con conocimientos para una evangelización eficaz. El ministerio también realiza conferencias y actividades de discipulado.',
        'El ministerio recibe consultas de quienes desean conocer más sobre sus actividades de formación y su labor misionera.',
      ],
      marginNote: { heading: 'Lugar de reunión', detail: 'Para obtener información actualizada sobre las actividades de Harvest Field Academy y los lugares de reunión, comuníquese con la misión.' },
    },
    'post-5': {
      category: 'Devocional' as JournalPost['category'],
      title: '¿Has conocido a Jesús? Una invitación abierta a la paz y a una vida nueva',
      subtitle: 'Una palabra pastoral de nuestra misión para quienes buscan perdón, propósito y gracia',
      authorRole: 'Presidente y fundador',
      readTime: '3 min de lectura',
      coverCaption: 'Fig. 5 — Oración personal y acompañamiento pastoral para quienes responden al llamado de Cristo.',
      excerpt: 'Antes de los programas, las conferencias o los viajes, nuestra misión comienza con una pregunta personal: ¿has conocido a Jesús? Él está dispuesto a recibirte tal como eres.',
      body: [
        'En medio de las responsabilidades diarias, los remordimientos silenciosos o las preguntas sin respuesta sobre el rumbo de la vida, es fácil pensar que Dios espera que primero arregles tu vida antes de acercarte a Él. Sin embargo, el Evangelio anuncia exactamente lo contrario.',
        'Jesucristo está dispuesto a recibirte hoy tal como eres. No necesitas esperar una fecha especial ni entrar primero en una iglesia por tu cuenta. Dondequiera que estés leyendo estas palabras, puedes confesarle sinceramente tus pecados, pedirle que limpie tu corazón y decidir seguirlo como Señor y Salvador.',
        'Si hoy has hecho esa oración —o deseas hablar con alguien y estudiar las Escrituras— puedes comunicarte con Harvest Field Gospel Mission International mediante los datos de contacto de este sitio web.',
      ],
      marginNote: { heading: 'Acompañamiento pastoral', detail: 'Comuníquese con la misión para solicitar orientación y apoyo en oración.' },
    },
  },
  de: {
    "kingdom-advancement-12": { category: "Andacht" as JournalPost['category'], title: "Wofür arbeiten wir? | Kingdom Advancement 12", subtitle: "Eine Andacht über Johannes 6,27 und Arbeit, die zum ewigen Leben bleibt.", authorRole: "Kingdom Advancement", readTime: "2 Min. Lesezeit", coverCaption: "Ein Sprecher von Harvest Field verkündet Schülern bei einer Konferenz eine Botschaft.", excerpt: "Wofür setzt du dich ein? Denke über Johannes 6,27 und den Auftrag nach, Menschen durch Arbeit zu gewinnen, die zum ewigen Leben bleibt.", marginNote: {"heading":"Bibelstelle","detail":"Johannes 6,27 ruft uns dazu auf, nicht für Vergängliches, sondern für das zu arbeiten, was zum ewigen Leben bleibt."} },
    "post-1": { category: "Feldberichte" as JournalPost['category'], title: "Auf den Spuren von Linde-Massa und Maroua: Das Evangelium im Norden Kameruns voranbringen", subtitle: "Ein Einblick in die vom Missionswerk genannten Einsatzgebiete im Norden Kameruns", authorRole: "Gründer", readTime: "5 Min. Lesezeit", coverCaption: "Abb. 1 — Eine Gemeindeversammlung im Missionsgebiet im Norden Kameruns.", excerpt: "Ein Überblick über die Missionsarbeit und Feldaufnahmen aus Linde-Massa und Maroua im Norden Kameruns.", marginNote: {"heading":"Einsatzorte","detail":"Linde-Massa und Maroua im Norden Kameruns gehören zu den Orten, die in den Feldunterlagen des Missionswerks genannt werden."} },
    "post-2": { category: "Jugend und Schulen" as JournalPost['category'], title: "2025 Allgemeine Schülerkonferenz", subtitle: "Warum weiterführende Schulen und Schülerkonferenzen ein Kernstück des Auftrags von Harvest Field bleiben", authorRole: "Jugend- und Campusmobilisierung", readTime: "4 Min. Lesezeit", coverCaption: "Abb. 2 — Schüler beten bei einer Schulversammlung mit einem Mitarbeiter der Mission.", excerpt: "Schüler stehen heute vor großen schulischen, sozialen und geistlichen Herausforderungen. Unsere Jugend- und Schülerteams bringen biblische Orientierung und gelebten Glauben direkt in die Schulen.", marginNote: {"heading":"Arbeitsbereich","detail":"Zu den erklärten Aktivitäten des Missionswerks gehören Schulprogramme, Jugendkonferenzen und seelsorgerliche Begleitung."} },
  },
    'post-3': {
      category: 'Andachten' as JournalPost['category'],
      title: 'Kingdom Advancement: Zurück auf die Straßen',
      subtitle: 'Mit dem Evangelium auf die Straßen zurückkehren und Menschen für Christus gewinnen.',
      authorRole: 'Kingdom Advancement',
      readTime: '5 Min. Lesezeit',
      coverCaption: 'Zurück auf die Straßen – Rückkehr zur öffentlichen und persönlichen Evangelisation. Apostelgeschichte 20,20.',
      excerpt: 'Unser Wert als Botschafter des Reiches Gottes zeigt sich in unserer Sorge um Menschen. Diese Botschaft ruft zur Straßenevangelisation, persönlichen Begegnungen, Morgengebeten und zur Freude zurück, Menschen zu Christus zu führen.',
      body: [
        '🔥🔥🔥 KINGDOM ADVANCEMENT 🔥🔥🔥',
        'THEMA: ZURÜCK AUF DIE STRASSEN',
        'TEXT: APOSTELGESCHICHTE 20,20',
        '„Ich habe nichts zurückgehalten von dem, was nützlich ist, sondern es euch verkündigt und euch öffentlich und von Haus zu Haus gelehrt.“',
        'DIE BOTSCHAFT',
        'Unser Wert und unsere Bedeutung als Botschafter des Reiches Gottes hängen davon ab, welchen Wert wir den Menschen beimessen. Christus wurde nicht innerhalb der Kirchenmauern gekreuzigt, sondern dort, wo die Sünder leben. Deshalb müssen wir mit der Botschaft des Evangeliums wieder auf die Straßen gehen.',
        'Wann bist du zuletzt persönlich von Tür zu Tür oder auf der Straße evangelisiert? Wann hast du zuletzt unterwegs einen Menschen zu Christus geführt? Wann hat man deine Stimme früh am Morgen auf den Straßen gehört, als du Christus beim MORGENRUF verkündigt hast?',
        'Warum haben wir uns zurückgezogen, obwohl es noch so wenige Arbeiter gibt? Wollen wir untätig bleiben, während der Meister Arbeiter für die Straßen braucht?',
        'Wann hast du zuletzt die Freude erlebt, einen Menschen auf der Straße oder auf dem Markt zu Christus zu führen?',
        'Wenn wir die Straßen vernachlässigen, bleibt unsere Gemeinschaft ohne das Zeugnis und die Hoffnung des Evangeliums. Wir dürfen die Straßen nicht aufgeben. Wir müssen die Botschaft Christi zu den Menschen bringen, wo sie leben, arbeiten und zusammenkommen.',
        'Abschließend: Wachen wir aus unserem Schlaf auf und kehren wir zu unserem ursprünglichen Auftrag zurück, Menschen zu erreichen.',
        'ZURÜCK ZUR STRASSENEVANGELISATION!',
        'ZUM NACHDENKEN',
        'Denke an die Straßen, Nachbarschaften, Märkte, Schulen und Häuser in deiner Umgebung. Wen kannst du diese Woche mit dem Evangelium erreichen? Bitte Gott, dein Mitgefühl für Menschen zu erneuern und dir Mut zu geben, von Christus zu sprechen.',
        'GEBETE',
        '1. Vater, belebe mich neu für die Straßenevangelisation, im Namen Jesu.',
        '2. O HERR, führe deine Gemeinde erneut auf die Straßen zur Ernte der letzten Zeit, im Namen Jesu.',
        'ABREBOR DAVID'
      ],
      marginNote: { heading: 'Biblischer Schwerpunkt', detail: 'Apostelgeschichte 20,20. Paulus verkündigte die Botschaft öffentlich und von Haus zu Haus. Tragen wir das Evangelium über die Kirchenmauern hinaus zu den Menschen.' }
    },
    'post-4': {
      category: 'Jüngerschaft' as JournalPost['category'],
      title: 'Gehen, beten oder unterstützen: Mitarbeiter in der Harvest Field Academy ausrüsten',
      subtitle: 'Ein Einblick in den Auftrag des Dienstes, Gläubige auszurüsten',
      authorRole: 'Dienst',
      readTime: '4 Min. Lesezeit',
      coverCaption: 'Abb. 4 — Mitglieder von Harvest Field kommen in Nigeria zu Schulung und Missionsplanung zusammen.',
      excerpt: 'Erfahre mehr über die Harvest Field Academy und das Engagement des Dienstes, Gläubige für eine wirksame Seelengewinnung auszurüsten.',
      body: [
        'Die Ernte ist groß. Jesus wies seine Jünger ausdrücklich an, den Herrn der Ernte um Arbeiter zu bitten – Menschen, die sowohl die Botschaft vom Kreuz als auch die nötige Hingabe kennen, um sie treu weiterzugeben.',
        'Die Harvest Field Academy gehört zum Engagement des Dienstes, Gläubige mit Wissen für eine wirksame Seelengewinnung auszurüsten. Der Dienst veranstaltet außerdem Konferenzen und Jüngerschaftsprogramme.',
        'Der Dienst freut sich über Anfragen von Menschen, die mehr über seine Schulungsangebote und Missionsarbeit erfahren möchten.'
      ],
      marginNote: { heading: 'Ort der Gemeinschaft', detail: 'Für aktuelle Informationen zu den Aktivitäten der Harvest Field Academy und zu Treffen wende dich bitte an die Mission.' }
    },
    'post-5': {
      category: 'Andachten' as JournalPost['category'],
      title: 'Hast du Jesus kennengelernt? Eine offene Einladung zu Frieden und einem neuen Anfang',
      subtitle: 'Ein seelsorgerliches Wort unserer Mission an alle, die Vergebung, Sinn und Gnade suchen',
      authorRole: 'Präsident und Gründer',
      readTime: '3 Min. Lesezeit',
      coverCaption: 'Abb. 5 — Ein Ehepaar feiert bei einer Gemeindeveranstaltung 50 Jahre Ehe.',
      excerpt: 'Noch vor Programmen, Konferenzen und Reisen beginnt unser Auftrag mit einer persönlichen Frage: Hast du Jesus kennengelernt? Er ist bereit, dich so anzunehmen, wie du bist.',
      body: [
        'Mitten in täglichen Verpflichtungen, stillen Bedauern oder unbeantworteten Fragen über den Lebensweg kann man leicht annehmen, Gott warte darauf, dass du dich zuerst selbst in Ordnung bringst, bevor du zu ihm kommst. Doch das Evangelium verkündet genau das Gegenteil.',
        'Jesus Christus ist bereit, dich heute so anzunehmen, wie du bist. Du musst weder auf einen besonderen Tag warten noch zuerst allein eine Kirchentür betreten. Wo immer du diese Worte liest, kannst du ihm deine Sünden ehrlich bekennen, ihn bitten, dein Herz reinzuwaschen, und dich entscheiden, ihm als Herrn und Retter zu folgen.',
        'Wenn du dieses Gebet heute gesprochen hast – oder wenn du möchtest, dass jemand mit dir betet und mit dir die Heilige Schrift betrachtet –, kannst du Harvest Field Gospel Mission International über die Kontaktdaten auf dieser Website erreichen.'
      ],
      marginNote: { heading: 'Seelsorge und Gebet', detail: 'Bitte kontaktiere die Mission, wenn du seelsorgerliche Beratung oder Unterstützung im Gebet wünschst.' }
    },

  pt: {
    "kingdom-advancement-12": { category: "Devocional" as JournalPost['category'], title: "Por que estamos trabalhando? | Kingdom Advancement 12", subtitle: "Uma reflexão devocional sobre João 6:27 e o trabalho que permanece para a vida eterna.", authorRole: "Kingdom Advancement", readTime: "2 min de leitura", coverCaption: "Um pregador da Harvest Field compartilha uma mensagem com estudantes em uma conferência.", excerpt: "Pelo que você está trabalhando? Reflita sobre João 6:27 e o chamado para ganhar vidas por meio de uma obra que permanece para a vida eterna.", marginNote: {"heading":"Texto bíblico","detail":"João 6:27 nos chama a trabalhar não pelo que perece, mas pelo que permanece para a vida eterna."} },
    "post-1": { category: "Relatos de campo" as JournalPost['category'], title: "Passos em Linde-Massa e Maroua: levando o Evangelho ao norte dos Camarões", subtitle: "Um olhar sobre os campos missionários mencionados pelo ministério no norte dos Camarões", authorRole: "Fundador", readTime: "5 min de leitura", coverCaption: "Fig. 1 — Um encontro comunitário no campo missionário do norte dos Camarões.", excerpt: "Uma apresentação da presença missionária do ministério e de fotografias de campo de Linde-Massa e Maroua, no norte dos Camarões.", marginNote: {"heading":"Locais de atuação","detail":"Linde-Massa e Maroua, no norte dos Camarões, estão entre os locais mencionados nos materiais de campo do ministério."} },
    "post-2": { category: "Juventude e escolas" as JournalPost['category'], title: "Conferência Geral de Estudantes de 2025", subtitle: "Por que as escolas secundárias e as conferências estudantis continuam no centro da missão da Harvest Field", authorRole: "Mobilização de jovens e universitários", readTime: "4 min de leitura", coverCaption: "Fig. 2 — Estudantes oram com um líder do ministério durante uma assembleia escolar.", excerpt: "Hoje, os estudantes enfrentam fortes pressões acadêmicas, sociais e espirituais. Nossas equipes de juventude e estudantes levam orientação bíblica e uma fé viva diretamente às escolas.", marginNote: {"heading":"Área de atuação","detail":"As atividades declaradas do ministério incluem programas de evangelização escolar, conferências de jovens e aconselhamento."} },

    'post-3': { category: 'Devocional' as JournalPost['category'], title: 'Kingdom Advancement: De Volta às Ruas', subtitle: 'Voltando às ruas com o Evangelho e o chamado para ganhar vidas para Cristo.', authorRole: 'Kingdom Advancement', readTime: '5 min de leitura', coverCaption: 'De Volta às Ruas — retomando a evangelização pública e pessoal. Atos 20:20.', excerpt: 'Nosso valor como embaixadores do Reino se revela no cuidado que temos pelas almas. Esta mensagem nos chama de volta à evangelização nas ruas, ao contato pessoal, à proclamação matinal e à alegria de conduzir pessoas a Cristo.', body: ['🔥🔥🔥 KINGDOM ADVANCEMENT 🔥🔥🔥','TEMA: DE VOLTA ÀS RUAS','TEXTO: ATOS 20:20','“Como nada, que útil seja, deixei de vos anunciar, e ensinar publicamente e pelas casas.”','A MENSAGEM','Nosso valor e nossa relevância como embaixadores do Reino dependem do valor que damos às almas. Cristo não foi crucificado dentro da igreja, mas lá fora, onde vivem os pecadores. Por isso, precisamos voltar às ruas com a mensagem do Evangelho.','Quando foi a última vez que você participou de uma evangelização pessoal nas ruas? Quando foi a última vez que conduziu alguém a Cristo pelo caminho? Quando sua voz foi ouvida nas ruas nas primeiras horas do dia, anunciando Cristo durante a PROCLAMAÇÃO MATINAL?','Como nos aposentamos de repente, quando ainda há tão poucos trabalhadores? Vamos ficar parados enquanto o Mestre precisa de trabalhadores nas ruas?','Quando foi a última vez que você sentiu a alegria de ganhar uma alma, conduzindo alguém a Cristo na rua ou no mercado?','O perigo de negligenciar as ruas é uma das razões pelas quais devemos levar a evangelização a sério. Quando abandonamos essa missão, deixamos nossas comunidades sem o testemunho e a esperança do Evangelho. Não devemos desistir das ruas; precisamos levar a mensagem de Cristo às pessoas onde vivem, trabalham e se reúnem.','Concluindo, despertemos do nosso sono e voltemos à nossa missão original de alcançar vidas.','DE VOLTA À EVANGELIZAÇÃO NAS RUAS!','REFLEXÃO','Pense nas ruas, nos bairros, mercados, escolas e casas ao seu redor. Quem você pode alcançar com o Evangelho esta semana? Peça a Deus que renove sua compaixão pelas pessoas e lhe dê coragem para falar de Cristo.','ORAÇÕES','1. Pai, desperta-me novamente para a evangelização nas ruas, em nome de Jesus.','2. Ó SENHOR, leva novamente a igreja às ruas para a colheita dos últimos tempos, em nome de Jesus.','ABREBOR DAVID'], marginNote: { heading: 'Foco bíblico', detail: 'Atos 20:20. Paulo anunciou a mensagem publicamente e de casa em casa. Levemos o Evangelho para além das paredes da igreja e alcancemos as pessoas onde elas estão.' } },
    'post-4': { category: 'Discipulado' as JournalPost['category'], title: 'Ir, Orar ou Apoiar: Preparando Trabalhadores na Harvest Field Academy', subtitle: 'Uma apresentação do trabalho do ministério para capacitar os cristãos', authorRole: 'Ministério', readTime: '4 min de leitura', coverCaption: 'Fig. 4 — Membros da Harvest Field se reúnem para treinamento e planejamento missionário na Nigéria.', excerpt: 'Conheça a Harvest Field Academy e o compromisso do ministério em capacitar cristãos para uma evangelização eficaz.', body: ['A seara é grande, mas Jesus instruiu especificamente os discípulos a orarem ao Senhor da seara por trabalhadores — pessoas que compreendam tanto a mensagem da cruz quanto a dedicação necessária para anunciá-la fielmente.','A Harvest Field Academy faz parte do compromisso do ministério de capacitar cristãos com conhecimento para uma evangelização eficaz. O ministério também realiza conferências e atividades de discipulado.','O ministério recebe perguntas de pessoas interessadas em conhecer melhor suas atividades de treinamento e seu trabalho missionário.'], marginNote: { heading: 'Local de comunhão', detail: 'Para obter informações atualizadas sobre as atividades da Harvest Field Academy e os encontros, entre em contato com a missão.' } },
    'post-5': { category: 'Devocional' as JournalPost['category'], title: 'Você Conheceu Jesus? Um Convite Aberto à Paz e a um Novo Começo', subtitle: 'Uma palavra pastoral da nossa missão para todos que buscam perdão, propósito e graça', authorRole: 'Presidente e Fundador', readTime: '3 min de leitura', coverCaption: 'Fig. 5 — Um casal celebra 50 anos de casamento em um encontro comunitário.', excerpt: 'Antes de programas, conferências ou viagens, nossa missão começa com uma pergunta pessoal: você conheceu Jesus? Ele está disposto a recebê-lo exatamente como você é.', body: ['Em meio às responsabilidades diárias, aos arrependimentos silenciosos ou às perguntas sem resposta sobre o rumo da vida, é fácil pensar que Deus espera que você conserte a si mesmo antes de se aproximar dele. Porém, o Evangelho anuncia exatamente o contrário.','Jesus Cristo está disposto a recebê-lo hoje, exatamente como você é. Você não precisa esperar uma data especial nem entrar primeiro, sozinho, pelas portas de uma igreja. Onde quer que esteja lendo estas palavras, pode confessar seus pecados sinceramente a Ele, pedir que purifique seu coração e decidir segui-lo como Senhor e Salvador.','Se você fez essa oração hoje — ou gostaria que alguém orasse com você e conversasse sobre as Escrituras — pode entrar em contato com a Harvest Field Gospel Mission International por meio dos dados de contato neste site.'], marginNote: { heading: 'Aconselhamento e oração', detail: 'Entre em contato com a missão para obter informações sobre aconselhamento e apoio em oração.' } },
  },
  ha: {
    "kingdom-advancement-12": { category: "Wa’azin Zuciya" as JournalPost['category'], title: "Me muke wahala dominsa? | Kingdom Advancement 12", subtitle: "Tunani kan Yohanna 6:27 da aikin da zai dawwama zuwa rai madawwami.", authorRole: "Kingdom Advancement", readTime: "Minti 2 na karatu", coverCaption: "Mai wa’azi daga Harvest Field yana gabatar da saƙo ga dalibai a taro.", excerpt: "Me kake wahala dominsa? Yi tunani kan Yohanna 6:27 da kiran yin aikin ceton rayuka wanda zai dawwama zuwa rai madawwami.", marginNote: {"heading":"Nassin Littafi Mai Tsarki","detail":"Yohanna 6:27 yana kira gare mu kada mu yi aiki domin abin da ke lalacewa, sai dai abin da ke kaiwa ga rai madawwami."} },
    "post-1": { category: "Rahotannin fili" as JournalPost['category'], title: "Sawun aiki a Linde-Massa da Maroua: Yaɗa Bishara a arewacin Kamaru", subtitle: "Duba wuraren mishan da ma’aikatar ta bayyana a arewacin Kamaru", authorRole: "Wanda ya kafa", readTime: "Minti 5 na karatu", coverCaption: "Hoto na 1 — Taron al’umma a wurin mishan na arewacin Kamaru.", excerpt: "Gabatarwa kan aikin mishan na ma’aikatar da hotunan fili daga Linde-Massa da Maroua a arewacin Kamaru.", marginNote: {"heading":"Wuraren aiki","detail":"Linde-Massa da Maroua a arewacin Kamaru suna cikin wuraren da aka ambata a bayanan aikin mishan."} },
    "post-2": { category: "Matasa da makarantu" as JournalPost['category'], title: "Babban Taron Dalibai na 2025", subtitle: "Dalilin da ya sa makarantu da tarukan dalibai suke cikin muhimman ayyukan Harvest Field", authorRole: "Shirya matasa da daliban jami’a", readTime: "Minti 4 na karatu", coverCaption: "Hoto na 2 — Dalibai suna addu’a tare da jagoran mishan yayin taron makaranta.", excerpt: "Dalibai a yau suna fuskantar matsalolin karatu, zamantakewa da ruhaniya. Tawagogin matasa da dalibanmu suna kai koyarwar Littafi Mai Tsarki da bangaskiya mai rai kai tsaye cikin makarantu.", marginNote: {"heading":"Sashen aiki","detail":"Ayyukan ma’aikatar sun haɗa da shirye-shiryen ziyartar makarantu, tarukan matasa da shawarwari."} },

    'post-3': { category: 'Wa’azin Zuciya' as JournalPost['category'], title: 'Kingdom Advancement: Komawa Tituna', subtitle: 'Komawa tituna da Bishara domin cika kiran ceton rayuka.', authorRole: 'Kingdom Advancement', readTime: 'Minti 5 na karatu', coverCaption: 'Komawa Tituna — sake fara wa’azin jama’a da na kai-da-kai. Ayyukan Manzanni 20:20.', excerpt: 'Darajarmu a matsayin jakadun Mulki tana bayyana ta yadda muke kula da rayukan mutane. Wannan saƙo kira ne na komawa wa’azin titi, ziyartar mutane kai tsaye, wa’azin safiya da farin cikin kai mutane ga Almasihu.', body: ['🔥🔥🔥 KINGDOM ADVANCEMENT 🔥🔥🔥','JIGO: KOMAWA TITUNA','NASSI: AYYUKAN MANZANNI 20:20','“Ban yi shiru da kome mai amfani ba, na sanar da ku, na kuma koyar da ku a fili da gida-gida.”','SAƘON','Darajarmu da amfaninmu a matsayin jakadun Mulkin Allah suna dogara da yadda muke daraja rayukan mutane. Ba a gicciye Almasihu a cikin coci ba, sai dai a waje, inda masu zunubi suke. Wannan shi ne dalilin da ya sa dole mu koma tituna da saƙon Bishara.','Yaushe ne ka yi wa’azin kai-da-kai a titi a ƙarshe? Yaushe ne ka jagoranci wani zuwa ga Almasihu a hanya? Yaushe ne aka ji muryarka a tituna da sassafe kana wa’azin Almasihu ta hanyar WA’AZIN SAFIYA?','Ta yaya muka yi ritaya kwatsam alhali ma’aikata sun yi kaɗan? Za mu zauna haka ne alhali Ubangiji yana neman ma’aikata a tituna?','Yaushe ne ka sake jin farin cikin ceton rai yayin da ka jagoranci wani zuwa ga Almasihu a hanya ko kasuwa?','Yin watsi da tituna yana cikin dalilan da ya sa dole mu ɗauki wa’azin titi da muhimmanci. Idan muka yi watsi da aikin da aka ba mu, al’ummominmu za su rasa shaidar bangaskiya da begen Bishara. Kada mu bar tituna; mu kai saƙon Almasihu ga mutane a wuraren da suke rayuwa, aiki da taruwa.','A ƙarshe, mu farka daga barcinmu mu koma ga ainihin aikin da aka ba mu na kai bishara ga rayuka.','KOMAWA WA’AZIN TITI!','TUNANI','Ka yi tunanin tituna, unguwanni, kasuwanni, makarantu da gidajen da ke kusa da kai. Wa za ka kai wa Bishara a wannan makon? Ka roƙi Allah ya sabunta ƙaunarka ga mutane kuma ya ba ka ƙarfin yin magana game da Almasihu.','ADDU’O’I','1. Uba, ka farfaɗo da ni domin wa’azin titi, cikin sunan Yesu.','2. Ya UBANGIJI, ka sake fitar da ikilisiya zuwa tituna domin girbin ƙarshen zamani, cikin sunan Yesu.','ABREBOR DAVID'], marginNote: { heading: 'Nassin da aka mayar da hankali a kai', detail: 'Ayyukan Manzanni 20:20. Bulus ya yi shelar saƙon a fili da kuma gida-gida. Mu kai Bishara fiye da bangon coci, mu kuma isa ga mutane a inda suke.' } },
    'post-4': { category: 'Almajirci' as JournalPost['category'], title: 'Tafiya, Yin Addu’a ko Tallafawa: Horar da Ma’aikata a Harvest Field Academy', subtitle: 'Gabatarwa kan aikin ma’aikatar na horar da masu bi', authorRole: 'Ma’aikatar', readTime: 'Minti 4 na karatu', coverCaption: 'Hoto na 4 — Membobin Harvest Field sun taru domin horo da tsara aikin mishan a Najeriya.', excerpt: 'Koyi game da Harvest Field Academy da ƙudurin ma’aikatar na horar da masu bi domin yin wa’azin ceton rayuka yadda ya kamata.', body: ['Girbi yana da yawa, amma Yesu ya umurci almajiransa musamman su roƙi Ubangijin girbi ya aiko da ma’aikata — mutanen da suka fahimci saƙon gicciye da kuma sadaukarwar da ake bukata domin isar da shi cikin aminci.','Harvest Field Academy tana cikin ƙudurin ma’aikatar na horar da masu bi da ilimin da zai taimaka musu wajen ceton rayuka yadda ya kamata. Ma’aikatar tana kuma shirya taruka da ayyukan almajirci.','Ma’aikatar tana maraba da tambayoyi daga masu sha’awar ƙarin bayani game da horonta da aikin mishan.'], marginNote: { heading: 'Wurin taro', detail: 'Domin samun bayanai na yanzu game da ayyukan Harvest Field Academy da shirye-shiryen taro, tuntuɓi mishan ɗin.' } },
    'post-5': { category: 'Wa’azin Zuciya' as JournalPost['category'], title: 'Ka Haɗu da Yesu? Gayyata zuwa Salama da Sabuwar Farko', subtitle: 'Saƙon kulawa daga ma’aikatar mishan ga duk mai neman gafara, manufa da alheri', authorRole: 'Shugaba kuma Wanda ya kafa', readTime: 'Minti 3 na karatu', coverCaption: 'Hoto na 5 — Ma’aurata suna bikin cikar shekaru 50 da aure a taron al’umma.', excerpt: 'Kafin shirye-shirye, taruka ko tafiye-tafiye, aikinmu yana farawa da tambaya guda: ka haɗu da Yesu? Yana shirye ya karɓe ka yadda kake.', body: ['A cikin ayyukan yau da kullum, nadama da mutum ke ɓoyewa ko tambayoyin da ba a amsa ba game da makomar rayuwa, yana da sauƙi mutum ya ɗauka cewa Allah yana jiran ka gyara kanka kafin ka zo gare shi. Amma Bishara tana sanar da akasin haka.','Yesu Almasihu yana shirye ya karɓe ka yau yadda kake. Ba sai ka jira wata rana ta musamman ba, ko ka fara shiga ƙofar coci kai kaɗai. Duk inda kake karanta waɗannan kalmomi, za ka iya furta zunubanka gare shi da gaskiya, ka roƙe shi ya tsarkake zuciyarka, sannan ka zaɓi bin sa a matsayin Ubangiji da Mai Cetonka.','Idan ka yi wannan addu’a yau — ko kana so wani ya yi addu’a tare da kai kuma ya tattauna Littafi Mai Tsarki da kai — za ka iya tuntuɓar Harvest Field Gospel Mission International ta bayanan tuntuɓa da ke wannan shafin yanar gizo.'], marginNote: { heading: 'Shawara da addu’a', detail: 'Tuntuɓi ma’aikatar domin tambaya game da shawarar ruhaniya da taimakon addu’a.' } },
  },
  sw: {
    "kingdom-advancement-12": { category: "Tafakari ya kiroho" as JournalPost['category'], title: "Tunafanya kazi kwa ajili ya nini? | Kingdom Advancement 12", subtitle: "Tafakari kuhusu Yohana 6:27 na kazi inayodumu hadi uzima wa milele.", authorRole: "Kingdom Advancement", readTime: "Dakika 2 za kusoma", coverCaption: "Mhubiri wa Harvest Field anawashirikisha wanafunzi ujumbe katika mkutano.", excerpt: "Unajitahidi kwa ajili ya nini? Tafakari Yohana 6:27 na wito wa kuwaleta watu kwa Kristo kupitia kazi inayodumu hadi uzima wa milele.", marginNote: {"heading":"Andiko la Biblia","detail":"Yohana 6:27 inatuita tusifanye kazi kwa ajili ya chakula kinachoharibika, bali kwa kile kinachodumu hadi uzima wa milele."} },
    "post-1": { category: "Ripoti za uwanjani" as JournalPost['category'], title: "Nyayo za Linde-Massa na Maroua: Kuendeleza Injili kaskazini mwa Kamerun", subtitle: "Mtazamo wa maeneo ya misheni yaliyotajwa na huduma kaskazini mwa Kamerun", authorRole: "Mwanzilishi", readTime: "Dakika 5 za kusoma", coverCaption: "Mchoro 1 — Mkutano wa jamii katika eneo la misheni kaskazini mwa Kamerun.", excerpt: "Utangulizi wa uwepo wa huduma katika maeneo ya misheni na picha za Linde-Massa na Maroua kaskazini mwa Kamerun.", marginNote: {"heading":"Maeneo ya kazi","detail":"Linde-Massa na Maroua, kaskazini mwa Kamerun, ni miongoni mwa maeneo yaliyotajwa katika taarifa za huduma."} },
    "post-2": { category: "Vijana na shule" as JournalPost['category'], title: "Mkutano Mkuu wa Wanafunzi wa 2025", subtitle: "Kwa nini shule za sekondari na mikutano ya wanafunzi ni sehemu muhimu ya wito wa Harvest Field", authorRole: "Uhamasishaji wa vijana na vyuo", readTime: "Dakika 4 za kusoma", coverCaption: "Mchoro 2 — Wanafunzi wanaomba pamoja na kiongozi wa huduma wakati wa mkutano shuleni.", excerpt: "Wanafunzi leo wanakabiliwa na changamoto kubwa za masomo, kijamii na kiroho. Timu zetu za vijana na wanafunzi hupeleka ushauri wa Biblia na imani hai moja kwa moja shuleni.", marginNote: {"heading":"Eneo la huduma","detail":"Shughuli zilizotajwa za huduma zinajumuisha programu za shule, mikutano ya vijana na ushauri wa Kikristo."} },
    'post-3': { category: 'Tafakari ya kiroho' as JournalPost['category'], title: 'Kingdom Advancement: Turudi Mitaani', subtitle: 'Kurudi mitaani na Injili pamoja na wito wa kuokoa roho.', authorRole: 'Kingdom Advancement', readTime: 'Dakika 5 za kusoma', coverCaption: 'Turudi Mitaani — kurejea katika uinjilisti wa hadharani na wa mtu kwa mtu. Matendo 20:20.', excerpt: 'Thamani yetu kama mabalozi wa Ufalme inaonekana katika jinsi tunavyojali roho za watu. Ujumbe huu ni mwito wa kurejea katika uinjilisti wa mitaani, kuwafikia watu mmoja mmoja, mahubiri ya asubuhi, na furaha ya kuwaongoza watu kwa Kristo.', body: ['🔥🔥🔥 KINGDOM ADVANCEMENT 🔥🔥🔥','MADA: TURUDI MITAANI','ANDIKO: MATENDO 20:20','“Sikujiepusha katika kuwatangazia neno lo lote lililo na faida, bali naliwafundisha waziwazi, na nyumba kwa nyumba.”','UJUMBE','Thamani na umuhimu wetu kama mabalozi wa Ufalme vinategemea jinsi tunavyothamini roho za watu. Kristo hakusulubiwa ndani ya kanisa, bali nje, mahali ambapo wenye dhambi wanaishi. Hii ni sababu mojawapo inayotufanya turudi tena mitaani na ujumbe wa Injili.','Ni lini mara ya mwisho ulifanya uinjilisti wa mtu kwa mtu mitaani? Ni lini mara ya mwisho ulimwongoza mtu kwa Kristo njiani? Ni lini sauti yako ilisikika mitaani mapema asubuhi ukimhubiri Kristo kupitia MAHUBIRI YA ASUBUHI?','Tulifanyaje kustaafu ghafla ilhali bado kuna watenda kazi wachache sana? Je, tutakaa tu na kuendelea kuwa tumestaafu wakati Bwana anahitaji watenda kazi mitaani?','Ni lini mara ya mwisho ulifurahia kushinda roho ulipomwongoza mtu kwa Kristo njiani au sokoni?','Hatari ya kuipuuza kazi ya mitaani ni sababu mojawapo inayotufanya tuuchukulie uinjilisti wa mitaani kwa uzito. Tunapopuuza huduma tuliyokabidhiwa, jamii zetu hukosa ushuhuda na tumaini la Injili. Tusikabidhi mitaa; tupeleke ujumbe wa Kristo kwa watu mahali wanapoishi, kufanya kazi na kukutana.','Kwa kumalizia, tuamke kutoka usingizini na kurudia jukumu letu la awali la kuwafikia watu kwa Injili.','TURUDI KATIKA UINJILISTI WA MITAANI!','TAFAKARI','Fikiria mitaa, vitongoji, masoko, shule na nyumba zilizo karibu nawe. Ni nani unayeweza kumfikishia Injili wiki hii? Mwombe Mungu afanye upya huruma yako kwa watu na akupe ujasiri wa kumzungumzia Kristo.','MAOMBI','1. Baba, nifufue tena kwa ajili ya uinjilisti wa mitaani, katika jina la Yesu.','2. Ee BWANA, lirudishe kanisa mitaani tena kwa ajili ya mavuno ya siku za mwisho, katika jina la Yesu.','ABREBOR DAVID'], marginNote: { heading: 'Andiko la kutafakari', detail: 'Matendo 20:20. Paulo alitangaza ujumbe hadharani na nyumba kwa nyumba. Tuipeleke Injili nje ya kuta za kanisa na kuwafikia watu walipo.' } },
    'post-4': { category: 'Uanafunzi' as JournalPost['category'], title: 'Kwenda, Kuomba au Kusaidia: Kuwaandaa Watenda Kazi katika Harvest Field Academy', subtitle: 'Utangulizi wa kazi ya huduma ya kuwaandaa waamini', authorRole: 'Huduma', readTime: 'Dakika 4 za kusoma', coverCaption: 'Mchoro 4 — Washiriki wa Harvest Field wanakutana kwa mafunzo na kupanga kazi ya misheni nchini Nigeria.', excerpt: 'Jifunze kuhusu Harvest Field Academy na dhamira ya huduma ya kuwaandaa waamini kwa kazi yenye matokeo ya kuokoa roho.', body: ['Mavuno ni mengi, lakini Yesu aliwaagiza wanafunzi wake waombe hasa Bwana wa mavuno atume watenda kazi—watu wanaoelewa ujumbe wa msalaba na nidhamu inayohitajika ili kuubeba kwa uaminifu.','Harvest Field Academy ni sehemu ya dhamira ya huduma ya kuwaandaa waamini kwa maarifa yatakayowasaidia katika kazi yenye matokeo ya kuokoa roho. Huduma pia huendesha makongamano na shughuli za uanafunzi.','Huduma inakaribisha maswali kutoka kwa watu wanaotaka kujifunza zaidi kuhusu mafunzo yake na kazi ya misheni.'], marginNote: { heading: 'Mahali pa ushirika', detail: 'Kwa taarifa za sasa kuhusu shughuli za Harvest Field Academy na mipango ya mikutano, tafadhali wasiliana na misheni.' } },
    'post-5': { category: 'Tafakari ya kiroho' as JournalPost['category'], title: 'Je, Umekutana na Yesu? Mwaliko Wazi wa Amani na Mwanzo Mpya', subtitle: 'Ujumbe wa kichungaji kutoka ofisi ya misheni kwa kila mgeni anayetafuta msamaha, kusudi na neema', authorRole: 'Rais na Mwanzilishi', readTime: 'Dakika 3 za kusoma', coverCaption: 'Mchoro 5 — Wanandoa wanaadhimisha miaka 50 ya ndoa katika mkutano wa jamii.', excerpt: 'Kabla ya programu, makongamano au safari, huduma yetu huanza na swali moja la binafsi: Je, umekutana na Yesu? Yuko tayari kukupokea jinsi ulivyo.', body: ['Katikati ya majukumu ya kila siku, majuto ya moyoni au maswali yasiyojibiwa kuhusu mwelekeo wa maisha, ni rahisi kudhani kwamba Mungu anasubiri ujirekebishe kabla hujamkaribia. Lakini Injili inatangaza jambo lililo kinyume kabisa.','Yesu Kristo yuko tayari kukupokea leo jinsi ulivyo. Huhitaji kusubiri tarehe maalumu wala kwanza kuingia peke yako katika mlango wa kanisa. Popote ulipo unaposoma maneno haya, unaweza kumkiri dhambi zako kwa unyofu, kumwomba aoshe moyo wako, na kuchagua kumfuata kama Bwana na Mwokozi wako.','Ikiwa umeomba sala hiyo leo—au ungependa mtu aombe pamoja nawe na kujadiliana nawe Maandiko—unaweza kuwasiliana na Harvest Field Gospel Mission International kupitia maelezo ya mawasiliano kwenye tovuti hii.'], marginNote: { heading: 'Ushauri na maombi', detail: 'Wasiliana na huduma ili kuuliza kuhusu ushauri wa kiroho na msaada wa maombi.' } },

  },
};

export function localizeJournalPost(post: JournalPost, language: Language): JournalPost {
  if (language === 'en') return post;
  const copy = (journalCopy as Partial<Record<Language, Record<string, Partial<JournalPost>>>>)[language]?.[post.id];
  return copy ? { ...post, ...copy, category: post.category } : post;
}
