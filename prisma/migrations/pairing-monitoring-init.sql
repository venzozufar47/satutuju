-- Admin mentoring monitor: one flag per pairing + a log of the reminders the
-- admin sent by hand over WhatsApp. Additive only. RLS on with no policies:
-- only the service-role key (server) can read or write.
CREATE TABLE "PairingFlag" (
  "pairingId" TEXT NOT NULL,
  "flag"      TEXT NOT NULL,
  "note"      TEXT,
  "reviewAt"  TEXT,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "PairingFlag_pkey" PRIMARY KEY ("pairingId"),
  CONSTRAINT "PairingFlag_pairingId_fkey"
    FOREIGN KEY ("pairingId") REFERENCES "Pairing"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "PairingReminder" (
  "id"        TEXT NOT NULL,
  "pairingId" TEXT NOT NULL,
  "target"    TEXT NOT NULL,
  "note"      TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "PairingReminder_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "PairingReminder_pairingId_fkey"
    FOREIGN KEY ("pairingId") REFERENCES "Pairing"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "PairingReminder_pairingId_idx" ON "PairingReminder"("pairingId");

ALTER TABLE "PairingFlag" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PairingReminder" ENABLE ROW LEVEL SECURITY;
