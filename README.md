# Esercizi React - Mini App

Questa raccolta contiene 7 mini applicazioni progressive per imparare e praticare i concetti fondamentali di React: **useState**, **useEffect**, **props**, **children**, **form state** e **input controllati**.

**Stack tecnologico presupposto**: React + Vite + TypeScript + Tailwind CSS

> **Nota**: Gli esercizi 1-3 si concentrano su `useState`, `props` e concetti base. Gli esercizi 4-7 introducono progressivamente `useEffect` con complessità crescente.

---

## 1. Calcolatrice Mance
**Difficoltà**: ⭐ Facile
**Concetti**: useState, input controllati, props

### Descrizione
Crea un'applicazione per calcolare la mancia in un ristorante. L'utente inserisce il totale del conto e può scegliere una percentuale di mancia (10%, 15%, 20%) o inserire una percentuale personalizzata.

### Requisiti Funzionali
- Input per il totale del conto (controllato con useState)
- Bottoni per selezionare percentuali predefinite (10%, 15%, 20%)
- Input per percentuale personalizzata
- Mostrare in tempo reale:
  - Importo della mancia
  - Totale da pagare
  - Importo per persona (opzionale: input per numero di persone)

### Componenti Suggeriti
- `TipCalculator` - Componente principale
- `Button` - Componente riutilizzabile per i bottoni percentuale (usa props per label e onClick)
- `ResultCard` - Componente per mostrare i risultati (usa children per il contenuto)

### Suggerimenti Tecnici
```typescript
interface TipCalculatorState {
  billAmount: string;
  tipPercentage: number;
  customTip: string;
  numberOfPeople: number;
}
```

### Sfide Extra
- Validazione: impedire valori negativi
- Formattazione valuta (€)
- Reset del form
- Storia degli ultimi calcoli

---

## 2. Generatore di Password
**Difficoltà**: ⭐ Facile  
**Concetti**: useState, input controllati, props

### Descrizione
Crea un tool per generare password sicure con opzioni personalizzabili. L'utente può scegliere la lunghezza e i tipi di caratteri da includere.

### Requisiti Funzionali
- Slider o input per la lunghezza password (8-32 caratteri)
- Checkbox per includere:
  - Lettere maiuscole
  - Lettere minuscole
  - Numeri
  - Caratteri speciali
- Bottone "Genera Password"
- Visualizzazione della password generata
- Bottone "Copia" per copiare negli appunti (simulato con alert)
- Indicatore forza password (Debole/Media/Forte)

### Componenti Suggeriti
- `PasswordGenerator` - Componente principale
- `PasswordDisplay` - Box per mostrare la password (usa children)
- `PasswordOptions` - Form con le opzioni
- `StrengthIndicator` - Barra o badge che mostra la forza (usa props per il livello)

### Suggerimenti Tecnici
```typescript
interface PasswordOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}
```

### Sfide Extra
- Animazione quando si genera la password
- Storia delle ultime 5 password generate
- Prevenire generazione se nessuna opzione è selezionata
- Calcolo accurato della forza password

---

## 3. Timer Pomodoro
**Difficoltà**: ⭐⭐ Facile-Medio  
**Concetti**: useState, input controllati, props, children

### Descrizione
Implementa un timer per la tecnica Pomodoro. L'utente può avviare sessioni di lavoro (25 min) e pause (5 min), con controlli play/pause/reset.

### Requisiti Funzionali
- Display del tempo rimanente (formato MM:SS)
- Bottoni: Start, Pause, Reset
- Selezione modalità: Lavoro (25 min) o Pausa (5 min)
- Input per personalizzare i minuti di lavoro e pausa
- Cambio automatico tra lavoro e pausa (opzionale)
- Contatore sessioni completate
- Notifica visuale quando il timer finisce

### Componenti Suggeriti
- `PomodoroTimer` - Componente principale
- `TimerDisplay` - Mostra il tempo (grande e centrato)
- `TimerControls` - Bottoni di controllo (usa props per callbacks)
- `TimerSettings` - Form per impostare i minuti personalizzati
- `SessionCounter` - Badge che mostra le sessioni completate (usa children)

### Suggerimenti Tecnici
```typescript
interface TimerState {
  minutes: number;
  seconds: number;
  isRunning: boolean;
  mode: 'work' | 'break';
  sessionsCompleted: number;
  workDuration: number;
  breakDuration: number;
}

// Usa setInterval per il countdown
// Ricorda di fare cleanup con clearInterval
```

### Sfide Extra
- Suono o animazione alla fine del timer
- Pausa lunga ogni 4 sessioni (15 min)
- Salvataggio statistiche giornaliere
- Progress bar circolare

---

## 4. Quiz Interattivo
**Difficoltà**: ⭐⭐ Medio  
**Concetti**: useState, useEffect, props, children, form controllato

### Descrizione
Crea un'app quiz con domande a scelta multipla. Traccia le risposte dell'utente, mostra il punteggio finale e permetti di rifare il quiz.

### Requisiti Funzionali
- Array di domande con risposte multiple (almeno 5 domande)
- Visualizza una domanda alla volta
- Radio buttons per le risposte (input controllati)
- Bottone "Prossima domanda"
- Progress bar che mostra l'avanzamento
- Schermata finale con:
  - Punteggio (X su Y corrette)
  - Percentuale
  - Feedback basato sul punteggio
  - Bottone "Rifai il quiz"
- Evidenziazione risposte corrette/sbagliate (opzionale)

### Componenti Suggeriti
- `Quiz` - Componente principale con logica
- `Question` - Mostra una singola domanda (props: question, options, onAnswer)
- `ProgressBar` - Barra di avanzamento (props: current, total)
- `ResultScreen` - Schermata finale (props: score, total, onRestart)
- `Card` - Container riutilizzabile (usa children)

### Suggerimenti Tecnici
```typescript
interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // index della risposta corretta
}

interface QuizState {
  currentQuestion: number;
  selectedAnswer: number | null;
  answers: (number | null)[];
  showResults: boolean;
}

const questions: Question[] = [
  {
    id: 1,
    question: "Qual è l'hook per gestire lo stato in React?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    correctAnswer: 1
  },
  // ... altre domande
];
```

### Sfide Extra
- Timer per ogni domanda
- Categorie di domande
- Difficoltà progressiva
- Spiegazione per ogni risposta sbagliata

---

## 5. Shopping Cart
**Difficoltà**: ⭐⭐ Medio  
**Concetti**: useState (array/oggetti), useEffect, props, children

### Descrizione
Implementa un carrello della spesa. L'utente può aggiungere prodotti, modificare quantità, rimuovere articoli e vedere il totale aggiornato.

### Requisiti Funzionali
- Lista prodotti disponibili con nome, prezzo e immagine (emoji o testo)
- Bottone "Aggiungi al carrello" per ogni prodotto
- Carrello che mostra:
  - Prodotti aggiunti
  - Quantità per prodotto (con bottoni +/-)
  - Prezzo per riga (prezzo × quantità)
  - Bottone "Rimuovi" per ogni prodotto
- Riepilogo:
  - Subtotale
  - Spedizione (gratis sopra €50)
  - Totale
- Bottone "Svuota carrello"
- Badge con numero articoli nel carrello

### Componenti Suggeriti
- `ShoppingCart` - Componente principale
- `ProductList` - Lista prodotti disponibili
- `ProductCard` - Singolo prodotto (props: product, onAdd)
- `Cart` - Container carrello
- `CartItem` - Singolo item nel carrello (props: item, onUpdateQuantity, onRemove)
- `CartSummary` - Riepilogo totali (usa children per linee custom)
- `Badge` - Badge per contatore (props: count)

### Suggerimenti Tecnici
```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  image: string; // emoji
}

interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const products: Product[] = [
  { id: 1, name: "MacBook Pro", price: 2499, image: "💻" },
  { id: 2, name: "iPhone 15", price: 999, image: "📱" },
  // ... altri prodotti
];
```

### Sfide Extra
- Animazioni quando si aggiunge/rimuove
- Codice sconto con validazione
- Limite stock per prodotto
- Salvataggio carrello (simulato con alert)

---

## 6. Gestionale Spese
**Difficoltà**: ⭐⭐ Medio  
**Concetti**: useState (array), useEffect, form controllato, props

### Descrizione
Crea un'app per tracciare le spese personali. L'utente può aggiungere spese con categoria, filtrarle e vedere statistiche totali.

### Requisiti Funzionali
- Form per aggiungere spesa:
  - Descrizione (text input)
  - Importo (number input)
  - Categoria (select: Cibo, Trasporti, Svago, Casa, Altro)
  - Data (date input)
- Lista spese con tutte le informazioni
- Bottone "Elimina" per ogni spesa
- Filtri:
  - Per categoria (select o bottoni)
  - Per range di date
  - Bottone "Mostra tutte"
- Riepilogo:
  - Totale spese
  - Spesa media
  - Categoria con più spese
  - Breakdown per categoria (importo e percentuale)

### Componenti Suggeriti
- `ExpenseTracker` - Componente principale
- `ExpenseForm` - Form per nuova spesa (tutti input controllati)
- `ExpenseList` - Lista delle spese
- `ExpenseItem` - Singola spesa (props: expense, onDelete)
- `FilterBar` - Controlli per filtrare
- `Summary` - Box riepilogo statistiche (usa children per le card)
- `CategoryBadge` - Badge colorato per categoria (props: category)

### Suggerimenti Tecnici
```typescript
interface Expense {
  id: number;
  description: string;
  amount: number;
  category: 'food' | 'transport' | 'entertainment' | 'home' | 'other';
  date: string; // ISO format
}

interface ExpenseFormData {
  description: string;
  amount: string;
  category: string;
  date: string;
}

interface Filters {
  category: string; // 'all' o categoria specifica
  dateFrom: string;
  dateTo: string;
}
```

### Sfide Extra
- Validazione form (importo positivo, campi obbligatori)
- Ordinamento lista (per data, importo, categoria)
- Grafico a barre semplice con percentuali
- Budget mensile con alert se superato
- Esportazione dati (simulata)

---

## 7. Sistema di Prenotazione
**Difficoltà**: ⭐⭐⭐ Medio-Difficile  
**Concetti**: useState (multi-step), useEffect, form controllato complesso, props, children

### Descrizione
Implementa un sistema di prenotazione multi-step per un servizio (es. ristorante, hotel, parrucchiere). L'utente completa il form in più passaggi con validazione.

### Requisiti Funzionali
- **Step 1 - Seleziona Servizio**:
  - Cards selezionabili con servizi (es. Taglio, Colore, Piega)
  - Prezzo per ogni servizio
  - Possibilità di selezionare più servizi
  
- **Step 2 - Data e Ora**:
  - Date picker (input date)
  - Select per orario (slot disponibili)
  - Mostra servizi selezionati
  
- **Step 3 - Dati Personali**:
  - Nome (text input)
  - Email (email input)
  - Telefono (tel input)
  - Note aggiuntive (textarea)
  
- **Step 4 - Riepilogo e Conferma**:
  - Mostra tutti i dati inseriti
  - Totale da pagare
  - Checkbox "Accetto termini e condizioni"
  - Bottone "Conferma prenotazione"

- Navigazione:
  - Bottoni "Avanti" e "Indietro"
  - Progress indicator (1/4, 2/4, etc.)
  - "Avanti" disabilitato se validazione fallisce

### Componenti Suggeriti
- `BookingSystem` - Componente principale con state generale
- `StepIndicator` - Progress bar con step (props: currentStep, totalSteps)
- `ServiceSelection` - Step 1 (props: services, selected, onSelect)
- `ServiceCard` - Card servizio selezionabile (props: service, isSelected, onClick)
- `DateTimeSelection` - Step 2 (props: selectedServices, onDateChange, onTimeChange)
- `PersonalInfo` - Step 3 con form (props: formData, onChange)
- `BookingSummary` - Step 4 riepilogo (props: bookingData, onConfirm)
- `FormField` - Input riutilizzabile (props: label, value, onChange, error)
- `Button` - Bottone riutilizzabile (props: children, onClick, disabled, variant)

### Suggerimenti Tecnici
```typescript
interface Service {
  id: number;
  name: string;
  duration: number; // minuti
  price: number;
  description: string;
}

interface BookingData {
  services: number[]; // IDs dei servizi
  date: string;
  time: string;
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    notes: string;
  };
  termsAccepted: boolean;
}

interface BookingState {
  currentStep: number;
  data: BookingData;
  errors: {
    [key: string]: string;
  };
}

const services: Service[] = [
  { id: 1, name: "Taglio Uomo", duration: 30, price: 25, description: "..." },
  { id: 2, name: "Taglio Donna", duration: 45, price: 35, description: "..." },
  // ... altri servizi
];

// Funzioni di validazione per ogni step
const validateStep1 = (data: BookingData) => { ... };
const validateStep2 = (data: BookingData) => { ... };
const validateStep3 = (data: BookingData) => { ... };
```

### Sfide Extra
- Animazioni tra gli step
- Salvataggio progresso in localStorage (da simulare)
- Orari disponibili dinamici (alcuni già occupati)
- Calcolo automatico orario fine in base a servizi
- Email di conferma (simulata)
- Calendario interattivo invece di input date

---

## 🎯 Suggerimenti Generali

### Best Practices
1. **Componenti Riutilizzabili**: Crea componenti piccoli e riutilizzabili (Button, Input, Card, etc.)
2. **Type Safety**: Usa TypeScript per definire tutte le interfacce
3. **Validazione**: Implementa validazione robusta e messaggi di errore chiari
4. **Accessibilità**: Usa label corrette, aria-attributes quando necessario
5. **Styling**: Usa Tailwind CSS per uno styling rapido e consistente

### Pattern Comuni

#### Input Controllato
```typescript
const [value, setValue] = useState<string>('');

<input
  type="text"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  className="border rounded px-3 py-2"
/>
```

#### Gestione Array State
```typescript
// Aggiungere
setItems([...items, newItem]);

// Rimuovere
setItems(items.filter(item => item.id !== idToRemove));

// Aggiornare
setItems(items.map(item => 
  item.id === idToUpdate ? { ...item, ...updates } : item
));
```

#### Props con Children
```typescript
interface CardProps {
  title: string;
  children: React.ReactNode;
}

const Card: CardProps = ({ title, children }) => (
  <div className="border rounded-lg p-4">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <div>{children}</div>
  </div>
);
```

### Classi Tailwind Utili
```css
/* Layout */
flex, grid, container, mx-auto

/* Spacing */
p-4, m-2, space-y-4, gap-4

/* Typography */
text-lg, font-bold, text-gray-700

/* Colors */
bg-blue-500, text-white, border-gray-300

/* Interactive */
hover:bg-blue-600, focus:ring-2, cursor-pointer

/* Responsive */
sm:, md:, lg:, xl:
```

---

## 🚀 Come Iniziare

1. Crea un nuovo progetto React + Vite + TypeScript
2. Installa Tailwind CSS
3. Scegli un esercizio
4. Crea i componenti necessari
5. Implementa lo state management
6. Aggiungi styling
7. Testa tutte le funzionalità
8. Passa al prossimo esercizio!

Buon coding! 💪🚀
