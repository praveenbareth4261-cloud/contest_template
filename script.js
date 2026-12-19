/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];


function PrintDeveloperbyMap() {
   arr.map((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
    }
   });
}

function PrintDeveloperbyForEach() {
  arr.forEach((employee) => {
        if (employee.profession === "developer") {
      console.log(employee);
  }
});
}

function addData() {
  const newEmployee = {id: 4, name: "susan", age: "20", profession: "intern"};
   arr.push(newEmployee);
   console.log(arr);
}

function removeAdmin() {
  arr = arr.filter((employee) => employee.profession !== "admin");
  console.log(arr);
}

function concatenateArray() {
  const newArr = [
    {id: 5, name: "rahul", age: "25", profession: "manager"},
    { id: 6, name: "amit", age: "24", profession: "designer" },
    { id: 7, name: "priya", age: "22", profession: "tester" },
  ];

  const combinedArr = arr.concat(newArr);
  console.log(combinedArr);
}
