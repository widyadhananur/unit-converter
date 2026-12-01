const numEl = document.getElementById("num-el");
const convertBtn = document.getElementById("convert-btn");
const lengthEl = document.getElementById("length-el");
const volumeEl = document.getElementById("volume-el");
const massEl = document.getElementById("mass-el");

//faktor konversi
const FEET_PER_METER = 3.281
const GALLON_PER_LITER = 0.264
const POUND_PER_KILO = 2.204

function format(value) {
    return value.toFixed(3);
}

function convert() {
    const n = Number(numEl.value);

    lengthEl.textContent = `${n} meters = ${format(n * FEET_PER_METER)} feet | ${n} feet = ${format(n / FEET_PER_METER)} meters`;
    volumeEl.textContent = `${n} liters = ${format(n * GALLON_PER_LITER)} gallons | ${n} gallons = ${format(n / GALLON_PER_LITER)} liters`;
    massEl.textContent = `${n} kilos = ${format(n * POUND_PER_KILO)} pounds | ${n} pounds = ${format(n / POUND_PER_KILO)} kilos`;
}

convertBtn.addEventListener("click", convert)