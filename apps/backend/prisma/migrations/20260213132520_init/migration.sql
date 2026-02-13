-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pet" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "breed" TEXT,
    "birthday" TIMESTAMP(3),
    "gender" TEXT,
    "weight" DOUBLE PRECISION,
    "ownerId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VaccineRecord" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "vaccineName" TEXT NOT NULL,
    "lastDate" TIMESTAMP(3) NOT NULL,
    "nextDate" TIMESTAMP(3),
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VaccineRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DewormingRecord" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "doneAt" TIMESTAMP(3) NOT NULL,
    "nextDueAt" TIMESTAMP(3),
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DewormingRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CheckupRecord" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "checkupDate" TIMESTAMP(3) NOT NULL,
    "hospital" TEXT,
    "diagnosis" TEXT,
    "weight" DOUBLE PRECISION,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CheckupRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MedicationReminder" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "medication" TEXT NOT NULL,
    "dosage" TEXT,
    "frequency" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "reminderTime" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MedicationReminder_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PhysiologicalLog" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "color" TEXT,
    "shape" TEXT,
    "bristolScore" INTEGER,
    "photoUrl" TEXT,
    "occurredAt" TIMESTAMP(3) NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PhysiologicalLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MedicalDocument" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "fileUrl" TEXT NOT NULL,
    "ocrText" TEXT,
    "takenAt" TIMESTAMP(3),
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MedicalDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PetFood" (
    "id" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "barcode" TEXT,
    "category" TEXT NOT NULL,
    "kcalPer100g" DOUBLE PRECISION NOT NULL,
    "proteinPercent" DOUBLE PRECISION,
    "fatPercent" DOUBLE PRECISION,
    "fiberPercent" DOUBLE PRECISION,
    "moisturePercent" DOUBLE PRECISION,
    "ingredients" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PetFood_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NutritionStandard" (
    "id" TEXT NOT NULL,
    "species" TEXT NOT NULL,
    "lifeStage" TEXT NOT NULL,
    "activity" TEXT NOT NULL,
    "derFactor" DOUBLE PRECISION NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NutritionStandard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FeedingPlan" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "targetKcal" DOUBLE PRECISION NOT NULL,
    "foodId" TEXT,
    "dailyGram" DOUBLE PRECISION,
    "snackRatio" DOUBLE PRECISION NOT NULL DEFAULT 0.1,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FeedingPlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MealRecord" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "foodId" TEXT,
    "name" TEXT NOT NULL,
    "amountGram" DOUBLE PRECISION NOT NULL,
    "kcal" DOUBLE PRECISION NOT NULL,
    "isSnack" BOOLEAN NOT NULL DEFAULT false,
    "eatenAt" TIMESTAMP(3) NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MealRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaterIntake" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "amountMl" DOUBLE PRECISION NOT NULL,
    "source" TEXT NOT NULL,
    "recordedAt" TIMESTAMP(3) NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WaterIntake_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PetAllergy" (
    "id" TEXT NOT NULL,
    "petId" TEXT NOT NULL,
    "ingredient" TEXT NOT NULL,
    "severity" TEXT,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PetAllergy_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "VaccineRecord_petId_idx" ON "VaccineRecord"("petId");

-- CreateIndex
CREATE INDEX "DewormingRecord_petId_idx" ON "DewormingRecord"("petId");

-- CreateIndex
CREATE INDEX "CheckupRecord_petId_idx" ON "CheckupRecord"("petId");

-- CreateIndex
CREATE INDEX "MedicationReminder_petId_idx" ON "MedicationReminder"("petId");

-- CreateIndex
CREATE INDEX "MedicationReminder_isActive_idx" ON "MedicationReminder"("isActive");

-- CreateIndex
CREATE INDEX "PhysiologicalLog_petId_idx" ON "PhysiologicalLog"("petId");

-- CreateIndex
CREATE INDEX "PhysiologicalLog_occurredAt_idx" ON "PhysiologicalLog"("occurredAt");

-- CreateIndex
CREATE INDEX "MedicalDocument_petId_idx" ON "MedicalDocument"("petId");

-- CreateIndex
CREATE INDEX "MedicalDocument_category_idx" ON "MedicalDocument"("category");

-- CreateIndex
CREATE UNIQUE INDEX "PetFood_barcode_key" ON "PetFood"("barcode");

-- CreateIndex
CREATE UNIQUE INDEX "NutritionStandard_species_lifeStage_activity_key" ON "NutritionStandard"("species", "lifeStage", "activity");

-- CreateIndex
CREATE INDEX "FeedingPlan_petId_idx" ON "FeedingPlan"("petId");

-- CreateIndex
CREATE INDEX "FeedingPlan_foodId_idx" ON "FeedingPlan"("foodId");

-- CreateIndex
CREATE INDEX "MealRecord_petId_idx" ON "MealRecord"("petId");

-- CreateIndex
CREATE INDEX "MealRecord_foodId_idx" ON "MealRecord"("foodId");

-- CreateIndex
CREATE INDEX "MealRecord_eatenAt_idx" ON "MealRecord"("eatenAt");

-- CreateIndex
CREATE INDEX "WaterIntake_petId_idx" ON "WaterIntake"("petId");

-- CreateIndex
CREATE INDEX "WaterIntake_recordedAt_idx" ON "WaterIntake"("recordedAt");

-- CreateIndex
CREATE INDEX "PetAllergy_petId_idx" ON "PetAllergy"("petId");

-- CreateIndex
CREATE UNIQUE INDEX "PetAllergy_petId_ingredient_key" ON "PetAllergy"("petId", "ingredient");

-- AddForeignKey
ALTER TABLE "Pet" ADD CONSTRAINT "Pet_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VaccineRecord" ADD CONSTRAINT "VaccineRecord_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DewormingRecord" ADD CONSTRAINT "DewormingRecord_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CheckupRecord" ADD CONSTRAINT "CheckupRecord_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicationReminder" ADD CONSTRAINT "MedicationReminder_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PhysiologicalLog" ADD CONSTRAINT "PhysiologicalLog_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicalDocument" ADD CONSTRAINT "MedicalDocument_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeedingPlan" ADD CONSTRAINT "FeedingPlan_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeedingPlan" ADD CONSTRAINT "FeedingPlan_foodId_fkey" FOREIGN KEY ("foodId") REFERENCES "PetFood"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MealRecord" ADD CONSTRAINT "MealRecord_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MealRecord" ADD CONSTRAINT "MealRecord_foodId_fkey" FOREIGN KEY ("foodId") REFERENCES "PetFood"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WaterIntake" ADD CONSTRAINT "WaterIntake_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PetAllergy" ADD CONSTRAINT "PetAllergy_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;
