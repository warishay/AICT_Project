// ============================================
// 1. Footer year
// ============================================
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


// ============================================
// 2. Search tools by name
// ============================================
function searchTools() {
  var search = document.getElementById("searchBox").value.toLowerCase();
  var cards = document.getElementsByClassName("tool-card");
  var found = 0;

  for (var i = 0; i < cards.length; i++) {
    var name = cards[i].getAttribute("data-name");

    if (name.indexOf(search) !== -1) {
      cards[i].style.display = "block";
      found++;
    } else {
      cards[i].style.display = "none";
    }
  }

  var noResult = document.getElementById("noResult");
  if (found === 0) {
    noResult.classList.remove("d-none");
  } else {
    noResult.classList.add("d-none");
  }
}


// ============================================
// 3. Filter tools by category
// ============================================
function filterCategory(category) {
  var cards = document.getElementsByClassName("tool-card");

  for (var i = 0; i < cards.length; i++) {
    var cat = cards[i].getAttribute("data-category");

    if (category === "all" || cat === category) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }

  document.getElementById("searchBox").value = "";
  document.getElementById("noResult").classList.add("d-none");
}


// ============================================
// 4. Open tool + save to Recently Used
// ============================================
function openTool(name, url) {
  var recent = JSON.parse(localStorage.getItem("recentTools")) || [];
  recent.unshift(name);

  if (recent.length > 3) {
    recent = recent.slice(0, 3);
  }

  localStorage.setItem("recentTools", JSON.stringify(recent));
  window.open(url, "_blank");
}


// ============================================
// 5. Show recently used
// ============================================
function showRecent() {
  var recentList = document.getElementById("recentList");
  if (!recentList) return;

  var recent = JSON.parse(localStorage.getItem("recentTools")) || [];

  if (recent.length === 0) {
    recentList.innerHTML = "<li>No tools used yet</li>";
    return;
  }

  recentList.innerHTML = "";
  for (var i = 0; i < recent.length; i++) {
    recentList.innerHTML += "<li>" + recent[i] + "</li>";
  }
}

showRecent();


// ============================================
// 6. Clear recently used tools
// ============================================
function clearRecent() {
  localStorage.removeItem("recentTools");
  showRecent();
}


// ============================================
// 7. Contact form validation
// ============================================
function checkForm(event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();
  var msg = document.getElementById("formMsg");

  if (name === "" || email === "" || message === "") {
    msg.textContent = "Please fill all fields!";
    msg.className = "text-center mt-3 mb-0 text-danger";
    return false;
  }

  if (email.indexOf("@") === -1) {
    msg.textContent = "Please enter a valid email!";
    msg.className = "text-center mt-3 mb-0 text-danger";
    return false;
  }

  if (message.length < 10) {
    msg.textContent = "Message must be at least 10 characters!";
    msg.className = "text-center mt-3 mb-0 text-danger";
    return false;
  }

  msg.textContent = "Message sent successfully!";
  msg.className = "text-center mt-3 mb-0 text-success";

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";

  return false;
}