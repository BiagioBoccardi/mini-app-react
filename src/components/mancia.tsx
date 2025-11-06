import { useState } from 'react'

function CalcoloMancia() {
  const [conto, setConto] = useState(0);
  const [percentuale, setPercentuale] = useState(0);

  const mancia = conto * (percentuale / 100);
  const totale = conto + mancia;


  const resetCampi = () => {
    setConto(0);
    setPercentuale(0);
  };

  return (
    <div className='flex flex-col'>
      <h1 className='text-5xl text-blue-500 mt-2'>Calcola Mancia</h1>

      <input
        className='number max-w-50 mt-2'
        type="number"
        value={conto}
        onChange={(e) => setConto(parseFloat(e.target.value) || 0)}
        placeholder="Importo conto"
      />

      <input
        className='number max-w-50 mt-2'
        type="number"
        value={percentuale}
        onChange={(e) => setPercentuale(parseFloat(e.target.value) || 0)}
        placeholder="Percentuale mancia"
      />

      <button className='btn btn-primary max-w-50 mt-2' onClick={() => setPercentuale(10)}>10%</button>
      <button className='btn btn-primary max-w-50 mt-2' onClick={() => setPercentuale(15)}>15%</button>
      <button className='btn btn-primary max-w-50 mt-2' onClick={() => setPercentuale(20)}>20%</button>


      <button className='btn btn-secondary max-w-50 mt-2' onClick={resetCampi}>
        Reset
      </button>

      <p className='text-2xl mt-4'>Mancia: €{mancia.toFixed(2)}</p>
      <p className='text-2xl'>Totale: €{totale.toFixed(2)}</p>
    </div>
  );
}

export default CalcoloMancia;
