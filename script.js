// Midpoint Calculator JavaScript

function calculateMidpoint() {

  let x1 = Number(document.getElementById("x1").value);
  let y1 = Number(document.getElementById("y1").value);

  let x2 = Number(document.getElementById("x2").value);
  let y2 = Number(document.getElementById("y2").value);


  let midpointX = (x1 + x2) / 2;
  let midpointY = (y1 + y2) / 2;


  document.getElementById("result").innerHTML =
  "The midpoint is M(" + midpointX + ", " + midpointY + ")";
}