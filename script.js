// CAPTURAR ELEMENTOS DO FORM
const inputAmount = document.getElementById('amount');
const inputExpense = document.getElementById('expense');
const category = document.getElementById('category');
const form = document.querySelector('form');
const expenseList = document.querySelector("ul")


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

// CRIAR FUNCAO PARA ADICIONAR A DESPESA NA TABELA

function addExpenseToTable(newExpense) {
  try {
    // CRIAR O ELEMENTO LI DA TABELA E ADICIONAR A CLASSE expense
    const expenseItem = document.createElement('li');
    expenseItem.classList.add('expense');


    // CRIAR O ICONE DA CATEGORIA
    const expenseIcon = document.querySelector("img")
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", expenseItem.category_name)

    // COLOCAR O ICONE NA LI
    expenseItem.append(expenseIcon)

    // ADICIONAR NA LISTA UL
    expenseList.append(expenseItem)
  } catch(e) {
    alert("Erro ao adicionar despesa na tabela",);
    console.log(e);
  }
}