const API_KEY = 'YOUR_API_KEY_HERE';  // Add your key locally, never commit it

document.getElementById('ask-btn').addEventListener('click', async () => {
  const question = document.getElementById('question').value.trim();
  const answerEl = document.getElementById('answer');
  const errorEl = document.getElementById('error');

  answerEl.textContent = '';
  errorEl.textContent = '';

  if (!question) {
    errorEl.textContent = 'Please enter a question.';
    return;
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5',
        max_tokens: 300,
        system: 'You are a mysterious oracle who answers questions cryptically but truthfully. Keep answers under 3 sentences.',
        messages: [
          { role: 'user', content: question }
        ]
      })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error?.message || 'API request failed');
    }

    const data = await response.json();
    answerEl.textContent = data.content[0].text;

  } catch (err) {
    errorEl.textContent = `Error: ${err.message}`;
  }
});