import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allBooks = [
    { name: "Gênesis", chapters: 50, testament: "OT" },
    { name: "Êxodo", chapters: 40, testament: "OT" },
    { name: "Levítico", chapters: 27, testament: "OT" },
    { name: "Números", chapters: 36, testament: "OT" },
    { name: "Deuteronômio", chapters: 34, testament: "OT" },
    { name: "Josué", chapters: 24, testament: "OT" },
    { name: "Juízes", chapters: 21, testament: "OT" },
    { name: "Rute", chapters: 4, testament: "OT" },
    { name: "1 Samuel", chapters: 31, testament: "OT" },
    { name: "2 Samuel", chapters: 24, testament: "OT" },
    { name: "1 Reis", chapters: 22, testament: "OT" },
    { name: "2 Reis", chapters: 25, testament: "OT" },
    { name: "1 Crônicas", chapters: 29, testament: "OT" },
    { name: "2 Crônicas", chapters: 36, testament: "OT" },
    { name: "Esdras", chapters: 10, testament: "OT" },
    { name: "Neemias", chapters: 13, testament: "OT" },
    { name: "Ester", chapters: 10, testament: "OT" },
    { name: "Jó", chapters: 42, testament: "OT" },
    { name: "Salmos", chapters: 150, testament: "OT" },
    { name: "Provérbios", chapters: 31, testament: "OT" },
    { name: "Eclesiastes", chapters: 12, testament: "OT" },
    { name: "Cânticos", chapters: 8, testament: "OT" },
    { name: "Isaías", chapters: 66, testament: "OT" },
    { name: "Jeremias", chapters: 52, testament: "OT" },
    { name: "Lamentações", chapters: 5, testament: "OT" },
    { name: "Ezequiel", chapters: 48, testament: "OT" },
    { name: "Daniel", chapters: 12, testament: "OT" },
    { name: "Oseias", chapters: 14, testament: "OT" },
    { name: "Joel", chapters: 3, testament: "OT" },
    { name: "Amós", chapters: 9, testament: "OT" },
    { name: "Obadias", chapters: 1, testament: "OT" },
    { name: "Jonas", chapters: 4, testament: "OT" },
    { name: "Miqueias", chapters: 7, testament: "OT" },
    { name: "Naum", chapters: 3, testament: "OT" },
    { name: "Habacuque", chapters: 3, testament: "OT" },
    { name: "Sofonias", chapters: 3, testament: "OT" },
    { name: "Ageu", chapters: 2, testament: "OT" },
    { name: "Zacarias", chapters: 14, testament: "OT" },
    { name: "Malaquias", chapters: 4, testament: "OT" },
    { name: "Mateus", chapters: 28, testament: "NT" },
    { name: "Marcos", chapters: 16, testament: "NT" },
    { name: "Lucas", chapters: 24, testament: "NT" },
    { name: "João", chapters: 21, testament: "NT" },
    { name: "Atos", chapters: 28, testament: "NT" },
    { name: "Romanos", chapters: 16, testament: "NT" },
    { name: "1 Coríntios", chapters: 16, testament: "NT" },
    { name: "2 Coríntios", chapters: 13, testament: "NT" },
    { name: "Gálatas", chapters: 6, testament: "NT" },
    { name: "Efésios", chapters: 6, testament: "NT" },
    { name: "Filipenses", chapters: 4, testament: "NT" },
    { name: "Colossenses", chapters: 4, testament: "NT" },
    { name: "1 Tessalonicenses", chapters: 5, testament: "NT" },
    { name: "2 Tessalonicenses", chapters: 3, testament: "NT" },
    { name: "1 Timóteo", chapters: 6, testament: "NT" },
    { name: "2 Timóteo", chapters: 4, testament: "NT" },
    { name: "Tito", chapters: 3, testament: "NT" },
    { name: "Filemom", chapters: 1, testament: "NT" },
    { name: "Hebreus", chapters: 13, testament: "NT" },
    { name: "Tiago", chapters: 5, testament: "NT" },
    { name: "1 Pedro", chapters: 5, testament: "NT" },
    { name: "2 Pedro", chapters: 3, testament: "NT" },
    { name: "1 João", chapters: 5, testament: "NT" },
    { name: "2 João", chapters: 1, testament: "NT" },
    { name: "3 João", chapters: 1, testament: "NT" },
    { name: "Judas", chapters: 1, testament: "NT" },
    { name: "Apocalipse", chapters: 22, testament: "NT" }
];

function generatePlan(booksList) {
    const totalChapters = booksList.reduce((acc, book) => acc + book.chapters, 0);
    const days = 365;
    const chaptersPerDay = totalChapters / days;

    const plan = [];
    let currentBookIdx = 0;
    let currentChapter = 1;

    for (let d = 1; d <= days; d++) {
        let chaptersDue = Math.round(d * chaptersPerDay) - Math.round((d - 1) * chaptersPerDay);
        const dailyReading = [];

        for (let i = 0; i < chaptersDue; i++) {
            if (currentBookIdx >= booksList.length) break;

            const book = booksList[currentBookIdx];

            let existingEntry = dailyReading.find(e => e.book === book.name);
            if (!existingEntry) {
                existingEntry = { book: book.name, chapters: [] };
                dailyReading.push(existingEntry);
            }

            existingEntry.chapters.push(currentChapter);

            currentChapter++;
            if (currentChapter > book.chapters) {
                currentBookIdx++;
                currentChapter = 1;
            }
        }

        plan.push({ day: d, reading: dailyReading });
    }
    return plan;
}

// 1. Standard
const standardBooks = [...allBooks];

// 2. Chronological (Rough approximation)
// This is a simplified chronological list for demonstration.
const chronologicalOrder = [
    "Gênesis", "Jó", "Êxodo", "Levítico", "Números", "Deuteronômio", "Josué", "Juízes", "Rute",
    "1 Samuel", "2 Samuel", "1 Crônicas", "Salmos", "1 Reis", "2 Reis", "2 Crônicas", "Provérbios", "Eclesiastes", "Cânticos",
    "Jonas", "Amós", "Oseias", "Joel", "Miqueias", "Isaías", "Naum", "Habacuque", "Sofonias", "Jeremias", "Lamentações",
    "Obadias", "Ezequiel", "Daniel", "Esdras", "Neemias", "Ester", "Ageu", "Zacarias", "Malaquias",
    "Mateus", "Marcos", "Lucas", "João", "Atos", "Tiago", "Gálatas", "1 Tessalonicenses", "2 Tessalonicenses",
    "1 Coríntios", "2 Coríntios", "Romanos", "Efésios", "Colossenses", "Filemom", "Filipenses",
    "1 Timóteo", "Tito", "1 Pedro", "2 Pedro", "2 Timóteo", "Hebreus", "Judas", "1 João", "2 João", "3 João", "Apocalipse"
];

const chronologicalBooks = [];
chronologicalOrder.forEach(name => {
    const book = allBooks.find(b => b.name === name);
    if (book) chronologicalBooks.push(book);
    else console.warn("Missing chronological book:", name);
});
// Add any missing if list incomplete
allBooks.forEach(b => {
    if (!chronologicalBooks.includes(b)) chronologicalBooks.push(b);
});


// 3. Intercalated (OT, NT, OT, NT ...)
const otBooks = allBooks.filter(b => b.testament === 'OT');
const ntBooks = allBooks.filter(b => b.testament === 'NT');
const intercalatedBooks = [];
let otIdx = 0, ntIdx = 0;
while (otIdx < otBooks.length || ntIdx < ntBooks.length) {
    if (otIdx < otBooks.length) intercalatedBooks.push(otBooks[otIdx++]);
    if (ntIdx < ntBooks.length) intercalatedBooks.push(ntBooks[ntIdx++]);
}

const plans = {
    standard: {
        id: 'standard',
        title: 'Leitura Padrão',
        description: 'De Gênesis a Apocalipse na ordem sequencial.',
        data: generatePlan(standardBooks)
    },
    chronological: {
        id: 'chronological',
        title: 'Leitura Cronológica',
        description: 'A Bíblia na ordem cronológica dos fatos históricos.',
        data: generatePlan(chronologicalBooks)
    },
    intercalated: {
        id: 'intercalated',
        title: 'Leitura Intercalada',
        description: 'Intercala um livro do Antigo Testamento com um do Novo Testamento.',
        data: generatePlan(intercalatedBooks)
    }
};

const outputDir = path.join(__dirname, '../src/data');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(path.join(outputDir, 'biblePlans.json'), JSON.stringify(plans, null, 2));

console.log("Generated 3 reading plans in biblePlans.json");
