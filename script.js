const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxl3FmNgqL5pyGTuaFFGM_hQEwPP1wY6ZtSiAMyXfQFiaioxAeWsysLqeQ97Vk-aqDn/exec";

document.getElementById("screeningForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const depression = document.getElementById("depression").value;
  const anxiety = document.getElementById("anxiety").value;

  const data = {
    stage: "level1",
    depression,
    anxiety
  };

  fetch(SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(response => response.json())
  .then(result => {
    document.getElementById("results").innerText = "Saved: " + result.status;
  })
  .catch(error => {
    document.getElementById("results").innerText = "Error: " + error;
  });
});
