const carsForm = document.getElementById("CarsForm");
const companyName = document.getElementById("CompanyName");
const carName = document.getElementById("CarName");
const CarImg = document.getElementById("CarImg");
const modelYear = document.getElementById("modelYear");
const carlocation = document.getElementById("carlocation");
const carstatus = document.getElementById("carstatus");
const Addbtn = document.getElementById("Addbtn");
const Updatebtn = document.getElementById("Updatebtn");
const carsContainer = document.getElementById("carsContainer");

let carsArr = []; // in memory DB

if(localStorage.getItem('carsArr')) {
    carsArr = JSON.parse(localStorage.getItem('carsArr'))
}


// ======================================= DELETE ============================================//

function Deletecar(ele) {
  let Delete_ID = ele.closest("tr").id;
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      let Delete_index = carsArr.findIndex((f) => f.carID === Delete_ID);
      carsArr.splice(Delete_index, 1);
      let tr = document.getElementById(Delete_ID);
      tr.remove();
      if (localStorage.getItem("edit-id") === Delete_ID) {
        carsForm.reset();
        Addbtn.classList.remove("d-none");
        Updatebtn.classList.add("d-none");
      }
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}

// ========================================= UPDATE ============================================//

function updateCars() {
  let Update_ID = localStorage.getItem("edit-id");
  let Updated_OBJ = {
    companyName: companyName.value,
    carName: carName.value,
    carImg: CarImg.value,
    modelYear: modelYear.value,
    carlocation: carlocation.value,
    carstatus: carstatus.value,
    carID: Update_ID,
  };

  let indexno = carsArr.findIndex((f) => f.carID === Update_ID);

  carsArr[indexno] = Updated_OBJ;

  localStorage.setItem("carsArr", JSON.stringify(carsArr));

  createTable(carsArr);
  Updatebtn.classList.add("d-none");
  Addbtn.classList.remove("d-none");
  carsForm.reset();
}

// ========================================= EDIT =================================================//

function Editcar(btn) {
  let Edit_ID = btn.closest("tr").id;
  localStorage.setItem("edit-id", Edit_ID);
  let Edit_OBJ = carsArr.find((f) => f.carID === Edit_ID);
  companyName.value = Edit_OBJ.companyName;
  carName.value = Edit_OBJ.carName;
  CarImg.value = Edit_OBJ.carImg;
  modelYear.value = Edit_OBJ.modelYear;
  carlocation.value = Edit_OBJ.carlocation;
  carstatus.value = Edit_OBJ.carstatus;

  Addbtn.classList.add("d-none");
  Updatebtn.classList.remove("d-none");
}

// ========================================== READ =================================================//

function createTable(arr) {
  let result = ``;
  arr.forEach((element, index) => {
    result += `<tr id="${element.carID}">
                  <td>${index + 1}</td>
                  <td>${element.companyName}</td>
                  <td>${element.carName}</td>
                  <td>
                      <img src="${element.carImg}" alt="${element.carName}" title="${element.carName}">
                  </td>
                  <td>${element.modelYear}</td>
                  <td>${element.carlocation}</td>
                  <td>${element.carstatus}</td>
                  <td>
                      <button class="btn btn-outline-info" onclick="Editcar(this)">
                          <i class="fa-regular fa-1x fa-pen-to-square"></i>
                      </button>
                  </td>
                  <td>
                          <button class="btn btn-outline-danger" onclick="Deletecar(this)">
                          <i class="fa-solid fa-1x fa-trash-can"></i>
                      </button> 
                  </td>
              </tr>`;
  });

  carsContainer.innerHTML = result;
}

createTable(carsArr)

// ========================================= CREATE ================================================//

function submitCar(event) {
  event.preventDefault();
  let carObj = {
    companyName: companyName.value,
    carName: carName.value,
    carImg: CarImg.value,
    modelYear: modelYear.value,
    carlocation: carlocation.value,
    carstatus: carstatus.value,
    carID: crypto.randomUUID(),
  };
  carsArr.push(carObj);
  localStorage.setItem("carsArr", JSON.stringify(carsArr));
  let tr = document.createElement("tr");
  tr.id = carObj.carID;
  tr.innerHTML = `<td>${carsArr.length}</td>
                  <td>${carObj.companyName}</td>
                  <td>${carObj.carName}</td>
                  <td>
                      <img src="${carObj.carImg}" alt="${carObj.carName}" title="${carObj.carName}">
                  </td>
                  <td>${carObj.modelYear}</td>
                  <td>${carObj.carlocation}</td>
                  <td>${carObj.carstatus}</td>
                  <td>
                      <button class="btn btn-outline-info" onclick="Editcar(this)">
                          <i class="fa-regular fa-1x fa-pen-to-square"></i>
                      </button>
                  </td>
                  <td>
                      <button class="btn btn-outline-danger" onclick="Deletecar(this)">
                          <i class="fa-solid fa-1x fa-trash-can"></i>
                      </button> 
                  </td>`;
  carsContainer.append(tr);
  carsForm.reset();
}

carsForm.addEventListener("submit", submitCar);
Updatebtn.addEventListener("click", updateCars);
