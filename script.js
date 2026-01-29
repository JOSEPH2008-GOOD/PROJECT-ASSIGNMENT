const userList = document.getElementById("userList");
const shuffleBtn = document.getElementById("shuffleBtn");

let users = [];


fetch("https://www.randomuser.me/api/?results=10")
  .then(res => res.json())
  .then(data => {
    users = data.results;
    renderList();
  });


function renderList() {
  userList.innerHTML = "";
  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = `${user.name.first} ${user.name.last}`;
    userList.appendChild(li);
  });
}


shuffleBtn.addEventListener("click", () => {
  users.sort(() => Math.random() - 0.5);
  renderList();
});
