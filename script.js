const inputbox = document.getElementById("input");
const listcontiner = document.getElementById("taskList");

function addTask() {
  if (inputbox.value === "") {
    alert("enter a task");
  } else {
    let list = document.createElement("li");
    list.innerHTML = inputbox.value;
    listcontiner.appendChild(list);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    list.appendChild(span);
  }
  inputbox.value = "";
  save();
}

listcontiner.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    save();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    save();
  }
}, false);

function save() {
  localStorage.setItem("data", listcontiner.innerHTML);
}
function showtask(){
  listcontiner.innerHTML = localStorage.getItem("data");

}
showtask();