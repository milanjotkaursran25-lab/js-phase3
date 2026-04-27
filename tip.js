function calculate() {
  let billAmount = Number(bill.value);
  let tipPercent = Number(tip.value);
  let persons = Number(people.value);

  let total = billAmount + (billAmount * tipPercent / 100);
  let perPerson = total / persons;

  result.innerText = "Per Person: ₹" + perPerson.toFixed(2);
}
