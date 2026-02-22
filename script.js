const form = document.querySelector("#ccForm");
const msg = document.querySelector("#message");
const num = document.querySelector("#cardNumber");
const mm = document.querySelector("#month");
const yy = document.querySelector("#year");

function digits(v){ return v.replace(/\D/g, ""); }

function expired(m, y){
  const month = Number(m);
  const year = 2000 + Number(y);
  if (month < 1 || month > 12) return true;
  if (y.length !== 2) return true;

  const now = new Date();
  const cy = now.getFullYear();
  const cm = now.getMonth() + 1;

  if (year < cy) return true;
  if (year === cy && month < cm) return true;
  return false;
}

function mark(el, bad){ el.classList.toggle("error", bad); }

form.addEventListener("submit", (e) => {
  e.preventDefault();
  msg.textContent = "";
  [num, mm, yy].forEach(el => mark(el, false));

  let ok = true;

  if (digits(num.value) !== "1234123412341234"){ mark(num, true); ok = false; }
  if (!/^\d{2}$/.test(mm.value.trim())){ mark(mm, true); ok = false; }
  if (!/^\d{2}$/.test(yy.value.trim())){ mark(yy, true); ok = false; }

  if (ok && expired(mm.value.trim(), yy.value.trim())){
    mark(mm, true);
    mark(yy, true);
    ok = false;
  }

  msg.style.color = ok ? "#16a34a" : "#dc2626";
  msg.textContent = ok ? "Submitted successfully ✅" : "Invalid card number or expiration.";
});