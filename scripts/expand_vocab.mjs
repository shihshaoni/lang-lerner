import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const jsonPath = resolve(__dirname, '../public/data/a1_lessons.json');
const existing = JSON.parse(readFileSync(jsonPath, 'utf8'));
let nextId = Math.max(...existing.map(e => e.id)) + 1;

function verb(topic, fr, es, it, frConj, esConj, itConj, frEx, esEx, itEx, trans, grammar) {
    return {
        id: nextId++, level: 'A1', category: 'verb', topic,
        languages: {
            french: { verb: fr, conjugation: obj6(frConj), example: frEx, translation: trans },
            spanish: { verb: es, conjugation: obj6(esConj), example: esEx, translation: trans },
            italian: { verb: it, conjugation: obj6(itConj), example: itEx, translation: trans }
        },
        grammar_comparison: grammar
    };
}

function obj6(arr) {
    const keys = [['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'], ['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos/ellas'], ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro']];
    // detect which language by first element
    for (const k of keys) {
        if (arr.length === 6) {
            // guess from verb patterns - just use the order French/Spanish/Italian based on caller
        }
    }
    // We'll use a simpler approach - pass keys with values
    return arr;
}

// Actually let's just use plain objects directly
function v(topic, data, grammar) {
    return { id: nextId++, level: 'A1', category: 'verb', topic, languages: data, grammar_comparison: grammar };
}
function n(topic, data, grammar) {
    return { id: nextId++, level: 'A1', category: 'noun', topic, languages: data, grammar_comparison: grammar };
}
function a(topic, data, grammar) {
    return { id: nextId++, level: 'A1', category: 'adjective', topic, languages: data, grammar_comparison: grammar };
}
function p(topic, data, grammar) {
    return { id: nextId++, level: 'A1', category: 'phrase', topic, languages: data, grammar_comparison: grammar };
}

const newEntries = [
    // ===== MORE VERBS =====
    v('to buy', {
        french: { verb: 'acheter', conjugation: { je: 'achète', tu: 'achètes', 'il/elle': 'achète', nous: 'achetons', vous: 'achetez', 'ils/elles': 'achètent' }, example: "J'achète du pain.", translation: 'I buy bread.' },
        spanish: { verb: 'comprar', conjugation: { yo: 'compro', tú: 'compras', 'él/ella': 'compra', nosotros: 'compramos', vosotros: 'compráis', 'ellos/ellas': 'compran' }, example: 'Compro pan.', translation: 'I buy bread.' },
        italian: { verb: 'comprare', conjugation: { io: 'compro', tu: 'compri', 'lui/lei': 'compra', noi: 'compriamo', voi: 'comprate', loro: 'comprano' }, example: 'Compro il pane.', translation: 'I buy bread.' }
    }, "Spanish 'comprar' and Italian 'comprare' share Latin root. French 'acheter' from 'accaptare'."),

    v('to walk', {
        french: { verb: 'marcher', conjugation: { je: 'marche', tu: 'marches', 'il/elle': 'marche', nous: 'marchons', vous: 'marchez', 'ils/elles': 'marchent' }, example: 'Je marche vite.', translation: 'I walk fast.' },
        spanish: { verb: 'caminar', conjugation: { yo: 'camino', tú: 'caminas', 'él/ella': 'camina', nosotros: 'caminamos', vosotros: 'camináis', 'ellos/ellas': 'caminan' }, example: 'Camino rápido.', translation: 'I walk fast.' },
        italian: { verb: 'camminare', conjugation: { io: 'cammino', tu: 'cammini', 'lui/lei': 'cammina', noi: 'camminiamo', voi: 'camminate', loro: 'camminano' }, example: 'Cammino veloce.', translation: 'I walk fast.' }
    }, "Spanish 'caminar' and Italian 'camminare' from Latin 'caminare'. French 'marcher' from Frankish."),

    v('to sing', {
        french: { verb: 'chanter', conjugation: { je: 'chante', tu: 'chantes', 'il/elle': 'chante', nous: 'chantons', vous: 'chantez', 'ils/elles': 'chantent' }, example: 'Je chante bien.', translation: 'I sing well.' },
        spanish: { verb: 'cantar', conjugation: { yo: 'canto', tú: 'cantas', 'él/ella': 'canta', nosotros: 'cantamos', vosotros: 'cantáis', 'ellos/ellas': 'cantan' }, example: 'Canto bien.', translation: 'I sing well.' },
        italian: { verb: 'cantare', conjugation: { io: 'canto', tu: 'canti', 'lui/lei': 'canta', noi: 'cantiamo', voi: 'cantate', loro: 'cantano' }, example: 'Canto bene.', translation: 'I sing well.' }
    }, "All from Latin 'cantare'. Very regular across all three languages."),

    v('to dance', {
        french: { verb: 'danser', conjugation: { je: 'danse', tu: 'danses', 'il/elle': 'danse', nous: 'dansons', vous: 'dansez', 'ils/elles': 'dansent' }, example: 'Je danse le tango.', translation: 'I dance the tango.' },
        spanish: { verb: 'bailar', conjugation: { yo: 'bailo', tú: 'bailas', 'él/ella': 'baila', nosotros: 'bailamos', vosotros: 'bailáis', 'ellos/ellas': 'bailan' }, example: 'Bailo el tango.', translation: 'I dance the tango.' },
        italian: { verb: 'ballare', conjugation: { io: 'ballo', tu: 'balli', 'lui/lei': 'balla', noi: 'balliamo', voi: 'ballate', loro: 'ballano' }, example: 'Ballo il tango.', translation: 'I dance the tango.' }
    }, "French 'danser' from Frankish. Spanish 'bailar' and Italian 'ballare' from Late Latin 'ballare'."),

    v('to play', {
        french: { verb: 'jouer', conjugation: { je: 'joue', tu: 'joues', 'il/elle': 'joue', nous: 'jouons', vous: 'jouez', 'ils/elles': 'jouent' }, example: 'Je joue au football.', translation: 'I play football.' },
        spanish: { verb: 'jugar', conjugation: { yo: 'juego', tú: 'juegas', 'él/ella': 'juega', nosotros: 'jugamos', vosotros: 'jugáis', 'ellos/ellas': 'juegan' }, example: 'Juego al fútbol.', translation: 'I play football.' },
        italian: { verb: 'giocare', conjugation: { io: 'gioco', tu: 'giochi', 'lui/lei': 'gioca', noi: 'giochiamo', voi: 'giocate', loro: 'giocano' }, example: 'Gioco a calcio.', translation: 'I play football.' }
    }, "All from Latin 'jocare'. Spanish has u→ue stem change. Italian 'calcio' means football (kick)."),

    v('to study', {
        french: { verb: 'étudier', conjugation: { je: 'étudie', tu: 'étudies', 'il/elle': 'étudie', nous: 'étudions', vous: 'étudiez', 'ils/elles': 'étudient' }, example: "J'étudie le français.", translation: 'I study French.' },
        spanish: { verb: 'estudiar', conjugation: { yo: 'estudio', tú: 'estudias', 'él/ella': 'estudia', nosotros: 'estudiamos', vosotros: 'estudiáis', 'ellos/ellas': 'estudian' }, example: 'Estudio español.', translation: 'I study Spanish.' },
        italian: { verb: 'studiare', conjugation: { io: 'studio', tu: 'studi', 'lui/lei': 'studia', noi: 'studiamo', voi: 'studiate', loro: 'studiano' }, example: "Studio l'italiano.", translation: 'I study Italian.' }
    }, "All from Latin 'studiare'. Very regular. Each example sentence references its own language!"),

    v('to work', {
        french: { verb: 'travailler', conjugation: { je: 'travaille', tu: 'travailles', 'il/elle': 'travaille', nous: 'travaillons', vous: 'travaillez', 'ils/elles': 'travaillent' }, example: 'Je travaille ici.', translation: 'I work here.' },
        spanish: { verb: 'trabajar', conjugation: { yo: 'trabajo', tú: 'trabajas', 'él/ella': 'trabaja', nosotros: 'trabajamos', vosotros: 'trabajáis', 'ellos/ellas': 'trabajan' }, example: 'Trabajo aquí.', translation: 'I work here.' },
        italian: { verb: 'lavorare', conjugation: { io: 'lavoro', tu: 'lavori', 'lui/lei': 'lavora', noi: 'lavoriamo', voi: 'lavorate', loro: 'lavorano' }, example: 'Lavoro qui.', translation: 'I work here.' }
    }, "French/Spanish from Latin 'tripalium'. Italian 'lavorare' from Latin 'laborare'."),

    v('to listen', {
        french: { verb: 'écouter', conjugation: { je: 'écoute', tu: 'écoutes', 'il/elle': 'écoute', nous: 'écoutons', vous: 'écoutez', 'ils/elles': 'écoutent' }, example: "J'écoute de la musique.", translation: 'I listen to music.' },
        spanish: { verb: 'escuchar', conjugation: { yo: 'escucho', tú: 'escuchas', 'él/ella': 'escucha', nosotros: 'escuchamos', vosotros: 'escucháis', 'ellos/ellas': 'escuchan' }, example: 'Escucho música.', translation: 'I listen to music.' },
        italian: { verb: 'ascoltare', conjugation: { io: 'ascolto', tu: 'ascolti', 'lui/lei': 'ascolta', noi: 'ascoltiamo', voi: 'ascoltate', loro: 'ascoltano' }, example: 'Ascolto la musica.', translation: 'I listen to music.' }
    }, "All from Latin 'auscultare'. All regular first conjugation verbs."),

    v('to understand', {
        french: { verb: 'comprendre', conjugation: { je: 'comprends', tu: 'comprends', 'il/elle': 'comprend', nous: 'comprenons', vous: 'comprenez', 'ils/elles': 'comprennent' }, example: 'Je comprends tout.', translation: 'I understand everything.' },
        spanish: { verb: 'entender', conjugation: { yo: 'entiendo', tú: 'entiendes', 'él/ella': 'entiende', nosotros: 'entendemos', vosotros: 'entendéis', 'ellos/ellas': 'entienden' }, example: 'Entiendo todo.', translation: 'I understand everything.' },
        italian: { verb: 'capire', conjugation: { io: 'capisco', tu: 'capisci', 'lui/lei': 'capisce', noi: 'capiamo', voi: 'capite', loro: 'capiscono' }, example: 'Capisco tutto.', translation: 'I understand everything.' }
    }, "Three different roots! French 'comprendre', Spanish 'entender', Italian 'capire'. Italian adds -isc- infix."),

    v('to wait / hope', {
        french: { verb: 'attendre', conjugation: { je: 'attends', tu: 'attends', 'il/elle': 'attend', nous: 'attendons', vous: 'attendez', 'ils/elles': 'attendent' }, example: "J'attends le bus.", translation: 'I wait for the bus.' },
        spanish: { verb: 'esperar', conjugation: { yo: 'espero', tú: 'esperas', 'él/ella': 'espera', nosotros: 'esperamos', vosotros: 'esperáis', 'ellos/ellas': 'esperan' }, example: 'Espero el autobús.', translation: 'I wait for the bus.' },
        italian: { verb: 'aspettare', conjugation: { io: 'aspetto', tu: 'aspetti', 'lui/lei': 'aspetta', noi: 'aspettiamo', voi: 'aspettate', loro: 'aspettano' }, example: "Aspetto l'autobus.", translation: 'I wait for the bus.' }
    }, "Spanish 'esperar' also means 'to hope'. French 'attendre' and Italian 'aspettare' only mean 'to wait'."),

    v('to run', {
        french: { verb: 'courir', conjugation: { je: 'cours', tu: 'cours', 'il/elle': 'court', nous: 'courons', vous: 'courez', 'ils/elles': 'courent' }, example: 'Je cours le matin.', translation: 'I run in the morning.' },
        spanish: { verb: 'correr', conjugation: { yo: 'corro', tú: 'corres', 'él/ella': 'corre', nosotros: 'corremos', vosotros: 'corréis', 'ellos/ellas': 'corren' }, example: 'Corro por la mañana.', translation: 'I run in the morning.' },
        italian: { verb: 'correre', conjugation: { io: 'corro', tu: 'corri', 'lui/lei': 'corre', noi: 'corriamo', voi: 'correte', loro: 'corrono' }, example: 'Corro la mattina.', translation: 'I run in the morning.' }
    }, "All from Latin 'currere'. French 'courir' is irregular. Spanish and Italian are regular."),

    v('to open', {
        french: { verb: 'ouvrir', conjugation: { je: 'ouvre', tu: 'ouvres', 'il/elle': 'ouvre', nous: 'ouvrons', vous: 'ouvrez', 'ils/elles': 'ouvrent' }, example: "J'ouvre la porte.", translation: 'I open the door.' },
        spanish: { verb: 'abrir', conjugation: { yo: 'abro', tú: 'abres', 'él/ella': 'abre', nosotros: 'abrimos', vosotros: 'abrís', 'ellos/ellas': 'abren' }, example: 'Abro la puerta.', translation: 'I open the door.' },
        italian: { verb: 'aprire', conjugation: { io: 'apro', tu: 'apri', 'lui/lei': 'apre', noi: 'apriamo', voi: 'aprite', loro: 'aprono' }, example: 'Apro la porta.', translation: 'I open the door.' }
    }, "Spanish 'abrir' and Italian 'aprire' from Latin 'aperire'. French 'ouvrir' from 'operire'."),

    v('to close', {
        french: { verb: 'fermer', conjugation: { je: 'ferme', tu: 'fermes', 'il/elle': 'ferme', nous: 'fermons', vous: 'fermez', 'ils/elles': 'ferment' }, example: 'Je ferme la fenêtre.', translation: 'I close the window.' },
        spanish: { verb: 'cerrar', conjugation: { yo: 'cierro', tú: 'cierras', 'él/ella': 'cierra', nosotros: 'cerramos', vosotros: 'cerráis', 'ellos/ellas': 'cierran' }, example: 'Cierro la ventana.', translation: 'I close the window.' },
        italian: { verb: 'chiudere', conjugation: { io: 'chiudo', tu: 'chiudi', 'lui/lei': 'chiude', noi: 'chiudiamo', voi: 'chiudete', loro: 'chiudono' }, example: 'Chiudo la finestra.', translation: 'I close the window.' }
    }, "Three different roots: French 'fermer' (firmare), Spanish 'cerrar' (serare), Italian 'chiudere' (claudere)."),

    v('to call', {
        french: { verb: 'appeler', conjugation: { je: 'appelle', tu: 'appelles', 'il/elle': 'appelle', nous: 'appelons', vous: 'appelez', 'ils/elles': 'appellent' }, example: "J'appelle ma mère.", translation: 'I call my mother.' },
        spanish: { verb: 'llamar', conjugation: { yo: 'llamo', tú: 'llamas', 'él/ella': 'llama', nosotros: 'llamamos', vosotros: 'llamáis', 'ellos/ellas': 'llaman' }, example: 'Llamo a mi madre.', translation: 'I call my mother.' },
        italian: { verb: 'chiamare', conjugation: { io: 'chiamo', tu: 'chiami', 'lui/lei': 'chiama', noi: 'chiamiamo', voi: 'chiamate', loro: 'chiamano' }, example: 'Chiamo mia madre.', translation: 'I call my mother.' }
    }, "All from Latin 'clamare'. Spanish 'llamar' (cl→ll). Italian 'chiamare' (cl→chi). French 'appeler' from 'appellare'."),

    v('to carry / wear', {
        french: { verb: 'porter', conjugation: { je: 'porte', tu: 'portes', 'il/elle': 'porte', nous: 'portons', vous: 'portez', 'ils/elles': 'portent' }, example: 'Je porte une veste.', translation: 'I wear a jacket.' },
        spanish: { verb: 'llevar', conjugation: { yo: 'llevo', tú: 'llevas', 'él/ella': 'lleva', nosotros: 'llevamos', vosotros: 'lleváis', 'ellos/ellas': 'llevan' }, example: 'Llevo una chaqueta.', translation: 'I wear a jacket.' },
        italian: { verb: 'portare', conjugation: { io: 'porto', tu: 'porti', 'lui/lei': 'porta', noi: 'portiamo', voi: 'portate', loro: 'portano' }, example: 'Porto una giacca.', translation: 'I wear a jacket.' }
    }, "French 'porter' and Italian 'portare' from Latin 'portare'. Spanish 'llevar' from Latin 'levare' (to lift)."),

    v('to take', {
        french: { verb: 'prendre', conjugation: { je: 'prends', tu: 'prends', 'il/elle': 'prend', nous: 'prenons', vous: 'prenez', 'ils/elles': 'prennent' }, example: 'Je prends le train.', translation: 'I take the train.' },
        spanish: { verb: 'tomar', conjugation: { yo: 'tomo', tú: 'tomas', 'él/ella': 'toma', nosotros: 'tomamos', vosotros: 'tomáis', 'ellos/ellas': 'toman' }, example: 'Tomo el tren.', translation: 'I take the train.' },
        italian: { verb: 'prendere', conjugation: { io: 'prendo', tu: 'prendi', 'lui/lei': 'prende', noi: 'prendiamo', voi: 'prendete', loro: 'prendono' }, example: 'Prendo il treno.', translation: 'I take the train.' }
    }, "French 'prendre' and Italian 'prendere' from Latin 'prendere'. Spanish 'tomar' from Greek 'tomos'."),

    v('to look for', {
        french: { verb: 'chercher', conjugation: { je: 'cherche', tu: 'cherches', 'il/elle': 'cherche', nous: 'cherchons', vous: 'cherchez', 'ils/elles': 'cherchent' }, example: 'Je cherche mes clés.', translation: 'I look for my keys.' },
        spanish: { verb: 'buscar', conjugation: { yo: 'busco', tú: 'buscas', 'él/ella': 'busca', nosotros: 'buscamos', vosotros: 'buscáis', 'ellos/ellas': 'buscan' }, example: 'Busco mis llaves.', translation: 'I look for my keys.' },
        italian: { verb: 'cercare', conjugation: { io: 'cerco', tu: 'cerchi', 'lui/lei': 'cerca', noi: 'cerchiamo', voi: 'cercate', loro: 'cercano' }, example: 'Cerco le mie chiavi.', translation: 'I look for my keys.' }
    }, "French 'chercher' and Italian 'cercare' from Latin 'circare' (to circle). Spanish 'buscar' from Germanic."),

    v('to help', {
        french: { verb: 'aider', conjugation: { je: 'aide', tu: 'aides', 'il/elle': 'aide', nous: 'aidons', vous: 'aidez', 'ils/elles': 'aident' }, example: 'Je t\'aide.', translation: 'I help you.' },
        spanish: { verb: 'ayudar', conjugation: { yo: 'ayudo', tú: 'ayudas', 'él/ella': 'ayuda', nosotros: 'ayudamos', vosotros: 'ayudáis', 'ellos/ellas': 'ayudan' }, example: 'Te ayudo.', translation: 'I help you.' },
        italian: { verb: 'aiutare', conjugation: { io: 'aiuto', tu: 'aiuti', 'lui/lei': 'aiuta', noi: 'aiutiamo', voi: 'aiutate', loro: 'aiutano' }, example: 'Ti aiuto.', translation: 'I help you.' }
    }, "All from Latin 'adjutare'. The root is recognizable across all three: aid-/ayud-/aiut-."),

    v('to love', {
        french: { verb: 'aimer', conjugation: { je: 'aime', tu: 'aimes', 'il/elle': 'aime', nous: 'aimons', vous: 'aimez', 'ils/elles': 'aiment' }, example: "J'aime la musique.", translation: 'I love music.' },
        spanish: { verb: 'amar', conjugation: { yo: 'amo', tú: 'amas', 'él/ella': 'ama', nosotros: 'amamos', vosotros: 'amáis', 'ellos/ellas': 'aman' }, example: 'Amo la música.', translation: 'I love music.' },
        italian: { verb: 'amare', conjugation: { io: 'amo', tu: 'ami', 'lui/lei': 'ama', noi: 'amiamo', voi: 'amate', loro: 'amano' }, example: 'Amo la musica.', translation: 'I love music.' }
    }, "All from Latin 'amare'. French 'aimer' also means 'to like'. Spanish/Italian 'amar' is stronger (love only)."),

    v('to learn', {
        french: { verb: 'apprendre', conjugation: { je: 'apprends', tu: 'apprends', 'il/elle': 'apprend', nous: 'apprenons', vous: 'apprenez', 'ils/elles': 'apprennent' }, example: "J'apprends vite.", translation: 'I learn fast.' },
        spanish: { verb: 'aprender', conjugation: { yo: 'aprendo', tú: 'aprendes', 'él/ella': 'aprende', nosotros: 'aprendemos', vosotros: 'aprendéis', 'ellos/ellas': 'aprenden' }, example: 'Aprendo rápido.', translation: 'I learn fast.' },
        italian: { verb: 'imparare', conjugation: { io: 'imparo', tu: 'impari', 'lui/lei': 'impara', noi: 'impariamo', voi: 'imparate', loro: 'imparano' }, example: 'Imparo in fretta.', translation: 'I learn fast.' }
    }, "French/Spanish from Latin 'apprehendere'. Italian 'imparare' from 'imparare' (different Latin root)."),

    // ===== MORE NOUNS =====
    n('day', {
        french: { word: 'jour', gender: 'm.', plural: 'jours', example: 'C\'est un beau jour.', translation: 'It\'s a beautiful day.' },
        spanish: { word: 'día', gender: 'm.', plural: 'días', example: 'Es un día bonito.', translation: 'It\'s a beautiful day.' },
        italian: { word: 'giorno', gender: 'm.', plural: 'giorni', example: 'È un bel giorno.', translation: 'It\'s a beautiful day.' }
    }, "All from Latin 'diurnum'. 'Bonjour/buenos días/buongiorno' = good day."),

    n('book', {
        french: { word: 'livre', gender: 'm.', plural: 'livres', example: 'Je lis un livre.', translation: 'I read a book.' },
        spanish: { word: 'libro', gender: 'm.', plural: 'libros', example: 'Leo un libro.', translation: 'I read a book.' },
        italian: { word: 'libro', gender: 'm.', plural: 'libri', example: 'Leggo un libro.', translation: 'I read a book.' }
    }, "All from Latin 'liber'. Spanish and Italian share 'libro'. French 'livre' also means 'pound'."),

    n('door', {
        french: { word: 'porte', gender: 'f.', plural: 'portes', example: 'La porte est ouverte.', translation: 'The door is open.' },
        spanish: { word: 'puerta', gender: 'f.', plural: 'puertas', example: 'La puerta está abierta.', translation: 'The door is open.' },
        italian: { word: 'porta', gender: 'f.', plural: 'porte', example: 'La porta è aperta.', translation: 'The door is open.' }
    }, "All from Latin 'porta'. Very similar: porte/puerta/porta."),

    n('car', {
        french: { word: 'voiture', gender: 'f.', plural: 'voitures', example: "J'ai une voiture rouge.", translation: 'I have a red car.' },
        spanish: { word: 'coche', gender: 'm.', plural: 'coches', example: 'Tengo un coche rojo.', translation: 'I have a red car.' },
        italian: { word: 'macchina', gender: 'f.', plural: 'macchine', example: 'Ho una macchina rossa.', translation: 'I have a red car.' }
    }, "Three different words! French 'voiture' (transport), Spanish 'coche' (coach), Italian 'macchina' (machine)."),

    n('street', {
        french: { word: 'rue', gender: 'f.', plural: 'rues', example: 'La rue est longue.', translation: 'The street is long.' },
        spanish: { word: 'calle', gender: 'f.', plural: 'calles', example: 'La calle es larga.', translation: 'The street is long.' },
        italian: { word: 'strada', gender: 'f.', plural: 'strade', example: 'La strada è lunga.', translation: 'The street is long.' }
    }, "Three different roots: French 'rue' (ruga), Spanish 'calle' (callis), Italian 'strada' (strata)."),

    n('dog', {
        french: { word: 'chien / chienne', gender: 'm./f.', plural: 'chiens / chiennes', example: "J'ai un chien.", translation: 'I have a dog.' },
        spanish: { word: 'perro / perra', gender: 'm./f.', plural: 'perros / perras', example: 'Tengo un perro.', translation: 'I have a dog.' },
        italian: { word: 'cane / cagna', gender: 'm./f.', plural: 'cani / cagne', example: 'Ho un cane.', translation: 'I have a dog.' }
    }, "French 'chien' and Italian 'cane' from Latin 'canis'. Spanish 'perro' has uncertain pre-Roman origin."),

    n('cat', {
        french: { word: 'chat / chatte', gender: 'm./f.', plural: 'chats / chattes', example: "J'ai un chat noir.", translation: 'I have a black cat.' },
        spanish: { word: 'gato / gata', gender: 'm./f.', plural: 'gatos / gatas', example: 'Tengo un gato negro.', translation: 'I have a black cat.' },
        italian: { word: 'gatto / gatta', gender: 'm./f.', plural: 'gatti / gatte', example: 'Ho un gatto nero.', translation: 'I have a black cat.' }
    }, "All from Latin 'cattus'. Very similar: chat/gato/gatto."),

    n('brother', {
        french: { word: 'frère', gender: 'm.', plural: 'frères', example: 'Mon frère est grand.', translation: 'My brother is tall.' },
        spanish: { word: 'hermano', gender: 'm.', plural: 'hermanos', example: 'Mi hermano es alto.', translation: 'My brother is tall.' },
        italian: { word: 'fratello', gender: 'm.', plural: 'fratelli', example: 'Mio fratello è alto.', translation: 'My brother is tall.' }
    }, "French 'frère' and Italian 'fratello' from Latin 'frater'. Spanish 'hermano' from Latin 'germanus'."),

    n('sister', {
        french: { word: 'sœur', gender: 'f.', plural: 'sœurs', example: 'Ma sœur est gentille.', translation: 'My sister is kind.' },
        spanish: { word: 'hermana', gender: 'f.', plural: 'hermanas', example: 'Mi hermana es amable.', translation: 'My sister is kind.' },
        italian: { word: 'sorella', gender: 'f.', plural: 'sorelle', example: 'Mia sorella è gentile.', translation: 'My sister is kind.' }
    }, "French 'sœur' and Italian 'sorella' from Latin 'soror'. Spanish 'hermana' from Latin 'germana'."),

    n('father', {
        french: { word: 'père', gender: 'm.', plural: 'pères', example: 'Mon père travaille.', translation: 'My father works.' },
        spanish: { word: 'padre', gender: 'm.', plural: 'padres', example: 'Mi padre trabaja.', translation: 'My father works.' },
        italian: { word: 'padre', gender: 'm.', plural: 'padri', example: 'Mio padre lavora.', translation: 'My father works.' }
    }, "All from Latin 'pater'. Spanish and Italian share 'padre'. French 'père' shortened over time."),

    n('mother', {
        french: { word: 'mère', gender: 'f.', plural: 'mères', example: 'Ma mère cuisine bien.', translation: 'My mother cooks well.' },
        spanish: { word: 'madre', gender: 'f.', plural: 'madres', example: 'Mi madre cocina bien.', translation: 'My mother cooks well.' },
        italian: { word: 'madre', gender: 'f.', plural: 'madri', example: 'Mia madre cucina bene.', translation: 'My mother cooks well.' }
    }, "All from Latin 'mater'. Spanish and Italian share 'madre'. French 'mère' shortened."),

    n('country', {
        french: { word: 'pays', gender: 'm.', plural: 'pays', example: 'La France est un beau pays.', translation: 'France is a beautiful country.' },
        spanish: { word: 'país', gender: 'm.', plural: 'países', example: 'España es un país bonito.', translation: 'Spain is a beautiful country.' },
        italian: { word: 'paese', gender: 'm.', plural: 'paesi', example: "L'Italia è un bel paese.", translation: 'Italy is a beautiful country.' }
    }, "All from Latin 'pagus/pagensis'. Nearly identical: pays/país/paese."),

    n('language', {
        french: { word: 'langue', gender: 'f.', plural: 'langues', example: 'Je parle trois langues.', translation: 'I speak three languages.' },
        spanish: { word: 'idioma', gender: 'm.', plural: 'idiomas', example: 'Hablo tres idiomas.', translation: 'I speak three languages.' },
        italian: { word: 'lingua', gender: 'f.', plural: 'lingue', example: 'Parlo tre lingue.', translation: 'I speak three languages.' }
    }, "French 'langue' and Italian 'lingua' from Latin 'lingua'. Spanish 'idioma' from Greek 'idioma'."),

    n('hand', {
        french: { word: 'main', gender: 'f.', plural: 'mains', example: 'Je lève la main.', translation: 'I raise my hand.' },
        spanish: { word: 'mano', gender: 'f.', plural: 'manos', example: 'Levanto la mano.', translation: 'I raise my hand.' },
        italian: { word: 'mano', gender: 'f.', plural: 'mani', example: 'Alzo la mano.', translation: 'I raise my hand.' }
    }, "All from Latin 'manus'. Spanish 'mano' is feminine despite ending in -o (unusual!)."),

    n('head', {
        french: { word: 'tête', gender: 'f.', plural: 'têtes', example: "J'ai mal à la tête.", translation: 'I have a headache.' },
        spanish: { word: 'cabeza', gender: 'f.', plural: 'cabezas', example: 'Me duele la cabeza.', translation: 'I have a headache.' },
        italian: { word: 'testa', gender: 'f.', plural: 'teste', example: 'Mi fa male la testa.', translation: 'I have a headache.' }
    }, "French 'tête' and Italian 'testa' from Latin 'testa' (pot/shell). Spanish 'cabeza' from Latin 'capitia'."),

    n('eye', {
        french: { word: 'œil', gender: 'm.', plural: 'yeux', example: "J'ai les yeux bleus.", translation: 'I have blue eyes.' },
        spanish: { word: 'ojo', gender: 'm.', plural: 'ojos', example: 'Tengo los ojos azules.', translation: 'I have blue eyes.' },
        italian: { word: 'occhio', gender: 'm.', plural: 'occhi', example: 'Ho gli occhi azzurri.', translation: 'I have blue eyes.' }
    }, "All from Latin 'oculus'. French 'œil→yeux' is one of the most irregular plurals in French!"),

    n('heart', {
        french: { word: 'cœur', gender: 'm.', plural: 'cœurs', example: 'Mon cœur bat vite.', translation: 'My heart beats fast.' },
        spanish: { word: 'corazón', gender: 'm.', plural: 'corazones', example: 'Mi corazón late rápido.', translation: 'My heart beats fast.' },
        italian: { word: 'cuore', gender: 'm.', plural: 'cuori', example: 'Il mio cuore batte forte.', translation: 'My heart beats fast.' }
    }, "All from Latin 'cor'. French 'cœur' and Italian 'cuore' are closer. Spanish 'corazón' added augmentative suffix."),

    n('sun', {
        french: { word: 'soleil', gender: 'm.', plural: 'soleils', example: 'Le soleil brille.', translation: 'The sun shines.' },
        spanish: { word: 'sol', gender: 'm.', plural: 'soles', example: 'El sol brilla.', translation: 'The sun shines.' },
        italian: { word: 'sole', gender: 'm.', plural: 'soli', example: 'Il sole splende.', translation: 'The sun shines.' }
    }, "All from Latin 'sol'. Spanish keeps it shortest. French 'soleil' from 'soliculus'. Italian 'sole' close to Latin."),

    n('sea', {
        french: { word: 'mer', gender: 'f.', plural: 'mers', example: 'La mer est calme.', translation: 'The sea is calm.' },
        spanish: { word: 'mar', gender: 'm./f.', plural: 'mares', example: 'El mar está tranquilo.', translation: 'The sea is calm.' },
        italian: { word: 'mare', gender: 'm.', plural: 'mari', example: 'Il mare è calmo.', translation: 'The sea is calm.' }
    }, "All from Latin 'mare'. Spanish 'mar' can be masculine or feminine. French 'mer' is always feminine."),

    n('table', {
        french: { word: 'table', gender: 'f.', plural: 'tables', example: 'La table est ronde.', translation: 'The table is round.' },
        spanish: { word: 'mesa', gender: 'f.', plural: 'mesas', example: 'La mesa es redonda.', translation: 'The table is round.' },
        italian: { word: 'tavolo', gender: 'm.', plural: 'tavoli', example: 'Il tavolo è rotondo.', translation: 'The table is round.' }
    }, "French 'table' from Latin 'tabula'. Spanish 'mesa' from Latin 'mensa'. Italian 'tavolo' from 'tabula'."),

    n('family', {
        french: { word: 'famille', gender: 'f.', plural: 'familles', example: 'Ma famille est grande.', translation: 'My family is big.' },
        spanish: { word: 'familia', gender: 'f.', plural: 'familias', example: 'Mi familia es grande.', translation: 'My family is big.' },
        italian: { word: 'famiglia', gender: 'f.', plural: 'famiglie', example: 'La mia famiglia è grande.', translation: 'My family is big.' }
    }, "All from Latin 'familia'. Very similar: famille/familia/famiglia."),

    n('room', {
        french: { word: 'chambre', gender: 'f.', plural: 'chambres', example: 'Ma chambre est petite.', translation: 'My room is small.' },
        spanish: { word: 'habitación', gender: 'f.', plural: 'habitaciones', example: 'Mi habitación es pequeña.', translation: 'My room is small.' },
        italian: { word: 'stanza', gender: 'f.', plural: 'stanze', example: 'La mia stanza è piccola.', translation: 'My room is small.' }
    }, "Three different words: French 'chambre' (camera), Spanish 'habitación' (habitatio), Italian 'stanza' (stantia)."),

    n('bread', {
        french: { word: 'pain', gender: 'm.', plural: 'pains', example: 'Le pain est frais.', translation: 'The bread is fresh.' },
        spanish: { word: 'pan', gender: 'm.', plural: 'panes', example: 'El pan está fresco.', translation: 'The bread is fresh.' },
        italian: { word: 'pane', gender: 'm.', plural: 'pani', example: 'Il pane è fresco.', translation: 'The bread is fresh.' }
    }, "All from Latin 'panis'. Nearly identical: pain/pan/pane."),

    n('window', {
        french: { word: 'fenêtre', gender: 'f.', plural: 'fenêtres', example: 'La fenêtre est ouverte.', translation: 'The window is open.' },
        spanish: { word: 'ventana', gender: 'f.', plural: 'ventanas', example: 'La ventana está abierta.', translation: 'The window is open.' },
        italian: { word: 'finestra', gender: 'f.', plural: 'finestre', example: 'La finestra è aperta.', translation: 'The window is open.' }
    }, "French 'fenêtre' and Italian 'finestra' from Latin 'fenestra'. Spanish 'ventana' from Latin 'ventus' (wind!)."),

    n('music', {
        french: { word: 'musique', gender: 'f.', plural: 'musiques', example: "J'aime la musique.", translation: 'I love music.' },
        spanish: { word: 'música', gender: 'f.', plural: 'músicas', example: 'Me gusta la música.', translation: 'I love music.' },
        italian: { word: 'musica', gender: 'f.', plural: 'musiche', example: 'Mi piace la musica.', translation: 'I love music.' }
    }, "All from Latin 'musica' (from Greek). Nearly identical across all three."),

    n('child', {
        french: { word: 'enfant', gender: 'm./f.', plural: 'enfants', example: "L'enfant joue.", translation: 'The child plays.' },
        spanish: { word: 'niño / niña', gender: 'm./f.', plural: 'niños / niñas', example: 'El niño juega.', translation: 'The child plays.' },
        italian: { word: 'bambino / bambina', gender: 'm./f.', plural: 'bambini / bambine', example: 'Il bambino gioca.', translation: 'The child plays.' }
    }, "Three different roots: French 'enfant' (infantem), Spanish 'niño' (uncertain), Italian 'bambino' (baby talk origin)."),

    n('flower', {
        french: { word: 'fleur', gender: 'f.', plural: 'fleurs', example: 'La fleur est belle.', translation: 'The flower is beautiful.' },
        spanish: { word: 'flor', gender: 'f.', plural: 'flores', example: 'La flor es hermosa.', translation: 'The flower is beautiful.' },
        italian: { word: 'fiore', gender: 'm.', plural: 'fiori', example: 'Il fiore è bello.', translation: 'The flower is beautiful.' }
    }, "All from Latin 'flos/florem'. Italian 'fiore' is masculine while French and Spanish are feminine!"),

    n('tree', {
        french: { word: 'arbre', gender: 'm.', plural: 'arbres', example: "L'arbre est grand.", translation: 'The tree is tall.' },
        spanish: { word: 'árbol', gender: 'm.', plural: 'árboles', example: 'El árbol es alto.', translation: 'The tree is tall.' },
        italian: { word: 'albero', gender: 'm.', plural: 'alberi', example: "L'albero è alto.", translation: 'The tree is tall.' }
    }, "All from Latin 'arbor'. Very similar: arbre/árbol/albero."),

    n('king', {
        french: { word: 'roi', gender: 'm.', plural: 'rois', example: 'Le roi est puissant.', translation: 'The king is powerful.' },
        spanish: { word: 'rey', gender: 'm.', plural: 'reyes', example: 'El rey es poderoso.', translation: 'The king is powerful.' },
        italian: { word: 're', gender: 'm.', plural: 're', example: 'Il re è potente.', translation: 'The king is powerful.' }
    }, "All from Latin 'rex/regem'. Italian 're' is invariable in plural. el Rey de España, le Roi de France."),

    // ===== MORE ADJECTIVES =====
    a('small / little', {
        french: { adjectives: { small: { masculine_singular: 'petit', feminine_singular: 'petite', masculine_plural: 'petits', feminine_plural: 'petites' } }, example: 'Le chat est petit.', translation: 'The cat is small.' },
        spanish: { adjectives: { small: { masculine_singular: 'pequeño', feminine_singular: 'pequeña', masculine_plural: 'pequeños', feminine_plural: 'pequeñas' } }, example: 'El gato es pequeño.', translation: 'The cat is small.' },
        italian: { adjectives: { small: { masculine_singular: 'piccolo', feminine_singular: 'piccola', masculine_plural: 'piccoli', feminine_plural: 'piccole' } }, example: 'Il gatto è piccolo.', translation: 'The cat is small.' }
    }, "Three different roots: French 'petit', Spanish 'pequeño', Italian 'piccolo'."),

    a('tall / high', {
        french: { adjectives: { tall: { masculine_singular: 'grand', feminine_singular: 'grande', masculine_plural: 'grands', feminine_plural: 'grandes' } }, example: 'Il est très grand.', translation: 'He is very tall.' },
        spanish: { adjectives: { tall: { masculine_singular: 'alto', feminine_singular: 'alta', masculine_plural: 'altos', feminine_plural: 'altas' } }, example: 'Es muy alto.', translation: 'He is very tall.' },
        italian: { adjectives: { tall: { masculine_singular: 'alto', feminine_singular: 'alta', masculine_plural: 'alti', feminine_plural: 'alte' } }, example: 'È molto alto.', translation: 'He is very tall.' }
    }, "Spanish and Italian share 'alto' from Latin 'altus'. French uses 'grand' for both big and tall."),

    a('young', {
        french: { adjectives: { young: { masculine_singular: 'jeune', feminine_singular: 'jeune', masculine_plural: 'jeunes', feminine_plural: 'jeunes' } }, example: 'Elle est jeune.', translation: 'She is young.' },
        spanish: { adjectives: { young: { masculine_singular: 'joven', feminine_singular: 'joven', masculine_plural: 'jóvenes', feminine_plural: 'jóvenes' } }, example: 'Ella es joven.', translation: 'She is young.' },
        italian: { adjectives: { young: { masculine_singular: 'giovane', feminine_singular: 'giovane', masculine_plural: 'giovani', feminine_plural: 'giovani' } }, example: 'Lei è giovane.', translation: 'She is young.' }
    }, "All from Latin 'juvenis'. Invariable for gender in all three languages: jeune/joven/giovane."),

    a('old (age)', {
        french: { adjectives: { old: { masculine_singular: 'vieux', feminine_singular: 'vieille', masculine_plural: 'vieux', feminine_plural: 'vieilles' } }, example: 'Mon grand-père est vieux.', translation: 'My grandfather is old.' },
        spanish: { adjectives: { old: { masculine_singular: 'viejo', feminine_singular: 'vieja', masculine_plural: 'viejos', feminine_plural: 'viejas' } }, example: 'Mi abuelo es viejo.', translation: 'My grandfather is old.' },
        italian: { adjectives: { old: { masculine_singular: 'vecchio', feminine_singular: 'vecchia', masculine_plural: 'vecchi', feminine_plural: 'vecchie' } }, example: 'Mio nonno è vecchio.', translation: 'My grandfather is old.' }
    }, "All from Latin 'vetulus'. French has irregular form 'vieil' before vowels. Italian doubles 'cc' in 'vecchio'."),

    a('rich', {
        french: { adjectives: { rich: { masculine_singular: 'riche', feminine_singular: 'riche', masculine_plural: 'riches', feminine_plural: 'riches' } }, example: 'Il est riche.', translation: 'He is rich.' },
        spanish: { adjectives: { rich: { masculine_singular: 'rico', feminine_singular: 'rica', masculine_plural: 'ricos', feminine_plural: 'ricas' } }, example: 'Es rico.', translation: 'He is rich.' },
        italian: { adjectives: { rich: { masculine_singular: 'ricco', feminine_singular: 'ricca', masculine_plural: 'ricchi', feminine_plural: 'ricche' } }, example: 'È ricco.', translation: 'He is rich.' }
    }, "All from Germanic 'rīki'. French 'riche' invariable for gender. Italian doubles 'cc'."),

    a('poor', {
        french: { adjectives: { poor: { masculine_singular: 'pauvre', feminine_singular: 'pauvre', masculine_plural: 'pauvres', feminine_plural: 'pauvres' } }, example: 'Il est pauvre.', translation: 'He is poor.' },
        spanish: { adjectives: { poor: { masculine_singular: 'pobre', feminine_singular: 'pobre', masculine_plural: 'pobres', feminine_plural: 'pobres' } }, example: 'Es pobre.', translation: 'He is poor.' },
        italian: { adjectives: { poor: { masculine_singular: 'povero', feminine_singular: 'povera', masculine_plural: 'poveri', feminine_plural: 'povere' } }, example: 'È povero.', translation: 'He is poor.' }
    }, "All from Latin 'pauper'. French/Spanish invariable for gender. Italian 'povero' has full 4 forms."),

    a('hot', {
        french: { adjectives: { hot: { masculine_singular: 'chaud', feminine_singular: 'chaude', masculine_plural: 'chauds', feminine_plural: 'chaudes' } }, example: 'Le café est chaud.', translation: 'The coffee is hot.' },
        spanish: { adjectives: { hot: { masculine_singular: 'caliente', feminine_singular: 'caliente', masculine_plural: 'calientes', feminine_plural: 'calientes' } }, example: 'El café está caliente.', translation: 'The coffee is hot.' },
        italian: { adjectives: { hot: { masculine_singular: 'caldo', feminine_singular: 'calda', masculine_plural: 'caldi', feminine_plural: 'calde' } }, example: 'Il caffè è caldo.', translation: 'The coffee is hot.' }
    }, "All from Latin 'calidus'. French 'chaud' and Italian 'caldo' have gender forms. Spanish 'caliente' is invariable."),

    a('cold', {
        french: { adjectives: { cold: { masculine_singular: 'froid', feminine_singular: 'froide', masculine_plural: 'froids', feminine_plural: 'froides' } }, example: "L'eau est froide.", translation: 'The water is cold.' },
        spanish: { adjectives: { cold: { masculine_singular: 'frío', feminine_singular: 'fría', masculine_plural: 'fríos', feminine_plural: 'frías' } }, example: 'El agua está fría.', translation: 'The water is cold.' },
        italian: { adjectives: { cold: { masculine_singular: 'freddo', feminine_singular: 'fredda', masculine_plural: 'freddi', feminine_plural: 'fredde' } }, example: "L'acqua è fredda.", translation: 'The water is cold.' }
    }, "All from Latin 'frigidus'. French 'froid', Spanish 'frío', Italian 'freddo'."),

    a('long', {
        french: { adjectives: { long: { masculine_singular: 'long', feminine_singular: 'longue', masculine_plural: 'longs', feminine_plural: 'longues' } }, example: 'Le film est long.', translation: 'The film is long.' },
        spanish: { adjectives: { long: { masculine_singular: 'largo', feminine_singular: 'larga', masculine_plural: 'largos', feminine_plural: 'largas' } }, example: 'La película es larga.', translation: 'The film is long.' },
        italian: { adjectives: { long: { masculine_singular: 'lungo', feminine_singular: 'lunga', masculine_plural: 'lunghi', feminine_plural: 'lunghe' } }, example: 'Il film è lungo.', translation: 'The film is long.' }
    }, "All from Latin 'longus'. French 'long/longue', Spanish 'largo', Italian 'lungo'."),

    a('short (height)', {
        french: { adjectives: { short: { masculine_singular: 'court', feminine_singular: 'courte', masculine_plural: 'courts', feminine_plural: 'courtes' } }, example: 'Le chemin est court.', translation: 'The path is short.' },
        spanish: { adjectives: { short: { masculine_singular: 'corto', feminine_singular: 'corta', masculine_plural: 'cortos', feminine_plural: 'cortas' } }, example: 'El camino es corto.', translation: 'The path is short.' },
        italian: { adjectives: { short: { masculine_singular: 'corto', feminine_singular: 'corta', masculine_plural: 'corti', feminine_plural: 'corte' } }, example: 'Il cammino è corto.', translation: 'The path is short.' }
    }, "All from Latin 'curtus'. Very similar: court/corto/corto."),

    // ===== MORE PHRASES =====
    p('how are you?', {
        french: { phrase: 'Comment allez-vous?', formal: 'Comment allez-vous?', informal: 'Ça va?', example: 'Bonjour! Comment allez-vous?', translation: 'Hello! How are you?' },
        spanish: { phrase: '¿Cómo estás?', formal: '¿Cómo está usted?', informal: '¿Cómo estás?', example: '¡Hola! ¿Cómo estás?', translation: 'Hello! How are you?' },
        italian: { phrase: 'Come stai?', formal: 'Come sta?', informal: 'Come stai?', example: 'Ciao! Come stai?', translation: 'Hello! How are you?' }
    }, "French has very different formal/informal. Spanish and Italian use verb forms for formality."),

    p('my name is...', {
        french: { phrase: "Je m'appelle...", formal: "Je m'appelle...", informal: "Je m'appelle...", example: "Je m'appelle Marie.", translation: 'My name is Marie.' },
        spanish: { phrase: 'Me llamo...', formal: 'Me llamo...', informal: 'Me llamo...', example: 'Me llamo María.', translation: 'My name is María.' },
        italian: { phrase: 'Mi chiamo...', formal: 'Mi chiamo...', informal: 'Mi chiamo...', example: 'Mi chiamo Maria.', translation: 'My name is Maria.' }
    }, "All literally mean 'I call myself'. French 's\'appeler', Spanish 'llamarse', Italian 'chiamarsi' — all reflexive."),

    p('how much / how many?', {
        french: { phrase: 'Combien?', formal: 'Combien coûte...?', informal: 'C\'est combien?', example: 'Combien ça coûte?', translation: 'How much does it cost?' },
        spanish: { phrase: '¿Cuánto?', formal: '¿Cuánto cuesta...?', informal: '¿Cuánto es?', example: '¿Cuánto cuesta esto?', translation: 'How much does this cost?' },
        italian: { phrase: 'Quanto?', formal: 'Quanto costa...?', informal: 'Quant\'è?', example: 'Quanto costa questo?', translation: 'How much does this cost?' }
    }, "French 'combien' is different. Spanish 'cuánto' and Italian 'quanto' from Latin 'quantum'."),

    p('where is...?', {
        french: { phrase: 'Où est...?', formal: 'Où se trouve...?', informal: 'Où est...?', example: 'Où est la gare?', translation: 'Where is the station?' },
        spanish: { phrase: '¿Dónde está...?', formal: '¿Dónde se encuentra...?', informal: '¿Dónde está...?', example: '¿Dónde está la estación?', translation: 'Where is the station?' },
        italian: { phrase: "Dov'è...?", formal: "Dove si trova...?", informal: "Dov'è...?", example: "Dov'è la stazione?", translation: 'Where is the station?' }
    }, "French 'où', Spanish 'dónde', Italian 'dove' — all from Latin 'ubi/unde'. Formal versions use reflexive 'se trouver'."),

    p("I don't understand", {
        french: { phrase: 'Je ne comprends pas', formal: 'Je ne comprends pas', informal: 'Je comprends pas', example: 'Excusez-moi, je ne comprends pas.', translation: "Excuse me, I don't understand." },
        spanish: { phrase: 'No entiendo', formal: 'No entiendo', informal: 'No entiendo', example: 'Perdón, no entiendo.', translation: "Sorry, I don't understand." },
        italian: { phrase: 'Non capisco', formal: 'Non capisco', informal: 'Non capisco', example: 'Scusi, non capisco.', translation: "Excuse me, I don't understand." }
    }, "French uses ne...pas sandwich. Spanish puts 'no' before verb. Italian 'non' before verb. Essential travel phrase!"),

    p('I would like...', {
        french: { phrase: 'Je voudrais...', formal: 'Je voudrais...', informal: 'Je veux...', example: 'Je voudrais un café, s\'il vous plaît.', translation: 'I would like a coffee, please.' },
        spanish: { phrase: 'Quisiera... / Me gustaría...', formal: 'Quisiera...', informal: 'Quiero...', example: 'Quisiera un café, por favor.', translation: 'I would like a coffee, please.' },
        italian: { phrase: 'Vorrei...', formal: 'Vorrei...', informal: 'Voglio...', example: 'Vorrei un caffè, per favore.', translation: 'I would like a coffee, please.' }
    }, "All use conditional tense for politeness. French 'voudrais', Spanish 'quisiera', Italian 'vorrei'."),

    p('nice to meet you', {
        french: { phrase: 'Enchanté(e)', formal: 'Enchanté(e)', informal: 'Enchanté(e)', example: 'Enchanté de faire votre connaissance.', translation: 'Pleased to meet you.' },
        spanish: { phrase: 'Mucho gusto', formal: 'Encantado/a de conocerle', informal: 'Mucho gusto', example: 'Mucho gusto en conocerte.', translation: 'Pleased to meet you.' },
        italian: { phrase: 'Piacere', formal: 'Piacere di conoscerLa', informal: 'Piacere', example: 'Piacere di conoscerti.', translation: 'Pleased to meet you.' }
    }, "French 'enchanté' = enchanted. Spanish 'mucho gusto' = much pleasure. Italian 'piacere' = pleasure."),

    p('what time is it?', {
        french: { phrase: 'Quelle heure est-il?', formal: 'Quelle heure est-il?', informal: 'Il est quelle heure?', example: 'Excusez-moi, quelle heure est-il?', translation: 'Excuse me, what time is it?' },
        spanish: { phrase: '¿Qué hora es?', formal: '¿Qué hora es?', informal: '¿Qué hora es?', example: 'Perdone, ¿qué hora es?', translation: 'Excuse me, what time is it?' },
        italian: { phrase: 'Che ora è? / Che ore sono?', formal: 'Che ore sono?', informal: 'Che ora è?', example: 'Scusi, che ore sono?', translation: 'Excuse me, what time is it?' }
    }, "Italian can use singular or plural depending on the hour. French inverts subject. Spanish is the simplest form."),

    p('cheers / to your health', {
        french: { phrase: 'Santé! / À votre santé!', formal: 'À votre santé!', informal: 'Santé!', example: 'Santé! À la vôtre!', translation: 'Cheers! To yours!' },
        spanish: { phrase: '¡Salud!', formal: '¡Salud!', informal: '¡Salud!', example: '¡Salud! ¡Por nosotros!', translation: 'Cheers! To us!' },
        italian: { phrase: 'Salute! / Cin cin!', formal: 'Alla salute!', informal: 'Cin cin!', example: 'Cin cin! Alla nostra!', translation: 'Cheers! To ours!' }
    }, "French/Spanish/Italian all have a 'health' toast: santé/salud/salute. Italian 'cin cin' mimics clinking glasses."),
];

const merged = [...existing, ...newEntries];
writeFileSync(jsonPath, JSON.stringify(merged, null, 2));
console.log(`✅ Expanded from ${existing.length} to ${merged.length} entries`);
