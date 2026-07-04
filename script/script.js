const inputEL = document.getElementById('input')
const btnConvertEl = document.getElementById('btn-convert')
const meterAndFeetEl = document.getElementById('meterAndFeet')
const litersAndGallonsEl = document.getElementById('litersAndGallons')
const kilogramsAndPoundsEl = document.getElementById('kilogramsAndPounds')
const oneMeterToFeet = 3.28084
const oneLiterToGallon = 0.264172
const oneKilogramToPound = 2.20462262


btnConvertEl.addEventListener("click", function () {
    let currentValue = inputEL.value
    meterAndFeetEl.textContent = `${currentValue} meters = ${(currentValue * oneMeterToFeet).toFixed(3)} feet | ${currentValue} feet = ${(currentValue / oneMeterToFeet).toFixed(3)} meters`
    litersAndGallonsEl.textContent = `${currentValue} Liters = ${(currentValue * oneLiterToGallon).toFixed(3)} Gallons | ${currentValue} Gallons = ${(currentValue / oneLiterToGallon).toFixed(3)} Liters`
    kilogramsAndPoundsEl.textContent = `${currentValue} Kilograms = ${(currentValue * oneKilogramToPound).toFixed(3)} Pounds | ${currentValue} Pounds = ${(currentValue / oneKilogramToPound).toFixed(3)} Kilograms`
})
