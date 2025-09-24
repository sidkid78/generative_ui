
export const generateUiFromPrompt = async (userPrompt: string): Promise<string> => {
    const res = await fetch('/api/generate-ui', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userPrompt })
    });

    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to generate UI.');
    }

    const { html } = await res.json();
    return html as string;
};
