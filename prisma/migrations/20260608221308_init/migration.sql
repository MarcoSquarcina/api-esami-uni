-- CreateTable
CREATE TABLE "Esame" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "voto" INTEGER NOT NULL,
    "lode" BOOLEAN NOT NULL DEFAULT false,
    "cfu" INTEGER NOT NULL,
    "dataAppello" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Esame_pkey" PRIMARY KEY ("id")
);
