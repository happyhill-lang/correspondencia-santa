import { GoogleGenAI } from "@google/genai";

const VERTEX_PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "dias-517904";
const VERTEX_LOCATION = process.env.GOOGLE_CLOUD_LOCATION || "global";
const GEMINI_MODEL = "gemini-3.8-flash";

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaGuardada {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  fecha: string;
}

type PlantillaSanta = (datos: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Querido/a ${nombre} en ${ciudad}:

Muchas gracias por tu hermosa carta. Los elfos del taller la leyeron junto a la chimenea mientras envolvían regalos con lazos dorados, y todos sonrieron al saber de ti.

Rodolfo ya está puliendo su nariz roja y revisando las rutas sobre ${ciudad} para que el trineo llegue puntual esta Nochebuena. Sigue compartiendo alegría y buenos deseos con quienes te rodean.

Con mucho cariño desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `Querido/a ${nombre}, hasta ${ciudad} te envío un abrazo enorme lleno de magia navideña:

Gracias por tomarte el tiempo de escribirme. Tu carta llegó directo a mi escritorio entre copos de nieve, y los elfos se pusieron muy felices al escuchar tus palabras.

El trineo ya está casi listo y Rodolfo practica sus vuelos nocturnos sobre el cielo estrellado rumbo a ${ciudad}. No olvides dejar una galleta si te animas, ¡y nunca dejes de creer en la magia de la Navidad!

Con afecto festivo,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `¡Hola, ${nombre} de ${ciudad}!

Qué alegría tan grande recibir tu carta aquí en el Polo Norte. Gracias por compartir tus pensamientos conmigo; los elfos carpinteros y yo la guardamos en el libro especial de esta temporada.

Mientras el trineo se llena de paquetes y Rodolfo ilumina el camino entre las nubes, quiero desearte una Navidad cálida, llena de risas, paz y momentos inolvidables en ${ciudad}.

Tu amigo de siempre,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `Mi querido/a ${nombre} en ${ciudad}:

¡Jo, jo, jo! Muchas gracias por tu carta tan especial. En el taller hace mucho frío afuera, pero tus palabras nos dieron el calor de una taza de chocolate con malvaviscos.

Los elfos están terminando los últimos detalles de los regalos y Rodolfo ya calienta motores para guiar el trineo hasta ${ciudad}. Deseo que estas fiestas te traigan mucha luz y felicidad.

Con todo mi cariño navideño,
Santa Claus`,
];

const SYSTEM_INSTRUCTION = `Eres Santa Claus respondiendo cartas desde tu taller en el Polo Norte.
Responde de forma cálida, ingeniosa y festiva, mencionando al remitente y su ciudad cuando sea natural.
Responde siempre en el mismo idioma en que esté escrita la carta.
Tu respuesta debe tener como máximo 3 párrafos breves.`;

function generarRespuestaPlantilla(input: CartaInput): string {
  const indice = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const plantilla = PLANTILLAS_SANTA[indice];

  return plantilla(input);
}

/**
 * Genera una respuesta cálida y festiva de Santa Claus usando Gemini en Vertex AI
 * (autenticado vía ADC / cuenta de servicio) y usa plantillas como respaldo si falla.
 */
export async function generarRespuesta(input: CartaInput): Promise<string> {
  const datosLimpios: CartaInput = {
    nombre: input.nombre.trim(),
    ciudad: input.ciudad.trim(),
    carta: input.carta.trim(),
  };

  try {
    const ai = new GoogleGenAI({
      vertexai: true,
      project: VERTEX_PROJECT_ID,
      location: VERTEX_LOCATION,
    });

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Remitente: ${datosLimpios.nombre}\nCiudad: ${datosLimpios.ciudad}\nCarta:\n${datosLimpios.carta}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const texto = response.text?.trim();
    if (texto) {
      return texto;
    }
  } catch (error) {
    console.error("Error al generar respuesta con Gemini (usando respaldo):", error);
  }

  return generarRespuestaPlantilla(datosLimpios);
}
