// HOME PAGE LOGIC
const researchBtn = document.getElementById("researchBtn");
const companyInput = document.getElementById("companyInput");

if (researchBtn) {
  researchBtn.addEventListener("click", goToReport);
}

if (companyInput) {
  companyInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      goToReport();
    }
  });
}

function goToReport() {
  const company = companyInput.value.trim();

  if (!company) {
    alert("Please enter a company name or website URL.");
    return;
  }

  // Save company name in browser storage
  localStorage.setItem("companyName", company);

  // Redirect to report page
  window.location.href = "report.html";
}

// REPORT PAGE LOGIC
const reportCompanyName = document.getElementById("reportCompanyName");
const overviewText = document.getElementById("overviewText");

if (reportCompanyName) {
  const companyName = localStorage.getItem("companyName") || "Sample Company";
  reportCompanyName.textContent = `${companyName} - Company Report`;

  if (overviewText) {
    overviewText.textContent =
      `${companyName} appears to be a modern company with a digital presence and strong potential for operational improvement through AI and automation. Based on the provided company name or URL, the business likely serves customers through software, digital services, or online workflows. This report outlines possible business pain points, technology opportunities, and AI-driven automation recommendations that could help ${companyName} improve efficiency, customer engagement, and growth execution.`;
  }
}