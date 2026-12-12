(async () => {
  const form = document.getElementById("tr-form"), gate = document.getElementById("tr-signin");
  if (!form) return;
  await BWL.ready;
  (BWL.user ? form : gate).hidden = false;
  const st = document.getElementById("tr-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); st.className = "apply-status"; st.textContent = "";
    try {
      const d = await BWL.api("/api/trainer-request", { method: "POST", body: { goal: form.goal.value, mode: form.mode.value, location: form.location.value, budget: form.budget.value, notes: form.notes.value, email: form.email.value } });
      st.textContent = d.message; st.className = "apply-status ok"; form.notes.value = "";
    } catch (err) { st.textContent = err.message; st.className = "apply-status error"; }
  });
})();
