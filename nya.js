document.addEventListener('DOMContentLoaded', () => {
  const fields = document.querySelectorAll('.profile-field');
  fields.forEach(field => {
    field.addEventListener('dblclick', () => {
      if (field.classList.contains('editing')) return;
      const currentText = field.textContent;
      field.classList.add('editing');
      field.textContent = '';
      const textarea = document.createElement('textarea');
      textarea.className = 'edit-input';
      textarea.value = currentText;
      const resize = () => {
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
      };
      resize();
      textarea.addEventListener('input', resize);
      textarea.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          saveChanges(field, textarea);
        }
      });
      textarea.addEventListener('blur', () => {
        saveChanges(field, textarea);
      });
      field.appendChild(textarea);
      textarea.focus();
      textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    });
  });
  function saveChanges(field, textarea) {
    if (!field.classList.contains('editing')) return;
    const newValue = textarea.value.trim() ? textarea.value : field.dataset.original;
    field.textContent = newValue;
    field.classList.remove('editing');
    console.log('Поле ' + field.dataset.field + ' обновлено: ' + newValue);
  }
});