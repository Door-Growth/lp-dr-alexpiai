// Envia leads ao backend PHP; o token da Umbler nunca chega ao navegador.
for (const form of document.querySelectorAll('form.lead')) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector('button[type="submit"]');
    const original = button?.innerHTML;
    if (button) { button.disabled = true; button.textContent = 'Enviando…'; }
    const data = new FormData(form);
    const payload = {
      name: data.get('nome'), email: data.get('email'), phone: data.get('telefone'),
      consent: form.querySelector('.consent input')?.checked === true,
      location: form.dataset.location || 'alphaville', website: data.get('website') || ''
    };
    try {
      const response = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Não foi possível enviar seus dados.');
      alert('Recebemos seus dados. Nossa equipe entrará em contato.'); form.reset();
    } catch (error) {
      alert(error.message || 'Falha ao enviar. Tente novamente ou fale com a equipe pelo WhatsApp.');
    } finally { if (button) { button.disabled = false; button.innerHTML = original; } }
  });
}
