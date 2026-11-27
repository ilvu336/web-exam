const result = document.querySelector('#result');

async function loadStudent() {
  try {
    const response = await fetch('./data/student.json');

    if (!response.ok) {
      throw new Error('Помилка HTTP');
    }

    const data = await response.json();
    result.textContent = `${data.name} — ${data.group}`;
  } catch {
    result.textContent = 'Не вдалося завантажити дані';
  }
}

loadStudent();