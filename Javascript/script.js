const bioData = {
  abigail: {
    name: "Abigail Rachel",
    text: "Member Team Passion. Trainee JKT48. Hobi dancing & singing."
  },
  adeline: {
    name: "Adeline Wijaya",
    text: "Member Team Dream. Dikenal dengan visual dan vokal kuat."
  },
  afera: {
    name: "Afera Thalia",
    text: "Trainee JKT48. Member generasi baru."
  },
  alya: {
    name: "Alya Amanda",
    text: "Member Team Love. Ceria dan energik."
  },
  freya: {
    name: "Freya Jayawardana",
    text: "Kapten Team Dream JKT48. Sangat populer."
  }
};

function openBio(id) {
  const modal = document.getElementById("bioModal");

  document.getElementById("bioName").textContent =
    bioData[id].name;

  document.getElementById("bioText").textContent =
    bioData[id].text;

  modal.style.display = "flex";
}

function closeBio() {
  document.getElementById("bioModal").style.display = "none";
}