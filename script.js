const USD = 4.86
const EUR = 5.25
const GBP = 6.12

const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

amount.addEventListener("input", () => {
    const hasCharacterRegex = /\D/g
    amount.value = amount.value.replace(hasCharacterRegex, "")
})

form.onsubmit = (event) => {
    event.preventDefault()
    
    if (currency.value === "USD") {
        convertCurrency(amount.value, USD, "US$")
    } else if (currency.value === "EUR") {
        convertCurrency(amount.value, EUR, "€")
    } else if (currency.value === "GBP") {
        convertCurrency(amount.value, GBP, "£")
    }
}

function convertCurrency(amount, price, symbol) {
    try {
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
        let total = amount * price
        result.textContent = `${formatCurrencyBRL(total)} Reais`

        footer.classList.add("show-result")
    } catch (error) {
        footer.classList.remove("show-result")
        console.error(error)
    }
}

function formatCurrencyBRL(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}