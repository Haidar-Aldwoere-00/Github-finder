// Definition of elements
let usernameInput = document.querySelector("#usernameInput"),
  searchButton = document.querySelector("#searchBtn"),
  resultContainer = document.querySelector("#result"),
  avatarImage = document.querySelector("#userAvatar"),
  nameElement = document.querySelector("#userName"),
  bioElement = document.querySelector("#userBio"),
  reposCount = document.querySelector("#reposCount"),
  followersCount = document.querySelector("#followersCount"),
  errormsg = document.querySelector("#error-msg");

async function getUserData() {
  let response = await fetch(
    `https://api.github.com/users/${usernameInput.value}`,
  );
  if (response.ok === true) {
    let data = await response.json();
    return data;
  } else {
    errormsg.style.display = "block";
    resultContainer.style.display = "none";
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
  }
  usernameInput.value = "";
});

usernameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchButton.click();
  }
});
