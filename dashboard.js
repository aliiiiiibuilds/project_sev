const storedUser = localStorage.getItem("rme_user");

if (!storedUser) {
  window.location.href = "index.html";
} else {
  const user = JSON.parse(storedUser);

  const dashboardUser = document.getElementById("dashboardUser");
  const dashboardStatus = document.getElementById("dashboardStatus");
  const logoutBtn = document.getElementById("logoutBtn");

  dashboardUser.textContent = `User: ${user.username}`;
  dashboardStatus.textContent = `Status: ${user.locked ? "Locked" : "Open"}`;

  if (!user.locked) {
    dashboardStatus.classList.remove("locked");
  }

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("rme_user");
    window.location.href = "index.html";
  });
}
const user = JSON.parse(localStorage.getItem("rme_user"));

if (!user) {
  console.log("No user, using test mode");

  localStorage.setItem("rme_user", JSON.stringify({
    username: "DevUser",
    status: "Open"
  }));
}