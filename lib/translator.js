export async function translateText(text, targetLanguage) {
  if (!text) return '';

  try {
    const response = await fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: text,
        targetLanguage: targetLanguage
      })
    });

    const data = await response.json();

    if (data.success) {
      return data.translated;
    } else {
      console.error('Translation failed:', data.error);
      return text;
    }
  } catch (error) {
    console.error('Translation error:', error);
    return text;
  }
}