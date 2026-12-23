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

const COPY: Record<'en' | 'fr' | 'es' | 'de' | 'pt' | 'ha' | 'sw', LanguageCopy> = {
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
  },

  de: {
    eyebrow: 'Geschichten der Gnade', title: 'Berührte Leben. Neue Hoffnung.',
    intro: 'Jedes Zeugnis erinnert uns daran, dass die Liebe Christi mehr als Worte ist: das Evangelium weitergeben und Mitgefühl praktisch zeigen.',
    section: 'Stimmen aus dem Missionsfeld', sectionIntro: 'Lies Berichte über Menschen, denen Harvest Field Gospel Mission durch Evangelisation, Gebet und praktische Hilfe begegnet ist.',
    read: 'Ganzes Zeugnis lesen', close: 'Zeugnis schließen', viewPhoto: 'Foto ansehen', closePhoto: 'Foto schließen',
    invitation: 'Gehört Harvest Field zu deiner Geschichte?', invitationText: 'Wir würden uns freuen zu hören, wie die Mission dich ermutigt, unterstützt oder geprägt hat.', contact: 'Deine Geschichte teilen',
    oldTitle: 'Der alte Mann aus Ubimini', oldSubtitle: 'Eine praktische Demonstration der Liebe Christi',
    oldParagraphs: [
      'Bei einem unserer evangelistischen Einsätze trafen meine Frau und einer unserer Pastoren einen älteren Mann in einem unfertigen Gebäude ohne Fenster und Türen. Er lag auf einer Matte und trug schmutzige, unangenehm riechende Kleidung.',
      'Nachdem wir ihm das Evangelium verkündet hatten, tat er Buße. Unter Tränen erzählte er, dass seine Frau ihn verlassen hatte, nachdem ihr Haus und ihr Besitz durch ein Feuer zerstört worden waren.',
      'Von Mitgefühl bewegt, schenkte meine Frau ihm ihre eigene King-James-Bibel (KJV), worüber er sich sehr freute. Pastor Peter gab ihm außerdem Geld für eine Mahlzeit.',
      'Wir teilten seine Not mit unserem Team und vereinbarten einen weiteren Besuch mit dem, was der Herr bereitstellen würde. Wir brachten eine Matratze aus unserem Haus und Kleidung aus meinem Schrank. Unsere Geschwister brachten auch Lebensmittel und finanzielle Hilfe. Unsere Ankunft war ein freudiger Anlass.',
      'Dieses Foto zeigt den älteren Mann Monate später auf unserem Evangelisationsgelände, neben meiner Frau, als wir erneut die Gemeinde Ubimini im Verwaltungsbezirk Emohua im Bundesstaat Rivers besuchten.',
      'Als wir ihn bei einer unserer Evangelisationen zuletzt sahen, zitterte er vor Kälte. Meine Frau ging zu ihm und schenkte ihm ihre eigene Strickjacke – eine praktische Demonstration der Liebe Christi.',
      'Er ist inzwischen zum Herrn gegangen. Seine Geschichte erinnert uns daran, dass das Evangelium auch durch praktische Liebe und Mitgefühl sichtbar werden muss.'
    ],
    oldClosing: 'Schließt euch uns auf den vielen Erntefeldern an, damit die Ernte bewahrt bleibt. NUR JESUS MACHT DEN UNTERSCHIED.',
    youngTitle: 'Jesus macht den Unterschied', youngSubtitle: 'Ein junges Leben durch Gebet und das Evangelium ermutigt',
    youngParagraphs: [
      'Wir brachten das Evangelium Christi zum Emmanuel College in Ebocha, im Verwaltungsbezirk Ogba/Egbema/Ndoni im Bundesstaat Rivers.',
      'Während der Beratung wurden mehrere Situationen angesprochen. Eine junge Schülerin erzählte mir unter vier Augen von ihrem Kampf mit Alkohol.',
      'Sie sagte, sie höre oft eine fremde Stimme, die ihr einrede, kleine Beutel alkoholischer Getränke aus dem Laden ihrer Mutter zu nehmen. Aus einem Beutel wurde eine Gewohnheit; manchmal trank sie nach eigener Aussage bis zu drei auf einmal.',
      'Ich betete eindringlich mit ihr, und nach unserem Zeugnis wurde sie noch in derselben Stunde von dieser Abhängigkeit befreit.',
      'Acht Monate später kehrten wir an dieselbe Schule zurück. Sie bestätigte, dass sie keinen Alkohol mehr getrunken hatte.',
      'Danke, dass ihr mit uns im Evangelium steht und helft, die junge Generation mit der Botschaft Jesu Christi zu erreichen.'
    ],
    youngClosing: 'JESUS MACHT DEN UNTERSCHIED.',
    boyTitle: 'Der Junge auf dem Baum', boySubtitle: 'Mitgefühl half, ein Schulgeldproblem zu lösen',
    boyImageAlt: 'Ein junger Schüler sitzt während eines Schuleinsatzes auf einem Baum',
    boyParagraphs: [
      'Bei einem Besuch der St. Michael School, an der vier Schulen untergebracht waren, bemerkte unser Team einen Grundschüler, der während der Unterrichtszeit in seiner Uniform auf einem Baum saß.',
      'Auf die Frage nach dem Grund antwortete er: „Wegen der Schulgeldaktion, Herr.“ Er erklärte, dass er nicht bei seinen Eltern lebe und im vorherigen Schulhalbjahr wegen unbezahlter Gebühren nach Hause geschickt worden sei. Bis zum Ende der Prüfungen habe er den Unterricht verpasst. Sein Klassenlehrer bestätigte seine Aussage.',
      'Durch Gottes Gnade bezahlten wir an diesem Tag sein Schulgeld, damit er wieder lernen konnte. Wir haben denselben Jungen weiterhin unterstützt, wann immer Bedarf bestand.',
      'Ehre sei Meister Jesus, und danke an alle, die mit uns zusammenarbeiten, um immer wieder Leben zu berühren.'
    ],
    boyClosing: 'Eure Partnerschaft hilft Kindern, in der Schule zu bleiben und Hoffnung zu bewahren. GOTT ALLEIN SEI DIE EHRE.',
    photoNote: 'Die Fotos zeigen beispielhaft Missions- und Schulaktivitäten; sie zeigen nicht unbedingt die in den einzelnen Zeugnissen beschriebenen Personen.'
  },
  pt: {
    eyebrow: 'Histórias de graça', title: 'Vidas alcançadas. Esperança renovada.',
    intro: 'Cada testemunho nos lembra que o amor de Cristo é mais do que palavras: é anunciar o Evangelho e demonstrar compaixão por meio de ações.',
    section: 'Vozes do campo missionário', sectionIntro: 'Leia relatos de pessoas alcançadas pela evangelização, oração e cuidado prático da Harvest Field Gospel Mission.',
    read: 'Ler o testemunho completo', close: 'Fechar testemunho', viewPhoto: 'Ver foto', closePhoto: 'Fechar foto',
    invitation: 'A Harvest Field faz parte da sua história?', invitationText: 'Será uma honra saber como a missão encorajou, apoiou ou impactou você.', contact: 'Compartilhe sua história',
    oldTitle: 'O idoso de Ubimini', oldSubtitle: 'Uma demonstração prática do amor de Cristo',
    oldParagraphs: [
      'Durante uma de nossas ações evangelísticas, minha esposa e um de nossos pastores encontraram um senhor idoso em uma construção inacabada, sem janelas nem portas. Ele estava deitado sobre uma esteira e vestia roupas sujas e com mau cheiro.',
      'Depois de compartilharmos o Evangelho, ele se arrependeu. Com lágrimas no rosto, contou que sua esposa o havia deixado depois que um incêndio destruiu a casa e os pertences deles.',
      'Movida pela compaixão, minha esposa lhe deu sua própria Bíblia King James (KJV), e o senhor ficou muito feliz. O pastor Peter também lhe deu dinheiro para comprar uma refeição.',
      'Compartilhamos suas necessidades com nossa equipe e marcamos outra visita, levando o que o Senhor providenciasse. Levamos um colchão de nossa casa e algumas roupas do meu guarda-roupa. Os irmãos também contribuíram com alimentos e ajuda financeira. Foi uma celebração alegre quando chegamos.',
      'Esta fotografia mostra o senhor sentado no local de nossa cruzada, ao lado de minha esposa, meses depois, quando visitamos novamente a comunidade de Ubimini, na área administrativa de Emohua, estado de Rivers.',
      'Na última vez em que o vimos em uma de nossas cruzadas, ele tremia de frio. Minha esposa se aproximou e lhe deu seu próprio casaco de lã: uma demonstração prática do amor de Cristo.',
      'Ele já está com o Senhor. Sua história nos lembra que o Evangelho também deve ser demonstrado por meio do amor e da compaixão em ações.'
    ],
    oldClosing: 'Una-se a nós nos muitos campos de colheita para preservar os frutos. SÓ JESUS FAZ A DIFERENÇA.',
    youngTitle: 'Jesus faz a diferença', youngSubtitle: 'Uma jovem encorajada pela oração e pelo Evangelho',
    youngParagraphs: [
      'Levamos o Evangelho de Cristo ao Emmanuel College, em Ebocha, na área administrativa de Ogba/Egbema/Ndoni, estado de Rivers.',
      'Durante a sessão de aconselhamento, várias situações foram tratadas. Quero compartilhar o relato de uma estudante que conversou comigo em particular sobre sua luta com o álcool.',
      'Ela explicou que frequentemente ouvia uma voz estranha mandando-a pegar sachês de bebida alcoólica na loja de sua mãe. O que começou com um sachê tornou-se um hábito, e às vezes ela tomava até três de uma vez.',
      'Orei fervorosamente com ela e, conforme testemunhamos, ela foi liberta daquela dependência naquela mesma hora.',
      'Oito meses depois, voltamos à mesma escola, e ela confirmou que não havia voltado a consumir álcool.',
      'Obrigado por permanecerem conosco no Evangelho e por nos ajudarem a alcançar a nova geração com a mensagem de Jesus Cristo.'
    ],
    youngClosing: 'JESUS FAZ A DIFERENÇA.',
    boyTitle: 'O menino na árvore', boySubtitle: 'Uma necessidade de mensalidade escolar atendida com compaixão',
    boyImageAlt: 'Um jovem estudante sentado em uma árvore durante uma ação escolar',
    boyParagraphs: [
      'Durante uma visita à St. Michael School, que acolhia quatro escolas, nossa equipe percebeu um aluno do ensino fundamental sentado em uma árvore durante o horário das aulas, ainda usando o uniforme.',
      'Quando perguntamos o motivo, ele respondeu: “Por causa da campanha para pagar as mensalidades, senhor.” Explicou que não morava com os pais e que, no período anterior, havia sido mandado para casa por falta de pagamento, perdendo as aulas até o fim das provas. Seu professor confirmou o relato.',
      'Pela graça de Deus, pagamos sua mensalidade naquele dia para que pudesse voltar a estudar. Continuamos ajudando o mesmo menino sempre que surge essa necessidade.',
      'Glória ao Mestre Jesus, e obrigado a todos que cooperam conosco para tocar vidas repetidamente.'
    ],
    boyClosing: 'Sua parceria ajuda as crianças a permanecerem na escola e mantém viva a esperança. A DEUS SEJA A GLÓRIA.',
    photoNote: 'As fotografias ilustram atividades missionárias e escolares; não necessariamente mostram as pessoas descritas em cada testemunho.'
  },
  ha: {
    eyebrow: 'Labarun alheri', title: 'An taɓa rayuka. An sabunta bege.',
    intro: 'Kowane shaida yana tunatar da mu cewa ƙaunar Almasihu ba magana kaɗai ba ce: bishara ce da ake yaɗawa da tausayi da ake nunawa ta aiki.',
    section: 'Muryoyi daga filin mishan', sectionIntro: 'Karanta labaran mutanen da ayyukan wa’azin bishara, addu’a da taimako na Harvest Field Gospel Mission suka taɓa.',
    read: 'Karanta cikakkiyar shaida', close: 'Rufe shaida', viewPhoto: 'Duba hoto', closePhoto: 'Rufe hoto',
    invitation: 'Shin Harvest Field tana cikin labarinka?', invitationText: 'Za mu yi farin cikin jin yadda mishan ta ƙarfafa ka, ta taimake ka ko ta shafe rayuwarka.', contact: 'Raba labarinka',
    oldTitle: 'Tsohon mutum na Ubimini', oldSubtitle: 'Nuna ƙaunar Almasihu ta hanyar aiki',
    oldParagraphs: [
      'A lokacin ɗaya daga cikin ayyukan wa’azin bishararmu, matata da wani fastonmu sun haɗu da wani dattijo a cikin ginin da ba a gama ba, babu tagogi ko ƙofofi. Yana kwance a kan tabarma sanye da tufafi masu datti da wari.',
      'Bayan mun yi masa wa’azin bishara, ya tuba. Da hawaye a idanunsa, ya gaya mana cewa matarsa ta bar shi bayan gobara ta lalata gidansu da kayansu.',
      'Cike da tausayi, matata ta ba shi nata Littafi Mai Tsarki na King James Version (KJV), kuma dattijon ya yi farin ciki ƙwarai. Fasto Peter ma ya ba shi kuɗi domin ya sayi abinci.',
      'Mun sanar da tawagarmu bukatunsa, muka tsara ranar sake ziyartarsa da abin da Ubangiji zai tanadar. Mun kai masa katifa daga gidanmu da wasu tufafi daga akwatina. ’Yan’uwa kuma suka kawo abinci da taimakon kuɗi. Zuwanmu ya zama abin farin ciki.',
      'Wannan hoton ya nuna dattijon zaune a filin taron bishararmu tare da matata a gefensa, bayan wasu watanni, lokacin da muka sake ziyartar al’ummar Ubimini a ƙaramar hukumar Emohua, Jihar Rivers.',
      'Lokacin ƙarshe da muka gan shi a ɗaya daga cikin tarukanmu, yana rawar sanyi. Matata ta je kusa da shi ta ba shi nata rigar cardigan—hanya ce ta nuna ƙaunar Almasihu a aikace.',
      'Yanzu ya koma wurin Ubangiji. Labarinsa yana tunatar da mu cewa dole ne a nuna bishara ta ƙauna da tausayi a aikace.'
    ],
    oldClosing: 'Ku haɗa kai da mu a filayen girbi da yawa domin a kiyaye amfanin. YESU KAƊAI NE KE CANZA KOMAI.',
    youngTitle: 'Yesu ne ke kawo bambanci', youngSubtitle: 'An ƙarfafa rayuwar matashiya ta addu’a da bishara',
    youngParagraphs: [
      'Mun kai bisharar Almasihu zuwa Emmanuel College, Ebocha, a ƙaramar hukumar Ogba/Egbema/Ndoni, Jihar Rivers.',
      'A lokacin zaman ba da shawara, mun tattauna matsaloli da dama. Ina so in ba da labarin wata ɗaliba da ta zo ta yi magana da ni a sirrance game da gwagwarmayarta da shan barasa.',
      'Ta bayyana cewa sau da yawa tana jin wata murya mai ban mamaki tana gaya mata ta ɗauki ƙananan ledojin barasa daga shagon mahaifiyarta. Abin da ya fara da leda ɗaya ya zama al’ada, har tana shan uku lokaci guda.',
      'Na yi addu’a da ƙwazo tare da ita, kuma bisa shaidarmu, an ’yantar da ita daga wannan kangiya a cikin wannan sa’a.',
      'Bayan watanni takwas, muka koma makarantar, ta tabbatar mana cewa ba ta sake shan barasa ba.',
      'Mun gode da tsayawa tare da mu cikin bishara da taimaka mana mu kai saƙon Yesu Almasihu ga matasa.'
    ],
    youngClosing: 'YESU NE KE KAWO BAM-BANCI.',
    boyTitle: 'Yaron da ke kan bishiya', boySubtitle: 'An taimaka wajen biyan kuɗin makaranta cikin tausayi',
    boyImageAlt: 'Wani ƙaramin ɗalibi zaune a kan bishiya yayin aikin ziyartar makaranta',
    boyParagraphs: [
      'A ziyarar da muka kai St. Michael School, inda makarantu huɗu suke, tawagarmu ta ga wani yaron makarantar firamare zaune a kan bishiya lokacin karatu, har yanzu sanye da uniform ɗinsa.',
      'Da muka tambaye shi dalili, ya ce, “Saboda neman kuɗin makaranta, ranka ya daɗe.” Ya bayyana cewa ba ya zama tare da iyayensa, kuma an kore shi gida a zangon da ya gabata saboda rashin biyan kuɗi. Bai koma makaranta ba sai bayan an gama jarabawa. Malaminsa ya tabbatar da labarinsa.',
      'Da yardar Allah, mun biya kuɗin makarantarsa a wannan rana domin ya koma karatu. Mun ci gaba da taimaka wa wannan yaro duk lokacin da bukata ta taso.',
      'Godiya ta tabbata ga Yesu Ubangiji, kuma muna gode wa duk waɗanda ke haɗin gwiwa da mu wajen taɓa rayuka akai-akai.'
    ],
    boyClosing: 'Haɗin gwiwarku yana taimaka wa yara su ci gaba da karatu da kuma riƙe bege. DUK ƊAUKAKA TA ALLAH CE.',
    photoNote: 'Hotunan misalai ne na ayyukan mishan da ziyartar makarantu; ba lallai ne su nuna mutanen da aka bayyana a kowane shaida ba.'
  },
  sw: {
    eyebrow: 'Hadithi za neema', title: 'Maisha yameguswa. Tumaini limefanywa upya.',
    intro: 'Kila ushuhuda unatukumbusha kwamba upendo wa Kristo si maneno tu: ni kuhubiri Injili na kuonyesha huruma kwa vitendo.',
    section: 'Sauti kutoka katika uwanja wa misheni', sectionIntro: 'Soma simulizi za watu waliokutana na huduma ya Harvest Field Gospel Mission kupitia uinjilisti, maombi na msaada wa vitendo.',
    read: 'Soma ushuhuda wote', close: 'Funga ushuhuda', viewPhoto: 'Tazama picha', closePhoto: 'Funga picha',
    invitation: 'Je, Harvest Field imekuwa sehemu ya simulizi lako?', invitationText: 'Tutafurahi kusikia jinsi huduma hii ilivyokutia moyo, kukusaidia au kuathiri maisha yako.', contact: 'Shiriki simulizi lako',
    oldTitle: 'Mzee wa Ubimini', oldSubtitle: 'Kuonyesha upendo wa Kristo kwa vitendo',
    oldParagraphs: [
      'Wakati wa mojawapo ya huduma zetu za uinjilisti, mke wangu na mmoja wa wachungaji wetu walikutana na mzee katika jengo ambalo halijakamilika, lisilo na madirisha wala milango. Alikuwa amelala kwenye mkeka akiwa amevaa nguo chafu zilizokuwa na harufu mbaya.',
      'Baada ya kumhubiria Injili, alitubu. Akiwa na machozi, alituambia kwamba mke wake alikuwa amemwacha baada ya moto kuharibu nyumba yao na mali zao.',
      'Kwa huruma, mke wangu alimpa Biblia yake mwenyewe ya King James Version (KJV), na mzee huyo akafurahi sana. Mchungaji Peter pia alimpa pesa ili anunue chakula.',
      'Tulieleza timu yetu mahitaji yake na kupanga kumtembelea tena pamoja na kile ambacho Bwana angeandaa. Tulimpelekea godoro kutoka nyumbani kwetu na nguo kadhaa kutoka kabatini mwangu. Waumini wenzetu walileta pia chakula na msaada wa kifedha. Tulipofika, ilikuwa furaha kubwa.',
      'Picha hii inamwonyesha mzee akiwa ameketi katika uwanja wetu wa mkutano wa injili, mke wangu akiwa kando yake, miezi kadhaa baadaye tulipotembelea tena jamii ya Ubimini katika eneo la serikali ya mtaa la Emohua, Jimbo la Rivers.',
      'Mara ya mwisho tulipomwona katika mojawapo ya mikutano yetu, alikuwa akitetemeka kwa baridi. Mke wangu alimkaribia na kumpa sweta yake mwenyewe—mfano wa vitendo wa upendo wa Kristo.',
      'Sasa amekwenda kuwa pamoja na Bwana. Hadithi yake inatukumbusha kwamba Injili lazima ionyeshwe pia kwa upendo na huruma ya vitendo.'
    ],
    oldClosing: 'Ungana nasi katika mashamba mengi ya mavuno ili kulinda mavuno. YESU PEKEE NDIYE ANAYEBADILISHA.',
    youngTitle: 'Yesu ndiye anayebadilisha', youngSubtitle: 'Maisha ya msichana yalitiwa moyo kupitia maombi na Injili',
    youngParagraphs: [
      'Tulipeleka Injili ya Kristo katika Emmanuel College, Ebocha, katika eneo la serikali ya mtaa la Ogba/Egbema/Ndoni, Jimbo la Rivers.',
      'Wakati wa kikao cha ushauri, tulishughulikia hali mbalimbali. Ningependa kusimulia kuhusu mwanafunzi mmoja aliyenieleza faraghani mapambano yake dhidi ya pombe.',
      'Alisema mara nyingi alisikia sauti ya ajabu ikimwambia achukue vifuko vya pombe kutoka dukani kwa mama yake. Kilichoanza kwa kifuko kimoja kikawa mazoea, na wakati mwingine alikuwa akinywa hadi vitatu kwa wakati mmoja.',
      'Niliomba kwa bidii pamoja naye, na kama tulivyoshuhudia, aliachiliwa kutoka katika kifungo hicho saa hiyohiyo.',
      'Baada ya miezi minane tulirudi katika shule hiyo, naye akathibitisha kwamba hakuwa amekunywa pombe tena.',
      'Asanteni kwa kusimama pamoja nasi katika Injili na kutusaidia kulifikia kizazi kipya kwa ujumbe wa Yesu Kristo.'
    ],
    youngClosing: 'YESU NDIYE ANAYEBADILISHA.',
    boyTitle: 'Mvulana aliyekuwa juu ya mti', boySubtitle: 'Mahitaji ya karo ya shule yalitatuliwa kwa huruma',
    boyImageAlt: 'Mwanafunzi mdogo ameketi juu ya mti wakati wa huduma ya shule',
    boyParagraphs: [
      'Tulipotembelea St. Michael School, iliyokuwa na shule nne, timu yetu ilimwona mvulana wa shule ya msingi ameketi juu ya mti wakati wa masomo, akiwa bado amevaa sare yake.',
      'Tulipomuuliza kwa nini, alijibu, “Kwa sababu ya kampeni ya karo ya shule, bwana.” Alieleza kwamba hakuwa akiishi na wazazi wake na kwamba muhula uliopita alirudishwa nyumbani kwa sababu ya karo ambayo haikulipwa. Alikosa masomo hadi mitihani ilipokwisha. Mwalimu wake alithibitisha maelezo yake.',
      'Kwa neema ya Mungu, tulilipa karo yake siku hiyo ili aweze kurudi masomoni. Tumeendelea kumsaidia mvulana huyo kila hitaji linapojitokeza.',
      'Utukufu kwa Bwana Yesu, na asanteni wote mnaoshirikiana nasi kugusa maisha tena na tena.'
    ],
    boyClosing: 'Ushirikiano wenu huwasaidia watoto kuendelea na shule na kudumisha tumaini. UTUKUFU WOTE NI WA MUNGU.',
    photoNote: 'Picha hizi ni vielelezo vya huduma za misheni na shule; si lazima ziwe picha za watu wanaosimuliwa katika kila ushuhuda.'
  },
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
            <ZoomIn className="h-4 w-4" aria-hidden="true" /> {viewPhoto}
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
