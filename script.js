// Definition of elements
let usernameInput = document.querySelector("#usernameInput"),
  searchButton = document.querySelector("#searchBtn"),
  resultContainer = document.querySelector("#result"),
  avatarImage = document.querySelector("#userAvatar"),
  nameElement = document.querySelector("#userName"),
  bioElement = document.querySelector("#userBio"),
  reposCount = document.querySelector("#reposCount"),
  followersCount = document.querySelector("#followersCount"),
  errormsg = document.querySelector("#error-msg"),
  reposList = document.querySelector("#repos-list");

async function getUserData() {
  try {
    let response = await fetch(
      `https://api.github.com/users/${usernameInput.value}`,
    );
    if (response.ok) {
      return await response.json();
    } else {
      errormsg.style.display = "block";
      resultContainer.style.display = "none";
      return null;
    }
  } catch (error) {
    return null;
  }
}
async function getRepos() {
  try {
    let response = await fetch(
      `https://api.github.com/users/${usernameInput.value}/repos?sort=created&per_page=5`,
    );
    let repoData = await response.json();
    reposList.innerHTML = "";
    repoData.forEach((repo) => {
      let repoLink = document.createElement(`a`);
      repoLink.textContent = repo.name;
      repoLink.href = repo.html_url;
      repoLink.target = "_blank";
      reposList.appendChild(repoLink);
    });
  } catch (error) {
    console.log("Error fetching repos:", error);
  }
}

searchButton.addEventListener("click", async () => {
  const data = await getUserData();
  if (data) {
    avatarImage.src = data.avatar_url;
    nameElement.textContent = data.name || "No name provided";
    bioElement.textContent = data.bio || "No bio provided";
    reposCount.textContent = `Public Repositories: ${data.public_repos}`;
    followersCount.textContent = `Followers: ${data.followers}`;
    resultContainer.style.display = "block";
    errormsg.style.display = "none";
    await getRepos(usernameInput.value);
    usernameInput.value = "";
  }
});

usernameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchButton.click();
  }
});
