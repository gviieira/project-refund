// CAPTURAR ELEMENTOS DO FORM
const inputAmount = document.getElementById('amount');
const inputExpense = document.getElementById('expense');
const category = document.getElementById('category');
const form = document.querySelector('form');

const expenseList = document.querySelector("ul")
const expenseTotals = document.querySelector("aside header h2")
const expenseQuantity = document.querySelector("aside header p span")


inputAmount.oninput = function() { // OUVIR O EVENTO DE INPUT
  // USAR UMA REGEX PARA ACEITAR SOMENTE NUMEROS
  let value = inputAmount.value.replace(/\D+/g, "")

  value = Number(value) / 100 // DIVIDIR POR 100 PARA COLOCAR AS CASAS DECIMAIS

  inputAmount.value = formatToBRL(value) // ATUALIZAR O VALOR FILTRADO AO INPUT
}

// FORMATAR PARA BRL
function formatToBRL(value) {
  value = value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

  // RETORNAR O VALOR FORMATADO
  return value
}

form.onsubmit = (event) => {
  event.preventDefault(); // PREVENIR O ENVIO DO FORMULÁRIO

  // CRIA UM OBJETO COM OS DADOS DA DESPESA
  const newExpense = {
    id: new Date().getTime(), // GERAR UM ID ÚNICO
    expense: inputExpense.value,
    amount: inputAmount.value,
    category_id:  category.value,
    category_name: category.options[category.selectedIndex].text,
    create_at: new Date(),
  }


  addExpenseToTable(newExpense); // CHAMAR A FUNÇÃO PARA ADICIONAR A DESPESA NA TABELA
}

// CRIAR E ADICIONAR UM NOVO ITEM NA LISTA
function addExpenseToTable(newExpense) {
  try {
    // CRIAR O ELEMENTO LI DA TABELA E ADICIONAR A CLASSE expense
    const expenseItem = document.createElement('li');
    expenseItem.classList.add('expense');

    // CRIAR O ICONE DA CATEGORIA
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)

    // CRIANDO A DIV DA DESPESA
    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")

    // CRIANDO A STRONG QUE FICA DENTRO DA DESPESA
    const expenseStrong = document.createElement("strong")
    expenseStrong.textContent = newExpense.expense

    // CRIANDO A SPAN QUE FICA DENTRO DA DESPESA
    const expenseSpan = document.createElement("span")
    expenseSpan.textContent = newExpense.category_name
    
    // COLOCANDO A STRONG E O SPAN DENTRO DA DIV
    expenseInfo.append(expenseStrong, expenseSpan)

    // CRIANDO A SPAN DO VALOR DA DESPESA
    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

    // CRIANDO ICONE DE REMOVER
    const removeIcon = document.createElement("img")
    removeIcon.classList.add("remove-icon")
    removeIcon.setAttribute("src", "img/remove.svg")
    removeIcon.setAttribute("alt", "Remover despesa")

    // COLOCAR ITENS NA LI
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

    // ADICIONAR NA LISTA UL
    expenseList.append(expenseItem)

    // FUNCAO PARA ATUALIZAR TOTAIS
    updateTotals()

    clearInputs()
  } catch(e) {
    alert("Erro ao adicionar despesa na tabela",);
    console.log(e);
  }
}

// ATUALIZAR OS TOTAIS
function updateTotals (){
  try {
    // VERIFICANDO QUANTOS FILHOS TEM A UL
    const itens = expenseList.children

    expenseQuantity.textContent = `${itens.length} ${itens.length > 1 ? "despesas" : "despesa"}`

    // Variavel para incrementar o valor total
    let total = 0

    // PERCORRER OS ITENS DA LISTA
    for (let i = 0; i < itens.length; i++) {
      const itemAmount = itens[i].querySelector(".expense-amount")

      let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".")

      value = parseFloat(value)

      if (isNaN(value)) {
        console.log("Nao foi possivel calcular o total")
      }

      total += Number(value)
    }

    const symbolBRL = document.createElement("small")
    symbolBRL.textContent = "R$"

    total = formatToBRL(total).toUpperCase().replace("R$", "")

    expenseTotals.innerHTML = ""

    expenseTotals.append(symbolBRL, total)

  } catch (e) {
    console.log(e)
    alert("Nao foi possivel atualizar os totais")
  }
}

// Evento que captura o clique nos itens da lista
expenseList.addEventListener("click", function (e) {
  if(e.target.classList.contains("remove-icon")){
    const item = e.target.closest(".expense")
    item.remove()
  }

  updateTotals()
})

function clearInputs(){
  expense.value.textContent = ""
  category.value.textContent = ""
  amount.value.textContent = ""

  expense.focus()
}