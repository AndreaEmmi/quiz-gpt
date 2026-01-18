export async function fetchQuiz(query: string): Promise<Question[]> {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/take-quiz`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query: query
            }),
        });

        if (!res.ok) {
            throw new Error(`Errore nella richiesta: ${res.statusText}`);
        }

        const data: Question[] = await res.json();
        return data;
    } catch (error) {
        console.error('Errore durante il recupero dei dati:', error);
        return [];
    }
}
