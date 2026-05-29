const steps = document.querySelectorAll('.step');
const pages = document.querySelectorAll('.page');
const nextButtons = document.querySelectorAll('.next');
const backButtons = document.querySelectorAll('.back');
const submitButton = document.getElementById('submit-btn');
const successMessage = document.getElementById('success-message');

const fields = {
  1: document.getElementById('field-1'),
  2: document.getElementById('field-2'),
  3: document.getElementById('field-3'),
  4: document.getElementById('field-4'),
};

function showPage(pageNumber) {
  pages.forEach(page => page.classList.add('hidden'));
  document.getElementById(`page-${pageNumber}`).classList.remove('hidden');
  steps.forEach(step => {
    step.classList.toggle('active', step.dataset.step === String(pageNumber));
  });
}

function validateStep(stepNumber) {
  const value = fields[stepNumber].value.trim();
  if (!value) {
    alert(`يجب إكمال الحقل في الصفحة ${stepNumber} قبل المتابعة.`);
    return false;
  }
  if (stepNumber === 2 && !value.includes('@')) {
    alert('أدخل عنوان بريد إلكتروني صالحاً.');
    return false;
  }
  return true;
}

nextButtons.forEach(button => {
  button.addEventListener('click', () => {
    const next = Number(button.dataset.next);
    const current = next - 1;
    if (!validateStep(current)) return;

    const nextStepButton = document.querySelector(`.step[data-step="${next}"]`);
    nextStepButton.disabled = false;
    showPage(next);
  });
});

backButtons.forEach(button => {
  button.addEventListener('click', () => {
    const prev = Number(button.dataset.prev);
    showPage(prev);
  });
});

submitButton.addEventListener('click', () => {
  if (!validateStep(4)) return;
  pages.forEach(page => page.classList.add('hidden'));
  successMessage.classList.remove('hidden');
});

showPage(1);
