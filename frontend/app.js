const API_BASE = window.location.origin + "/api";

// Fetch and render all projects
async function loadProjects() {
  const grid = document.getElementById("projects-grid");
  try {
    const res = await fetch(`${API_BASE}/projects`);
    const json = await res.json();

    if (!json.success || json.data.length === 0) {
      grid.innerHTML =
        '<p class="loading-msg">No projects yet. Add some from the admin panel!</p>';
      return;
    }

    grid.innerHTML = json.data.map((p) => createProjectCard(p)).join("");
  } catch (err) {
    grid.innerHTML =
      '<p class="loading-msg">Could not load projects. Is the server running?</p>';
  }
}

function createProjectCard(project) {
  const tags = (project.techStack || [])
    .map((t) => `<span class="tech-tag">${t}</span>`)
    .join("");

  const imgSection = project.imageUrl
    ? `<img src="${project.imageUrl}" alt="${project.title}" />`
    : "";

  return `
    <div class="project-card">
      ${imgSection}
      <div class="project-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech-tags">${tags}</div>
        <div class="project-links">
          ${project.githubLink ? `<a href="${project.githubLink}" target="_blank"><i class="fab fa-github"></i> GitHub</a>` : ""}
          ${project.liveLink ? `<a href="${project.liveLink}" target="_blank"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ""}
        </div>
      </div>
    </div>
  `;
}

// Load projects when page is ready
document.addEventListener("DOMContentLoaded", loadProjects);