import { Timestamp } from "@google-cloud/firestore";
import { NextResponse } from "next/server";
import { CARTAS_COLLECTION, firestore } from "@/lib/firestore";

const MAX_CARTAS = 20;

export async function GET() {
  try {
    const snapshot = await firestore
      .collection(CARTAS_COLLECTION)
      .orderBy("createdAt", "desc")
      .limit(MAX_CARTAS)
      .get();

    const cartas = snapshot.docs.map((doc) => {
      const data = doc.data();
      const createdAt =
        data.createdAt instanceof Timestamp
          ? data.createdAt.toDate().toISOString()
          : typeof data.createdAt === "string"
            ? data.createdAt
            : null;

      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt,
      };
    });

    return NextResponse.json({ cartas });
  } catch (error) {
    console.error("Error al leer cartas de Firestore:", error);
    return NextResponse.json(
      { error: "No pudimos obtener las cartas guardadas." },
      { status: 500 }
    );
  }
}
