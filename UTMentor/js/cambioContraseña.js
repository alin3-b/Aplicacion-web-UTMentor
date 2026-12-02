const token = new URLSearchParams(location.hash.slice(1)).get("token") || "";
const tieneToken = /^[A-Za-z0-9_-]{43}$/.test(token);
const tokenAlert = document.getElementById("tokenAlert");
const form = document.getElementById("resetForm");
const submitBtn = document.getElementById("submitBtn");

if (!tieneToken) {
  tokenAlert.hidden = false;
  tokenAlert.style.display = "block";
  form.hidden = true;
}

// Reglas de contraseña
const rules = {
  len: (v) => v.length >= 8,
  up: (v) => /[A-ZÁÉÍÓÚÑ]/.test(v),
  low: (v) => /[a-záéíóúñ]/.test(v),
  num: (v) => /\d/.test(v),
  spec: (v) => /[^A-Za-z0-9ÁÉÍÓÚáéíóúÑñ\s]/.test(v),
};

const pw = document.getElementById("password");
const cf = document.getElementById("confirm");
const pwErr = document.getElementById("pwError");
const cfErr = document.getElementById("cfError");

const cLen = document.getElementById("cLen");
const cUp = document.getElementById("cUp");
const cLow = document.getElementById("cLow");
const cNum = document.getElementById("cNum");
const cSpec = document.getElementById("cSpec");

function setState(el, ok) {
  el.classList.toggle("ok", ok);
  el.classList.toggle("bad", !ok);
}

function validatePassword(showMsg = true) {
  const v = pw.value;
  const okLen = rules.len(v);
  const okUp = rules.up(v);
  const okLow = rules.low(v);
  const okNum = rules.num(v);
  const okSpec = rules.spec(v);

  setState(cLen, okLen);
  setState(cUp, okUp);
  setState(cLow, okLow);
  setState(cNum, okNum);
  setState(cSpec, okSpec);

  const tooLong = new TextEncoder().encode(v).length > 72;
  const allOk = okLen && okUp && okLow && okNum && okSpec && !tooLong;

  if (!v && showMsg) {
    pwErr.textContent = "Este campo es obligatorio.";
  } else if (tooLong && showMsg) {
    pwErr.textContent = "La contraseña es demasiado larga.";
  } else if (!allOk && showMsg) {
    pwErr.textContent = "La contraseña no cumple los requisitos.";
  } else {
    pwErr.textContent = "";
  }
  return allOk;
}

function validateConfirm(showMsg = true) {
  const v1 = pw.value;
  const v2 = cf.value;
  if (!v2 && showMsg) {
    cfErr.textContent = "Este campo es obligatorio.";
    return false;
  }
  if (v1 !== v2) {
    if (showMsg) cfErr.textContent = "Las contraseñas no coinciden.";
    return false;
  }
  cfErr.textContent = "";
  return true;
}

pw.addEventListener("input", () => {
  validatePassword(false);
  if (cf.value) validateConfirm(false);
});
cf.addEventListener("input", () => validateConfirm(false));

// Mostrar/ocultar contraseña
document.querySelectorAll(".toggle-pw").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-toggle");
    const input = document.getElementById(targetId);
    input.type = input.type === "password" ? "text" : "password";
  });
});

// Mensajes globales
const globalOk = document.getElementById("globalOk");
const globalErr = document.getElementById("globalErr");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!tieneToken || submitBtn.disabled) return;
  globalOk.style.display = "none";
  globalErr.style.display = "none";

  const okPw = validatePassword(true);
  const okCf = validateConfirm(true);
  if (!okPw || !okCf) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "Actualizando...";

  try {
    const res = await fetch('/api/auth/reset-password', {
      method:'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, password: pw.value })
    });

    const data = await res.json();

    if (!res.ok) {
      globalErr.textContent = data.error || "Error al actualizar la contraseña.";
      globalErr.style.display = "block";
      return;
    }

    history.replaceState(null, "", location.pathname);
    submitBtn.textContent = "Contraseña actualizada";
    globalOk.innerHTML =
      'Tu contraseña ha sido actualizada exitosamente. <a class="link" href="iniciarSesion.html">Inicia sesión ahora</a>.';
    globalOk.style.display = "block";
    // Limpia campos
    pw.value = "";
    cf.value = "";
    validatePassword(false);
    validateConfirm(false);
    
  } catch (error) {
    globalErr.textContent = "No se pudo actualizar la contraseña. Intenta nuevamente.";
    globalErr.style.display = "block";
  } finally {
    if (submitBtn.textContent === "Actualizando...") {
       submitBtn.disabled = false;
       submitBtn.textContent = "Restablecer contraseña";
    }
  }
});
