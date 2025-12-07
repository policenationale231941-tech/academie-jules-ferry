/* main.js - Académie Jules Ferry (STYLE A) */

/* ====== Configuration ====== */
const ADMIN_EMAIL = "sachamaldobruni@gmail.com";
const PROMO = {
  active: true,
  text: "🎄 Réduction de Noël : -30% sur tous les hébergements jusqu'au 31 décembre !"
};
/* =========================== */

document.addEventListener("DOMContentLoaded", () => {
  // Affiche le ruban promo si actif
  if (PROMO.active) {
    const ribbon = document.createElement("div");
    ribbon.className = "ribbon";
    ribbon.textContent = PROMO.text;
    document.body.insertBefore(ribbon, document.body.firstChild);
  }

  // Intercepte tous les formulaires avec data-ajax="true"
  document.querySelectorAll("form[data-ajax='true']").forEach(form => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      await handleFormSubmit(form);
    });
  });

  // Admin quick-check : si page admin.html, hookup
  if (document.body.classList.contains("page-admin")) {
    const loginBtn = document.getElementById("adminLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", checkAdminLogin);
    }
  }
});

/* handle form submit via fetch to send_mail.php */
async function handleFormSubmit(form) {
  const submitBtn = form.querySelector("button[type='submit']");
  const statusEl = form.querySelector(".form-status");
  if (submitBtn) submitBtn.disabled = true;
  if (statusEl) {
    statusEl.textContent = "Envoi en cours…";
    statusEl.style.color = "#333";
  }

  // collect form data
  const fd = new FormData(form);
  // add a field type to help backend
  if (!fd.has("form_type")) fd.append("form_type", form.dataset.type || "general");

  try {
    // POST to send_mail.php (optionnel)
    const resp = await fetch(form.action || "send_mail.php", {
      method: "POST",
      body: fd
    });

    if (!resp.ok) throw new Error(`Erreur réseau: ${resp.status}`);
    const text = await resp.text();

    if (statusEl) {
      statusEl.innerHTML = "✅ Message envoyé. Merci !";
      statusEl.style.color = "green";
    }
    form.reset();
  } catch (err) {
    if (statusEl) {
      statusEl.innerHTML = "❌ Impossible d'envoyer le formulaire (voir console).";
      statusEl.style.color = "crimson";
    }
    console.error("Form send failed:", err);
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

/* admin login check (client-side quick-check) */
function checkAdminLogin() {
  const emailInput = document.getElementById("adminEmail");
  const status = document.getElementById("adminStatus");
  if (!emailInput || !status) return;
  const val = (emailInput.value || "").trim().toLowerCase();
  if (val === ADMIN_EMAIL.toLowerCase()) {
    status.textContent = "Accès autorisé. Redirection…";
    status.style.color = "green";
    // simulate dashboard access: show dashboard block if present
    const dash = document.getElementById("adminDashboard");
    if (dash) {
      dash.style.display = "block";
      emailInput.value = "";
      status.textContent = "Bienvenue, administrateur.";
    } else {
      // fallback: navigate to admin page (same)
      setTimeout(()=>{ location.hash = "#dashboard"; }, 600);
    }
  } else {
    status.textContent = "Accès refusé. Adresse non autorisée.";
    status.style.color = "crimson";
  }
}
