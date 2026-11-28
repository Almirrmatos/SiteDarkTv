const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const submitBtn = form.querySelector('button[type="submit"]');

// Máscara: (00) 00000-0000
phoneInput.addEventListener('input', () => {
  let d = phoneInput.value.replace(/\D/g, '').slice(0, 11);
  if (d.length > 6) {
    d = d.length > 10
      ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
      : `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  } else if (d.length > 2) {
    d = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  } else if (d.length > 0) {
    d = `(${d}`;
  }
  phoneInput.value = d;
});

function setError(input, message) {
  document.getElementById(input.id + '-error').textContent = message;
  input.classList.toggle('invalid', Boolean(message));
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const digits = phoneInput.value.replace(/\D/g, '');
  let ok = true;

  if (name.length < 2) {
    setError(nameInput, 'Digite seu nome.');
    ok = false;
  } else {
    setError(nameInput, '');
  }

  if (digits.length < 10) {
    setError(phoneInput, 'Digite um telefone válido com DDD.');
    ok = false;
  } else {
    setError(phoneInput, '');
  }

  if (!ok) return;

  const goToThanks = () => {
    window.location.href = 'obrigado.html?nome=' + encodeURIComponent(name);
  };

  // Testando direto do arquivo (sem servidor): só abre a próxima página
  if (location.protocol === 'file:') return goToThanks();

  // Envia para o Netlify Forms e depois abre a página de agradecimento
  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando...';
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!res.ok) throw new Error('Falha no envio');
    goToThanks();
  } catch (err) {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar';
    setError(phoneInput, 'Não foi possível enviar agora. Tente novamente.');
  }
});