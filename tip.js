function calculate() {
  let bill = Number(document.getElementById("bill").value);
  let tip = Number(document.getElementById("tip").value);
  let people = Number(document.getElementById("people").value);

  let total = bill * (1 + tip / 100);
  let perPerson = total / people;

  document.getElementById("total").innerText =
    "₹" + perPerson.toFixed(2);
}