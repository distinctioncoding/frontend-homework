// Phone format
const PHONE_RE = /^\+?\d[\d\s()-]{7,}$/;

const form = document.getElementById('signup-form');
const fields = {
  name: {
    el: document.getElementById('name'),
    err: document.getElementById('err-name'),
    validate: (v) => v.trim() ? null : 'Name is required.',
  },
  phone: {
    el: document.getElementById('phone'),
    err: document.getElementById('err-phone'),
    validate: (v) => {
      const t = v.trim();
      if (!t) return 'Phone number is required.';
      if (!PHONE_RE.test(t)) return 'Enter a valid phone number (e.g. +61 123 456 789).';
      return null;
    },
  },
  dulux: {
    el: document.getElementById('dulux'),
    err: document.getElementById('err-dulux'),
    validate: () => null, 
  },
};

function debounce(fn, wait = 250){
  let t;
  return function debounced(...args){
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

/*Error*/
function setError(el, errEl, message){
  const bad = Boolean(message);
  el.classList.toggle('is-error', bad);
  el.setAttribute('aria-invalid', bad ? 'true' : 'false');

  if (bad) {
    el.setAttribute('aria-describedby', errEl.id);
    errEl.textContent = message;
    errEl.classList.add('is-visible');
  } else {
    el.removeAttribute('aria-describedby');
    errEl.classList.remove('is-visible');
    errEl.textContent = '';
  }
}

function validateField(key){
  const { el, err, validate } = fields[key];
  const msg = validate(el.value);
  setError(el, err, msg);
  return !msg;
}

function validateAll(){
  let firstInvalid = null;
  const ok = Object.keys(fields).every((k) => {
    const valid = validateField(k);
    if (!valid && !firstInvalid) firstInvalid = fields[k].el;
    return valid;
  });
  return { ok, firstInvalid };
}

/*Toast*/
function showToast(message, type = 'info', duration = 4200){
  const root = document.getElementById('toast-root');
  if (!root) return;
  const item = document.createElement('div');
  item.className = `toast toast--${type}`;
  item.role = 'status';
  item.textContent = message;
  root.appendChild(item);

  const remove = () => item.parentNode && root.removeChild(item);
  const timer = setTimeout(remove, duration + 220);
  item.addEventListener('click', () => { clearTimeout(timer); remove(); });
}


Object.values(fields).forEach(({ el }) => {
  el.addEventListener('blur', () => validateField(el.id));
  el.addEventListener(
    'input',
    debounce(() => {
      if (el.classList.contains('is-error')) validateField(el.id);
    }, 250)
  );
});

form.addEventListener('submit', (e) => {
  e.preventDefault(); 
  const { ok, firstInvalid } = validateAll();
  if (!ok) {
    firstInvalid?.focus();
    showToast('Please fix the highlighted fields.', 'error');
    return;
  }
  // Mockup submit successful
  showToast('Signed up successfully!', 'success');
});