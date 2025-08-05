const USD = 5.59
const EUR = 6.48
const GBP = 7.47


const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

amount.addEventListener("input", () => {
    const hasCaractersRegex = /\D+/g
    amount.value = amount.value.replace(hasCaractersRegex, "")
})

form.onsubmit = (event) => {
    event.preventDefault()

    switch (currency.value){
        case "USD":
            convertCurrency(amount.value, USD, "$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break
    }
}

function convertCurrency(amount, price, symbol){
    try {
        description.textContent = `${symbol}1 = ${formatCurrencyBRL(price)}`
        footer.classList.add("show-result")

        //calcula o total
        let total = amount * price

        //formata o valor total
        total = formatCurrencyBRL(total).replace("R$", "")

        result.textContent = `${total} Reais`

    } catch (error) {
        console.log(error)
        footer.classList.remove("show-result")
        alert("Erro ao converter a moeda")
    }
}

function formatCurrencyBRL(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}