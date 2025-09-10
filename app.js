// GitHub Finder App

const githubForm = document.getElementById("github-form");
const searchUser = document.getElementById("searchUser");
const profile = document.getElementById("profile");

// Fetch GitHub User (ES6 async/await)
const getUser = async (username) => {
  const response = await fetch(`https://api.github.com/users/${username}`);
  return response.json();
};

// Display profile
const showProfile = (user) => {
  if (user.message === "Not Found") {
    profile.innerHTML = `<div class="alert alert-danger">User not found!</div>`;
    return;
  }

  const { avatar_url, html_url, name, bio, public_repos, followers, following } = user;

  profile.innerHTML = `
    <div class="card shadow-sm p-3">
      <div class="row">
        <div class="col-md-4 text-center">
          <img src="${avatar_url}" alt="${name}" class="img-fluid mb-2">
          <a href="${html_url}" target="_blank" class="btn btn-dark btn-sm">View Profile</a>
        </div>
        <div class="col-md-8">
          <h3>${name ?? "No Name Provided"}</h3>
          <p>${bio ?? "No bio available"}</p>
          <span class="badge bg-primary">Repos: ${public_repos}</span>
          <span class="badge bg-success">Followers: ${followers}</span>
          <span class="badge bg-info">Following: ${following}</span>
        </div>
      </div>
    </div>
  `;
};

// Event listener
githubForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const userInput = searchUser.value.trim();
  if (userInput) {
    const userData = await getUser(userInput);
    showProfile(userData);
  }
});
