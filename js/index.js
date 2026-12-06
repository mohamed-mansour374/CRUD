let title = document.getElementById("title");
let price = document.getElementById("price");
let taxis = document.getElementById("taxis");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let create = document.getElementById("create");
let search = document.getElementById("search");
let searchTitle = document.getElementById("searchTitle");
let searchCategory = document.getElementById("searchCategory");

let mood = "create";
let tmp;

function getTotal() {
  if (price.value != "") {
    let result = +price.value + +taxis.value + +ads.value - +discount.value;
    total.innerHTML = result;
  } else {
    total.innerHTML = "";
  }
}

let dataPro;
if (localStorage.product != null) {
  dataPro = JSON.parse(localStorage.product);
} else {
  dataPro = [];
}

create.addEventListener("click", function () {
  let newPro = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxis: taxis.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase(),
  };

  if (
    title.value != "" &&
    price.value != "" &&
    category.value != "" &&
    newPro.count < 100
  ) {
    if (mood === "create") {
      if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tmp] = newPro;
      mood = "create";
      count.style.display = "block";
      create.innerHTML = "create";
    }
    clearData();
  }

  localStorage.setItem("product", JSON.stringify(dataPro));
  showData();
});

function clearData() {
  title.value = "";
  price.value = "";
  taxis.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
  search.value = "";
}

function showData() {
  getTotal();

  let cartona = "";
  for (let i = 0; i < dataPro.length; i++) {
    cartona += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxis}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td><button onclick="updateData( ${i} )" id="update" class="btn btn-primary rounded-5">update</button></td>
                        <td><button onclick="deleteData( ${i} )" id="delete" class="btn btn-danger rounded-5">delete</button></td>
                    </tr>
    `;
  }
  document.getElementById("tbody").innerHTML = cartona;

  let deleteAll = document.getElementById("deleteAll");
  if (dataPro.length > 0) {
    deleteAll.innerHTML = `
     <button onclick="deleteAll()" class="btn btn-primary w-100 rounded-5"> delete All ( ${dataPro.length} ) </button>
    `;
  } else {
    deleteAll.innerHTML = "";
  }
}
showData();

function deleteData(i) {
  dataPro.splice(i, 1);
  localStorage.product = JSON.stringify(dataPro);
  showData();
}

function deleteAll() {
  localStorage.clear();
  dataPro.splice(0);
  showData();
}

function updateData(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxis.value = dataPro[i].taxis;
  ads.value = dataPro[i].ads;
  category.value = dataPro[i].category;
  discount.value = dataPro[i].discount;
  getTotal();
  count.style.display = "none";
  create.innerHTML = "update";
  mood = "update";
  tmp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}

let searchMood = "title";

function getSearchMood(id) {
  if (id == "searchTitle") {
    searchMood = "title";
  } else {
    searchMood = "category";
  }

  search.placeholder = `Search By ${searchMood}`;

  search.focus();
  search.value = "";
  showData();
}

function searhData(value) {
  let table = "";

  for (let i = 0; i < dataPro.length; i++) {
    if (searchMood == "title") {
      if (dataPro[i].title.includes(value.toLowerCase())) {
        table += `
                    <tr>
                        <td>${[i]}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxis}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td><button onclick="updateData( ${i} )" id="update" class="btn btn-primary rounded-5">update</button></td>
                        <td><button onclick="deleteData( ${i} )" id="delete" class="btn btn-danger rounded-5">delete</button></td>
                    </tr>
    `;
      }
    } else {
      if (dataPro[i].category.includes(value.toLowerCase())) {
        table += `
                    <tr>
                        <td>${[i]}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxis}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td><button onclick="updateData( ${i} )" id="update" class="btn btn-primary rounded-5">update</button></td>
                        <td><button onclick="deleteData( ${i} )" id="delete" class="btn btn-danger rounded-5">delete</button></td>
                    </tr>
    `;
      }
    }
  }

  document.getElementById("tbody").innerHTML = table;
}
