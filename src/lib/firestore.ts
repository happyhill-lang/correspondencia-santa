import { Firestore } from "@google-cloud/firestore";

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "dias-517904";

export const firestore = new Firestore({
  projectId: PROJECT_ID,
});

export const CARTAS_COLLECTION = "cartas";
