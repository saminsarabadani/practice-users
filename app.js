const loadBtn = document.querySelector("#load-btn");
const statusEl = document.querySelector("#status");
const summaryEl = document.querySelector("#summary");
const usersEl = document.querySelector("#users");
const filterAll = document.querySelector("#filter-all");
const filterFemale = document.querySelector("#filter-female");
const filterMale = document.querySelector("#filter-male");
const API_URL = "https://randomuser.me/api/?results=8";
let allUsers = [];
function toUser(raw) {
  return {
    name: raw.name.first + " " + raw.name.last,
    country: raw.location.country,
    age: raw.dob.age,
    email: raw.email,
    photo: raw.picture.large,
    gender: raw.gender,
  };
}
function renderUser(user) {
  const card = document.createElement("article");
  card.className = "user-card";

  const img = document.createElement("img");
  img.src = user.photo;
  img.alt = user.name;
  card.appendChild(img);
  const name = document.createElement("h2");
  name.textContent = user.name;
  card.appendChild(name);
  const country = document.createElement("p");
  country.className = "country";
  country.textContent = user.country;
  card.appendChild(country);
  const age = document.createElement("p");
  age.className = "age";
  age.textContent = user.age + " ساله";
  card.appendChild(age);

  const email = document.createElement("p");
  email.className = "email";
  email.textContent = user.email;
  card.appendChild(email);
  return card;
}
function setActiveFilter(button) {
  filterAll.classList.remove("active");
  filterFemale.classList.remove("active");
  filterMale.classList.remove("active");

  button.classList.add("active");
}
function showUsers(list) {
  usersEl.innerHTML = "";
  summaryEl.textContent = list.length + " کاربر نمایش داده شده";
  if (list.length === 0) {
    usersEl.textContent = "کاربری یافت نشد.";
    return;
  }
  for (const user of list) {
    const card = renderUser(user);
    usersEl.appendChild(card);
  }
}
async function loadUsers() {
  statusEl.textContent = "در حال بارگذاری...";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    statusEl.textContent = "";
    allUsers = [];

    for (const raw of data.results) {
      allUsers.push(toUser(raw));
    }

    showUsers(allUsers);
    setActiveFilter(filterAll);
  } catch (error) {
    statusEl.textContent = "خطا در دریافت اطلاعات";
  }
}
loadBtn.addEventListener("click", loadUsers);
filterAll.addEventListener("click", function () {
  setActiveFilter(filterAll);
  showUsers(allUsers);
});
filterFemale.addEventListener("click", function () {
  setActiveFilter(filterFemale);

  const females = allUsers.filter(function (user) {
    return user.gender === "female";
  });

  showUsers(females);
});
filterMale.addEventListener("click", function () {
  setActiveFilter(filterMale);

  const males = allUsers.filter(function (user) {
    return user.gender === "male";
  });

  showUsers(males);
});
