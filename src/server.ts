import Fastify from 'fastify';
import { PrismaClient } from '@prisma/client';


// Inizializziamo Fastify (attivando il logger per vedere le richieste in console)

const fastify = Fastify({ logger: true });

// Inizializziamo Prisma Client per poter interagire con il database
const prisma = new PrismaClient();

// Definiamo l'interfaccia TypeScript per la creazione di un esame.
// In questo modo viene garantito l'auto-completamento e la validazione dei dati in ingresso.

interface BodyEsame {
    nome: string;
    voto: number;
    lode?: boolean;
    cfu: number;
}

// Interfaccia per leggere l'ID dall'URL (I Params).
interface ParamsEsame {
    id: string;
}

//-----------------------------------------
//--- Rotte per la gestione degli esami ---
//-----------------------------------------

// Creazione di un nuovo esame
// - '/esami' indirizzo end-point
// - corpo della richiesta del tipo BodyEsame
fastify.post<{ Body: BodyEsame }>('/esami', async (request, reply) => {

    // Destrutturazione (estrae i dati inviati dal client)
    const{ nome, voto, lode, cfu} = request.body;

    // Validazione dei dati
    if (voto < 18 || voto > 30){
        return reply.status(400).send({ errore: "Il voto deve essere compreso tra 18 e 30."});
    }

    // Creazione record nel database tramite Prisma
    const nuovoEsame = await prisma.esame.create({
        data: {
            nome,
            voto,
            lode: lode || false,
            cfu
        }
    });

    return reply.status(201).send(nuovoEsame);    
});


// Lettura: Ottenere una lista di tutti gli esami
fastify.get('/esami', async (request, reply) => {
    const esami = await prisma.esame.findMany({
        orderBy: { dataAppello: 'desc' }            // Ordinati dal piu' recente al piu' vecchio
    });
    return esami
});

// Lettura Avanzata: Calcolare statistiche e media ponderata
fastify.get('/esami/statistiche', async (request, reply) => {
    const esami = await prisma.esame.findMany();

    if (esami.length  === 0){
        return { mediaPonderata: 0, cfuTotali: 0, esamiSostenuti: 0};
    }

    let sommaVotiPerCfu = 0;
    let CfuTotali = 0;

    for (const esame of esami) {
        sommaVotiPerCfu += esame.voto * esame.cfu;
        CfuTotali += esame.cfu;
    }

    const mediaPonderata = sommaVotiPerCfu / CfuTotali;

    return {
        esamiSostenuti: esami.length,
        CfuTotali,
        mediaPonderata: parseFloat(mediaPonderata.toFixed(2)),
        // Formula per il voto base di laurea
        votoLaureaStimato: parseFloat(((mediaPonderata * 11) / 3).toFixed(2))
    };
});


// UPDATE: Modificare esame gia' esistente
fastify.put<{ Params: ParamsEsame, Body: BodyEsame }>('/esami/:id', async (request,reply) => {
    // Conversione id da stringa a numero
    const id = parseInt(request.params.id);
    const { nome, voto, lode, cfu } = request.body;

    // Controllo di sicurezza: se l'utente ha inserito lettere invece di un numero
    if(isNaN(id)){
        return reply.status(400).send({ errore: "Formato id non valido."});
    }

    try{
        // Richiesta a Prisma di aggiornare il record al relativo id
        const esameAggiornato = await prisma.esame.update({
            where: {id: id},
            data: { nome, voto, lode: lode || false, cfu}
        });

        return esameAggiornato;
    } catch (error) {
        // Se Prisma non trova l'esame, andra' in errore.
        return reply.status(400).send({errore: "Esame non trovato nel database."});
    }
});

// Rimozione esame

fastify.delete<{ Params: ParamsEsame }>('/esami/:id', async (request, reply) => {
    const id = parseInt(request.params.id);

    if (isNaN(id)) {
        return reply.status(400).send({ errore: "Formato ID non valido." });
    }

    try {
        // Chiediamo a Prisma di cancellare il record
        await prisma.esame.delete({
            where: { id: id }
        });

        // Restituiamo un messaggio di successo e il codice HTTP 200 (OK)
        return reply.status(200).send({ messaggio: "Esame eliminato con successo!" });
    } catch (error) {
        return reply.status(404).send({ errore: "Impossibile eliminare: esame non trovato." });
    }
});


// ==========================================
// AVVIO DEL SERVER
// ==========================================

const start = async () => {
    try {
        // Server in ascolto sulla porta 3000
        await fastify.listen({port: 3000});
        console.log('Server pronto e in ascolto su http://localhost:3000');
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();







