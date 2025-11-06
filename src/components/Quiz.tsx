import { useState } from 'react'



const Quiz = () => {
  // ✅ 1. Qui inizializziamo subito la lista di domande come array
  const [domande] = useState([
    { testo: "Qual è il pianeta più vicino al Sole?", risposta: "mercurio" },
    { testo: "Chi ha dipinto la Gioconda?", risposta: "leonardo da vinci" },
    { testo: "Qual è la capitale del Canada?", risposta: "ottawa" },
    { testo: "Chi ha scritto I Promessi Sposi?", risposta: "alessandro manzoni" },
    { testo: "Qual è l’organo più grande del corpo umano?", risposta: "pelle" },
  ]);

  // ✅ 2. Aggiungiamo uno stato per tenere traccia di quale domanda mostrare
  const [indice, setIndice] = useState(0);

  // ✅ 3. Stati per risposta e risultato (questi vanno bene)
  const [risposta, setRisposta] = useState("");
  const [risultato, setRisultato] = useState("");

  // ✅ 4. Funzione che controlla la risposta dell’utente
  const verificaRisposta = () => {
    // prendiamo la risposta corretta della domanda corrente
    const rispostaCorretta = domande[indice].risposta.toLowerCase();

    if (risposta.trim().toLowerCase() === rispostaCorretta) {
      setRisultato("✅ Corretto!");
    } else {
      setRisultato("❌ Sbagliato! Riprova.");
    }
  };

  // ✅ 5. Funzione per passare alla prossima domanda
  const prossimaDomanda = () => {
    // controlliamo che non superi la lunghezza dell’array
    if (indice < domande.length - 1) {
      setIndice(indice + 1);
      setRisposta(""); // reset risposta
      setRisultato(""); // reset risultato
    } else {
      setRisultato("🎉 Hai completato il quiz!");
    }
  };

  return (
    <div className="flex flex-col justify-start p-6">
      <h1 className="text-5xl text-blue-500 font-bold mb-4">Quiz Interattivo</h1>

      {/* ✅ Mostriamo il testo della domanda corrente */}
      <p className="mb-4 text-lg">{domande[indice].testo}</p>

      <input
        type="text"
        placeholder="Scrivi la tua risposta..."
        value={risposta}
        onChange={(e) => setRisposta(e.target.value)}
        className="border p-2 rounded w-64 mb-4"
      />

      <div>
        {/* ✅ Pulsante per verificare la risposta */}
        <button className="btn btn-secondary mr-2" onClick={verificaRisposta}>
          Verifica Risposta
        </button>

        {/* ✅ Pulsante per passare alla prossima domanda */}
        <button className="btn btn-primary" onClick={prossimaDomanda}>
          Prossima Domanda
        </button>

        {/* ✅ Mostriamo il risultato solo se presente */}
        <p className="mt-4 text-lg font-semibold">{risultato}</p>
        <button className='btn btn-primary' onClick={Quiz}>Ripeti Quiz</button>
      </div>
    </div>
  );
};



 


export default Quiz