-- Migration: Readiness applications (2027 rework)
-- Date: 2026-12-31
-- New table only; no existing table is altered. Holds what a visitor
-- submits on /mulai/daftar: personal data, study goals and the list of
-- uploaded documents. The files live in the private storage bucket
-- "readiness-docs" (create it with public = false).
--
-- RLS is enabled with no policies: only the server (service role) reads
-- and writes this table.

CREATE TABLE IF NOT EXISTS "ReadinessApplication" (
  "id"              TEXT         NOT NULL,
  "fullName"        TEXT         NOT NULL,
  "whatsappNumber"  TEXT         NOT NULL,
  "email"           TEXT         NOT NULL,
  "lastEducation"   TEXT         NOT NULL,
  "targetCountry"   TEXT         NOT NULL,
  "targetCampus"    TEXT,
  "plannedIntake"   TEXT         NOT NULL,
  "linkedinUrl"     TEXT,
  "scholarshipPlan" TEXT,
  "interest"        TEXT,
  "documents"       JSONB        NOT NULL DEFAULT '[]'::jsonb,
  "status"          TEXT         NOT NULL DEFAULT 'received',
  "consentAt"       TIMESTAMP(3) NOT NULL,
  "uploadToken"     TEXT         NOT NULL,
  "createdAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ReadinessApplication_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "ReadinessApplication_createdAt_idx"
  ON "ReadinessApplication" ("createdAt");

ALTER TABLE "ReadinessApplication" ENABLE ROW LEVEL SECURITY;
