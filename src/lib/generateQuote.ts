import { GoogleGenAI } from '@google/genai'

//Definierar vilka uppgifter AI behöver
type QuoteInput = {
  companyName: string
  serviceName: string
  serviceDescription: string
  priceOre: number
}

//Genererar en offert med Gemini
export async function generateQuote(input: QuoteInput): Promise<string> {
  //Hämtar API-nyckeln från .env
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY saknas')
  }

  //Skapar Gemini-klienten
  const ai = new GoogleGenAI({ apiKey })

  //Omvandlar priset från öre till kronor
  const priceKr = input.priceOre / 100

  //Skickar informationen till Gemini
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: `
      Skriv en professionell offert på svenska.

      Kund: ${input.companyName}
      Tjänst: ${input.serviceName}
      Beskrivning: ${input.serviceDescription}
      Pris: ${priceKr} SEK exklusive moms.

      Använd endast informationen ovan.
      Hitta inte på priser, villkor eller leveranstider.
      Skriv en tydlig och professionell offerttext.
    `,
  })

  //Kontrollerar att AI returnerade text
  if (!response.text) {
    throw new Error('Gemini returnerade ingen text')
  }

  //Returnerar den genererade offerttexten
  return response.text
}
