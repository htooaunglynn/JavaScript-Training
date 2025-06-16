// Namespace setup
var NX = typeof NX == "undefined" ? {} : NX;
NX.log = function (data1, data2) {
  if (data1 != undefined) console.log(data1);
  if (data2 != undefined) console.log(data2);
};
NX.uniqueID = function () {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c == "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// Sub-namespace for user lookup
NXUSER = typeof NXUSER == "undefined" ? {} : NXUSER;
NXUSER.DATA = {};
NXUSER.DOM = {};
NXUSER.AJAX = {};

// Fetch user from GitHub API
NXUSER.AJAX.getUser = function (username) {
  const url = `https://api.github.com/users/${username}`;
  fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error("User not found");
      return res.json();
    })
    .then((data) => {
      NX.log("GitHub API response:", data);
      NXUSER.DATA.profile = data;
      NXUSER.DOM.renderProfile();
    })
    .catch((err) => {
      NXUSER.DATA.profile = null;
      NXUSER.DOM.renderError(err.message);
      NX.log("Fetch error:", err.message);
    });
};

// Render profile
NXUSER.DOM.renderProfile = function () {
  const profile = NXUSER.DATA.profile;
  const container = document.getElementById("profile");

  container.innerHTML = `
                <h3>${profile.name || profile.login}</h3>
                <img src="${profile.avatar_url}" alt="Avatar" />
                <p>${profile.bio || "No bio available."}</p>
                <small>GitHub ID: ${profile.id}</small>
                <br>
                <small>Search ID: ${NX.uniqueID()}</small>
            `;
};

// Render error
NXUSER.DOM.renderError = function (message) {
  document.getElementById(
    "profile"
  ).innerHTML = `<p style="color: red;">${message}</p>`;
};

// Trigger search
NXUSER.DOM.fetchUser = function () {
  const username = document.getElementById("usernameInput").value.trim();
  if (username) {
    NXUSER.AJAX.getUser(username);
  } else {
    NXUSER.DOM.renderError("Please enter a username.");
  }
};
