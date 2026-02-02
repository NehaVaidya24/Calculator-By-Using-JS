//Calculator
//1 : Define elements
let matrix = [
  [7, 8, 9, "/"],
  [4, 5, 6, "*"],
  [1, 2, 3, "-"],
  [0, ".", "=", "+"],
];

//Initialize first and second value and choice
let firstValue, secondValue;
let choice;

//Write function
function Calculator() {
  let takeTable = document.getElementById("table");

  for (let i = 0; i < matrix.length; i++) {
    //create row
    let createRow = document.createElement("tr");

    for (let j = 0; j < matrix[i].length; j++) {
      //create columns
      let createCol = document.createElement("td");

      let clickButton = document.createElement("input");
      clickButton.setAttribute("type", "button");
      clickButton.setAttribute("value", matrix[i][j]);

      let operators = ["+", "-", "*", "/", ".", "="];
      if (operators.includes(matrix[i][j])) {
        clickButton.style.backgroundColor = "#455A6D";
        clickButton.style.color = "white";
      } else {
        clickButton.style.backgroundColor = "#2e2e2e";
        clickButton.style.color = "white";
      }

      //Perform AddEvenListern Operation
      clickButton.addEventListener("click", function () {
        let accessInput = document.getElementById("text");

        let prevValue = accessInput.value;

        if (this.value === "+") {
          firstValue = prevValue;
          accessInput.value = "";
          prevValue.value = "";
          choice = 1;
        } else if (this.value === "-") {
          firstValue = prevValue;
          accessInput.value = "";
          prevValue.value = "";
          choice = 2;
        } else if (this.value === "*") {
          firstValue = prevValue;
          accessInput.value = "";
          prevValue.value = "";
          choice = 3;
        } else if (this.value === "/") {
          firstValue = prevValue;
          accessInput.value = "";
          prevValue.value = "";
          choice = 4;
        } else if (this.value === "=") {
          secondValue = accessInput.value;
          accessInput.value = "";

          switch (choice) {
            case 1:
              var result = parseInt(firstValue) + parseInt(secondValue);
              accessInput.value = "" + result;
              secondValue = "";
              break;

            case 2:
              var result = parseInt(firstValue) - parseInt(secondValue);
              accessInput.value = "" + result;
              secondValue = "";
              break;

            case 3:
              var result = parseInt(firstValue) * parseInt(secondValue);
              accessInput.value = "" + result;
              secondValue = "";
              break;

            case 4:
              var result = parseInt(firstValue) / parseInt(secondValue);
              accessInput.value = "" + result;
              secondValue = "";
              break;
          }
        } else {
          prevValue = prevValue + "" + this.value;
          accessInput.value = prevValue;
        }
      });
      createCol.appendChild(clickButton);
      createRow.appendChild(createCol);
    }
    takeTable.appendChild(createRow);
  }
  document.getElementById("calculator-container").appendChild(takeTable);
}
