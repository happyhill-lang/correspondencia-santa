import { FieldValue } from "@google-cloud/firestore";
import { NextResponse } from "next/server";
import { CartaGuardada, generarRespuesta } from "@/lib/santa";
import { CARTAS_COLLECTION, firestore } from "@/lib/firestore";

const MAX_CARTA_LENGTH = 500;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nombre = typeof body?.nombre === "string" ? body.nombre.trim() : "";
    const ciudad = typeof body?.ciudad === "string" ? body.ciudad.trim() : "";
    const carta = typeof body?.carta === "string" ? body.carta.trim() : "";

    if (!nombre || !ciudad || !carta) {
      return NextResponse.json(
        {
          error:
            "Por favor completa tu nombre, tu ciudad y tu carta para Santa.",
        },
        { status: 400 }
      );
    }

    if (carta.length > MAX_CARTA_LENGTH) {
      return NextResponse.json(
        {
          error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`,
        },
        { status: 400 }
      );
    }

    const respuesta = await generarRespuesta({ nombre, ciudad, carta });

    const id = crypto.randomUUID();
    const fecha = new Date().toISOString();

    const nuevaCarta: CartaGuardada = {
      id,
      nombre,
      ciudad,
      carta,
      respuesta,
      fecha,
    };

    try {
      await firestore.collection(CARTAS_COLLECTION).doc(id).set({
        nombre,
        ciudad,
        carta,
        respuesta,
        createdAt: FieldValue.serverTimestamp(),
      });
    } catch (firestoreError) {
      console.error("Error al guardar carta en Firestore:", firestoreError);
    }

    return NextResponse.json(
      {
        carta: nuevaCarta,
        respuesta,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error: "No pudimos procesar tu carta. Intenta de nuevo.",
      },
      { status: 400 }
    );
  }
}
