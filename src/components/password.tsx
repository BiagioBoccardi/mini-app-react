import { useState } from "react";

const PasswordGenerator = () => {
  const [password, setPassword] = useState("");

  // Stato delle checkbox
  const [rules, setRules] = useState({
    maiuscole: true,
    minuscole: true,
    numeri: true,
    speciali: true,
  });

  // Funzione per aggiornare le checkbox
  const toggleRule = (rule: string) => {
    setRules((prev) => ({ ...prev, [rule]: !prev[rule as keyof typeof prev] }));
  };

  // Funzione per generare la password
  const generaPassword = () => {
    let chars = "";
    if (rules.maiuscole) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (rules.minuscole) chars += "abcdefghijklmnopqrstuvwxyz";
    if (rules.numeri) chars += "0123456789";
    if (rules.speciali) chars += "!@#$%^&*()_+";

    if (!chars) {
      alert("Seleziona almeno una regola!");
      return;
    }

    let nuovaPassword = "";
    for (let i = 0; i < 12; i++) {
      nuovaPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(nuovaPassword);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <h1 className="text-5xl text-blue-500 mt-2">Generatore di Password</h1>

      <input
        type="text"
        className="input validator border p-2 rounded mt-2"
        placeholder="Password"
        value={password}
        readOnly
      />

      <ul className="flex flex-col gap-2 p-0 m-0 list-none mt-2">
        <li className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rules.maiuscole}
            onChange={() => toggleRule("maiuscole")}
          />
          <span>Lettere maiuscole</span>
        </li>
        <li className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rules.minuscole}
            onChange={() => toggleRule("minuscole")}
          />
          <span>Lettere minuscole</span>
        </li>
        <li className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rules.numeri}
            onChange={() => toggleRule("numeri")}
          />
          <span>Numeri</span>
        </li>
        <li className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rules.speciali}
            onChange={() => toggleRule("speciali")}
          />
          <span>Caratteri speciali</span>
        </li>
      </ul>

      <button className="btn btn-success mt-2" onClick={generaPassword}>
        Genera Password
      </button>
      <button
        className="btn btn-primary mt-2"
        onClick={async () => {
          await navigator.clipboard.writeText(password);
          alert("Password copiata negli appunti!");
        }}
      >
        Copia Password
      </button>
      <button className="btn btn-danger mt-2" onClick={() => setPassword("")}>
        Resetta Password
      </button>
    </div>
  );
};

export default PasswordGenerator;
