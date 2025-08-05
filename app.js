// Full BornToHire Logic

// Wait for DOM to load
window.addEventListener("DOMContentLoaded", () => {
  // Dashboard Stats
  const dashboardCards = document.getElementById("dashboard-cards");
  const cards = [
    "Total Candidates", "Active Positions", "Scheduled Interviews", "Reports Generated"
  ];
  cards.forEach((title) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${title}</h3><p>0</p>`;
    dashboardCards.appendChild(card);
  });

  // Candidate Form
  const candidateForm = document.getElementById("candidate-form");
  candidateForm.innerHTML = `
    <input placeholder="Name" id="cand-name" />
    <input placeholder="Country" id="cand-country" />
    <select id="cand-jobtype">
      <option>Permanent</option><option>Contract</option><option>C2H</option><option>Subcon</option>
    </select>
    <input placeholder="Visa/Work Auth" id="cand-auth" />
    <button type="button" onclick="addCandidate()">Add</button>`;

  // Directory Form
  const directoryForm = document.getElementById("directory-form");
  directoryForm.innerHTML = `
    <input placeholder="Phone" id="dir-phone" />
    <input placeholder="Note" id="dir-note" />
    <button type="button" onclick="addDirectoryEntry()">Save</button>`;

  // Settings Form
  const settingsForm = document.getElementById("settings-form");
  settingsForm.innerHTML = `
    <input placeholder="Your Name" id="set-name" />
    <input placeholder="LinkedIn URL" id="set-linkedin" />`;

  // Populate Tools
  const tools = [
    { name: "Kafka", desc: "Streaming data platform. Keywords: topic, stream, broker." },
    { name: "Jenkins", desc: "CI/CD pipeline tool. Look for: pipelines, jobs, integration." },
    { name: ".NET Developer", desc: "Backend dev using .NET. Skills: C#, ASP.NET, MVC." },
    { name: "AWS Data Engineer", desc: "Cloud data expert. Keywords: S3, Lambda, Glue." },
    { name: "React", desc: "Frontend JS lib. Terms: components, hooks, JSX." },
    { name: "Angular", desc: "Frontend framework. Skills: TypeScript, services, modules." },
  ];
  const toolsGrid = document.getElementById("tools-grid");
  tools.forEach(tool => {
    const card = document.createElement("div");
    card.className = "tool-card";
    card.innerHTML = `<strong>${tool.name}</strong><p>${tool.desc}</p>`;
    toolsGrid.appendChild(card);
  });
});

// Candidate Logic
function addCandidate() {
  const name = document.getElementById("cand-name").value;
  const country = document.getElementById("cand-country").value;
  const jobtype = document.getElementById("cand-jobtype").value;
  const auth = document.getElementById("cand-auth").value;
  const entry = `${name} (${jobtype}, ${country}) — Auth: ${auth}`;
  const li = document.createElement("li");
  li.textContent = entry;
  document.getElementById("candidate-list").appendChild(li);
}

// Directory Logic
function addDirectoryEntry() {
  const phone = document.getElementById("dir-phone").value;
  const note = document.getElementById("dir-note").value;
  const li = document.createElement("li");
  li.textContent = `${phone}: ${note}`;
  document.getElementById("directory-list").appendChild(li);
}

// Report Generator
function generateReport() {
  const name = document.getElementById("set-name").value || "Anonymous Recruiter";
  const timestamp = new Date().toLocaleString();
  const report = `Daily Report by ${name}\nDate: ${timestamp}\n- Candidates Added: ${document.getElementById("candidate-list").children.length}\n- Directory Notes: ${document.getElementById("directory-list").children.length}`;
  document.getElementById("report-output").textContent = report;
}

// Sign out
function signOut() {
  alert("Signing out...");
  window.location.reload();
}
