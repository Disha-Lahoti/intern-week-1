const API_BASE_URL = "https://smart-hygiene-backend.onrender.com";
let probabilityChart = null;

async function checkApiHealth() {
  const statusEl = document.getElementById("apiStatus");
  try {
    const res = await fetch(`${API_BASE_URL}/health`);
    const data = await res.json();
    if (data.status === "ok" && data.model_loaded) {
      statusEl.textContent = "API & Model Ready";
      statusEl.className = "badge badge-low";
    } else {
      statusEl.textContent = "Model Not Trained";
      statusEl.className = "badge badge-medium";
    }
  } catch {
    statusEl.textContent = "API Offline";
    statusEl.className = "badge badge-high";
  }
}

function renderProbabilityChart(probabilities) {
  const ctx = document.getElementById("probabilityChart").getContext("2d");
  const labels = ["Low", "Medium", "High"];
  const values = labels.map((lbl) => probabilities[lbl] ?? 0);

  if (probabilityChart) {
    probabilityChart.destroy();
  }

  probabilityChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Risk Probability (%)",
          data: values,
          backgroundColor: ["#16a34a", "#d97706", "#dc2626"],
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100 } },
      plugins: { legend: { display: false } },
    },
  });
}

async function loadHistory() {
  const tbody = document.getElementById("historyTableBody");
  try {
    const res = await fetch(`${API_BASE_URL}/api/history?limit=15`);
    const data = await res.json();
    tbody.innerHTML = "";

    if (!data.inspections.length) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;">No inspections recorded yet.</td></tr>`;
      return;
    }

    data.inspections.forEach((row) => {
      const badgeClass = `badge-${row.predicted_risk.toLowerCase()}`;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${row.facility_name}</td>
        <td>${row.facility_type}</td>
        <td><span class="badge ${badgeClass}">${row.predicted_risk}</span></td>
        <td>${row.confidence}%</td>
        <td>${row.days_since_last_deep_clean}</td>
        <td>${row.pest_sightings_last_30d}</td>
        <td>${new Date(row.inspected_at + "Z").toLocaleString()}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="7" style="color:#dc2626;">Failed to load history.</td></tr>`;
  }
}

document.getElementById("predictionForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errorEl = document.getElementById("errorMessage");
  const submitBtn = document.getElementById("submitBtn");
  errorEl.classList.add("hidden");
  submitBtn.disabled = true;
  submitBtn.textContent = "Analyzing...";

  const payload = {
    facility_name: document.getElementById("facility_name").value.trim(),
    facility_type: document.getElementById("facility_type").value,
    temperature_c: parseFloat(document.getElementById("temperature_c").value),
    humidity_pct: parseFloat(document.getElementById("humidity_pct").value),
    foot_traffic_daily: parseInt(document.getElementById("foot_traffic_daily").value, 10),
    days_since_last_deep_clean: parseInt(document.getElementById("days_since_last_deep_clean").value, 10),
    waste_disposal_compliance_pct: parseFloat(document.getElementById("waste_disposal_compliance_pct").value),
    handwash_station_ratio: parseFloat(document.getElementById("handwash_station_ratio").value),
    pest_sightings_last_30d: parseInt(document.getElementById("pest_sightings_last_30d").value, 10),
    water_quality_tds_ppm: parseFloat(document.getElementById("water_quality_tds_ppm").value),
    staff_hygiene_training_pct: parseFloat(document.getElementById("staff_hygiene_training_pct").value),
  };

  try {
    const res = await fetch(`${API_BASE_URL}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.detail || "Validation error occurred.");
    }

    const result = await res.json();
    document.getElementById("resultPlaceholder").classList.add("hidden");
    document.getElementById("resultPanel").classList.remove("hidden");

    const riskEl = document.getElementById("riskLevelText");
    riskEl.textContent = `${result.risk_level} Risk`;
    riskEl.style.color =
      result.risk_level === "High" ? "#dc2626" : result.risk_level === "Medium" ? "#d97706" : "#16a34a";

    document.getElementById("confidenceText").textContent = `${result.confidence}%`;

    const recList = document.getElementById("recommendationsList");
    recList.innerHTML = result.recommendations.map((tip) => `<li>${tip}</li>`).join("");

    renderProbabilityChart(result.probabilities);
    await loadHistory();
  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Predict Hygiene Risk";
  }
});

document.getElementById("refreshHistoryBtn").addEventListener("click", loadHistory);

checkApiHealth();
loadHistory();
