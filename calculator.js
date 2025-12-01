function calculateTotal() {
    let bill = +document.getElementById("bill-amount").value;
    let tipPercent = +document.getElementById("tip-percentage").value;

    let tip = bill / 100 * tipPercent;

    let total = bill + tip;

    document.getElementById("total").innerHTML = total;
}