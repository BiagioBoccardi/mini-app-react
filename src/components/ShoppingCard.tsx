import React, { useState } from "react";
import { ShoppingCart, Trash2, X } from "lucide-react";
import type { constants } from "fs/promises";

interface Prodotto {
  id: number;
  nome: string;
  categoria: string;
  prezzo: number;
  disponibilita: boolean;
  descrizione: string;
  quantita: number;
}

const prodottiElettronici: Prodotto[] = [
  {
    id: 1,
    nome: "Smartphone Samsung Galaxy S24",
    categoria: "Smartphone",
    prezzo: 899.99,
    disponibilita: true,
    descrizione: 'Display AMOLED 6.2", 256GB, tripla fotocamera 50MP',
    quantita: 10,
  },
  {
    id: 2,
    nome: "Laptop Dell XPS 15",
    categoria: "Notebook",
    prezzo: 1799.0,
    disponibilita: true,
    descrizione: "Intel i7 13th Gen, 16GB RAM, 1TB SSD, NVIDIA RTX 4060",
    quantita: 5,
  },
  {
    id: 3,
    nome: "Smartwatch Apple Watch Series 9",
    categoria: "Wearable",
    prezzo: 529.0,
    quantita: 5,
    disponibilita: true,
    descrizione: "Cassa 45mm, GPS + Cellular, monitoraggio salute avanzato",
  },
  {
    id: 4,
    nome: 'TV LG OLED C4 55"',
    categoria: "Televisore",
    prezzo: 1399.99,
    quantita: 5,
    disponibilita: true,
    descrizione: "4K OLED, Dolby Vision, WebOS, HDMI 2.1",
  },
  {
    id: 5,
    nome: "Cuffie Sony WH-1000XM5",
    categoria: "Audio",
    prezzo: 22,
    quantita: 12,
    disponibilita: true,
    descrizione: "Noise cancelling, Bluetooth 5.3, autonomia 30 ore",
  },
  {
    id: 6,
    nome: "Tablet iPad Air M2",
    categoria: "Tablet",
    prezzo: 789.0,
    quantita: 12,
    disponibilita: true,
    descrizione: "Display Liquid Retina 10.9”, chip M2, Touch ID",
  },
];

const ShoppingCard: React.FC = () => {
  const [carrello, setCarrello] = useState<Prodotto[]>([]);
  const [visibile, setVisibile] = useState(false);
  const [count, setCount]= useState(0);

  const aggiungiAlCarrello = (prodotto: Prodotto) => {
    if (!carrello.find((p) => p.id === prodotto.id)) {
      setCarrello([...carrello, prodotto]);
      setCount (count + 1);
    }
  };
  
  

  const svuotaCarrello = () => {
    setCarrello([]);
    setCount (0);
  };
  const rimuoviDalCarrello = (id: number) => {
  setCarrello(carrello.filter((p) => p.id !== id));
  setCount(count - 1);
};

  // Calcolo totale e spedizione
  const totale = carrello.reduce((somma, p) => somma + p.prezzo, 0);
  const costoSpedizione = totale > 50 ? 0 : 25;
  const totaleConSpedizione = totale + costoSpedizione;

  return (
    <div className="min-h-screen p-6 relative">
      {/* Icona del carrello */}
      <button
        onClick={() => setVisibile(true)}
        className="fixed top-5 right-5 p-3 bg-blue-500 text-white rounded-full shadow hover:scale-110 transition-transform"
      >
        <ShoppingCart size={28} />
        {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
        {count}
        </span>
        )}
      </button>

      {/* Lista prodotti in riga orizzontale */}
      <div className="flex gap-4 flex-wrap justify-center">
        {prodottiElettronici.map((p) => (
          <div
            key={p.id}
            className="w-[300px] bg-white rounded-2xl shadow p-4 border border-gray-200"
          >
            <h3 className="text-lg font-semibold text-blue-600">{p.nome}</h3>
            <p className="text-sm text-gray-500">{p.categoria}</p>
            <p className="font-bold mt-2">{p.prezzo.toFixed(2)} €</p>
            <p className="text-sm mt-1 text-gray-600">{p.descrizione}</p>

            <button
              onClick={() => aggiungiAlCarrello(p)}
              disabled={carrello.some((c) => c.id === p.id)}
              className={`mt-4 w-full py-2 rounded-lg transition ${
                carrello.some((c) => c.id === p.id)
                  ? "bg-green-500 text-white cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {carrello.some((c) => c.id === p.id)
                ? "Aggiunto ✅"
                : "Aggiungi al carrello"}
            </button>
            
           
          </div>
        ))}
      </div>

      {/* Modale carrello */}
      {visibile && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          onClick={() => setVisibile(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-lg p-6 w-11/12 max-w-3xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setVisibile(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <ShoppingCart /> Il tuo carrello
            </h2>

            {carrello.length === 0 ? (
              <p className="text-gray-500 text-center py-6">
                Il carrello è vuoto 🛒
              </p>
            ) : (
              <>
                <ul>
                  {carrello.map((p) => (
                    <li
                      key={p.id}
                      className="flex justify-between border-b py-2 text-gray-700"
                    >
                      <span>{p.nome}</span>
                      <span>{p.prezzo.toFixed(2)} €</span>
                      <button onClick={rimuoviDalCarrello}> 
                      <Trash2 />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 text-right">
                  <p className="text-lg font-bold text-gray-800">
                    Totale prodotti: {totale.toFixed(2)} €
                  </p>
                  <p
                    className={`mt-1 text-md font-semibold ${
                      costoSpedizione === 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    Spedizione:{" "}
                    {costoSpedizione === 0 ? "Gratis 🚚" : "25,00 €"}
                  </p>
                  <p className="mt-2 text-xl font-bold text-blue-600">
                    Totale da pagare: {totaleConSpedizione.toFixed(2)} €
                  </p>

                  <button
                    onClick={svuotaCarrello}
                    className="mt-4 flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    <Trash2 size={18} /> Svuota carrello
                  </button>

                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShoppingCard;
