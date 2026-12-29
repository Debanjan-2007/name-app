const statusMessage = document.querySelector('#status');
const namesList = document.querySelector('#names');

async function loadNames() {
  try {
    const response = await fetch('/api');
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'The request failed.');
    }
    if (!Array.isArray(result.data)) {
      throw new Error('The backend returned an unexpected response.');
    }

    namesList.replaceChildren(
      ...result.data.map((name) => {
        const item = document.createElement('li');
        item.textContent = name;
        return item;
      }),
    );
    statusMessage.textContent = result.data.length
      ? `${result.data.length} names loaded.`
      : 'No names found.';
  } catch (error) {
    console.error('Unable to load names:', error);
    statusMessage.textContent = 'Could not load names. Check that the backend is running.';
  }
}

loadNames();
