"use client";
import { useEffect } from "react";
import { captureLeadSource } from "../../lib/leadSource";

// Usynlig: husker første kilde (kanal og landingsside), så formularer kan sende den med.
export default function LeadSourceCapture() {
  useEffect(() => {
    captureLeadSource();
  }, []);
  return null;
}
