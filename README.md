# Quiz GPT

A simple AI-powered quiz application that generates infinite questions in minutes. With AI, you can learn practically anything today, and this app makes learning more engaging and fun through an interactive quiz format.

## What it does

This application transforms any topic into an interactive quiz experience. Simply enter a topic (European capitals, English grammar, Roman history), choose your language and number of questions, and the AI generates a personalized quiz with four multiple-choice answers.

The beauty of this approach is that thanks to AI, **topics are virtually infinite** and each quiz can be different from the previous one. Learning becomes lighter, more natural, and perfect for children who can have fun, challenge each other, and acquire new knowledge simultaneously.

## Features

- Generate quizzes on any topic instantly
- Multi-language support for global learning
- Configurable number of questions (5-20)
- Immediate visual feedback (green for correct, red for wrong)
- Clean, intuitive interface designed for all ages
- Infinite variety thanks to AI generation

## Who can benefit

- **Lighter, more fun learning**: Perfect for reviewing concepts without the heaviness of traditional study
- **Challenges with friends**: Ideal for creating instant quizzes and comparing results
- **Children's learning**: Quiz format stimulates curiosity and makes learning more natural
- **AI experimentation**: A practical example of integrating AI models into real applications

## Technical details

Built with Next.js for the frontend and Python for the backend. Uses OpenAI's GPT models directly through their SDK (a fast solution without external frameworks). The system prompt is carefully crafted to generate coherent questions, correct answers, and easily usable format for the frontend.

## Getting started

```bash
# Install dependencies
npm install
cd server && pip install -r requirements.txt

# Setup environment variables
echo "NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000" > .env.local
echo "OPENAI_API_KEY=your_key_here" > server/.env

# Start the application
cd server && python app.py  # Backend
npm run dev                 # Frontend (new terminal)
```

Open http://localhost:3000 to start learning through play.

---

# Quiz GPT

Una semplice applicazione di quiz con intelligenza artificiale, capace di generare domande infinite in pochi minuti. Con l'AI oggi è possibile imparare praticamente qualsiasi cosa, e questa app rende l'apprendimento più coinvolgente e divertente attraverso un formato quiz interattivo.

## Cosa fa

Questa applicazione trasforma qualsiasi argomento in un'esperienza di quiz interattiva. Basta inserire un argomento (capitali europee, grammatica inglese, storia romana), scegliere la lingua e il numero di domande, e l'AI genera un quiz personalizzato con quattro risposte a scelta multipla.

Il bello di questo approccio è che, grazie all'AI, **gli argomenti sono praticamente infiniti** e ogni quiz può essere diverso dal precedente. L'apprendimento diventa più leggero, naturale e perfetto per i bambini che possono divertirsi, sfidarsi tra loro e allo stesso tempo acquisire nuove conoscenze.

## Funzionalità

- Genera quiz su qualsiasi argomento istantaneamente
- Supporto multilingua per apprendimento globale
- Numero di domande configurabile (5-20)
- Feedback visivo immediato (verde per corretto, rosso per sbagliato)
- Interfaccia pulita e intuitiva progettata per tutte le età
- Varietà infinita grazie alla generazione AI

## A chi può essere utile

- **Apprendere in modo più leggero e divertente**: Perfetto per ripassare concetti senza la pesantezza dello studio tradizionale
- **Sfide con amici**: Ideale per creare quiz al volo e confrontare i risultati
- **Apprendimento per bambini**: Il formato a quiz stimola la curiosità e rende l'apprendimento più naturale
- **Sperimentazione con l'AI**: Un esempio pratico di come integrare modelli AI in un'applicazione reale

## Dettagli tecnici

Costruito con Next.js per il frontend e Python per il backend. Utilizza i modelli GPT di OpenAI direttamente attraverso il loro SDK (una soluzione veloce senza framework esterni). Il system prompt è accuratamente costruito per generare domande coerenti, risposte corrette e un formato facilmente utilizzabile dal frontend.

## Come iniziare

```bash
# Installa le dipendenze
npm install
cd server && pip install -r requirements.txt

# Configura le variabili d'ambiente
echo "NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000" > .env.local
echo "OPENAI_API_KEY=your_key_here" > server/.env

# Avvia l'applicazione
cd server && python app.py  # Backend
npm run dev                 # Frontend (nuovo terminale)
```

Apri http://localhost:3000 per iniziare ad imparare giocando.


## Gallery

![Screenshot 1](./public/screenshots/first.png)

![Screenshot 2](./public/screenshots/second.png)

![Screenshot 3](./public/screenshots/third.png)

![Screenshot 4](./public/screenshots/fourth.png)

![Screenshot 5](./public/screenshots/fifth.png)
