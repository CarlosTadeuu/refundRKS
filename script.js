// Selecionando documentos do formulário.
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");
const expensesQuantity = document.querySelector("aside header p span");
const expensesTotal = document.querySelector("aside header h2");

const expenseList = document.querySelector("ul");

// Adicionando um evento de input ao campo de valor para permitir apenas números.
amount.oninput = () => {
	let value = amount.value.replace(/\D/g, "");
	// Convertendo o valor para número e dividindo por 100 para considerar os centavos.
	value = Number(value) / 100;
	// Formatando o valor em moeda brasileira e atualizando o campo de valor.
	amount.value = formatCurrencyBRL(value);
};

// Função para formatar o valor em moeda brasileira.
function formatCurrencyBRL(value) {
	value = value.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL",
	});

	return value;
}

// Adicionando um evento de submit ao formulário.
form.onsubmit = (e) => {
	e.preventDefault();

	const newExpense = {
		id: new Date().getTime(),
		amount: amount.value,
		expense: expense.value,
		category_id: category.value,
		category_name: category.options[category.selectedIndex].text,
		created_at: new Date(),
	};
	expenseAdd(newExpense);
	form.reset();
	expense.focus();
};
function expenseAdd(newExpense) {
	try {
		const expenseItem = document.createElement("li");
		expenseItem.classList.add("expense");

		const expenseIcon = document.createElement("img");
		expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
		expenseIcon.setAttribute("alt", newExpense.category_name);

		const expenseInfo = document.createElement("div");
		expenseInfo.classList.add("expense-info");
		const expenseName = document.createElement("strong");
		expenseName.textContent = newExpense.expense;
		const expenseCategory = document.createElement("span");
		expenseCategory.textContent = newExpense.category_name;
		expenseInfo.append(expenseName, expenseCategory);

		const expenseAmount = document.createElement("span");
		expenseAmount.classList.add("expense-amount");
		expenseAmount.innerHTML = `<small>R$</small> ${newExpense.amount
			.toUpperCase()
			.replace("R$", "")}`;

		const removeIcon = document.createElement("img");
		removeIcon.classList.add("remove-icon");
		removeIcon.setAttribute("src", "img/remove.svg");
		removeIcon.setAttribute("alt", "Remover despesa");

		expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);
		expenseList.append(expenseItem);
		updateTotals();
	} catch (error) {
		alert("Não foi possível adicionar a despesa.");
		console.log(error);
	}
}
function updateTotals() {
	try {
		const items = expenseList.children;
		expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`;

		let total = 0;
		for (let item = 0; item < items.length; item++) {
			const itemAmount = items[item].querySelector(".expense-amount");
			let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".");
			if (isNaN(value)) {
				return alert(
					"Não foi possível calcular o total. O valor adicionado não parece ser um número",
				);
			}
			value = parseFloat(value);
			total += value;
		}

		const symbolBRL = document.createElement("small");
		symbolBRL.textContent = "R$";
		total = formatCurrencyBRL(total).toUpperCase().replace("R$", "");
		expensesTotal.innerHTML = "";
		expensesTotal.append(symbolBRL, total);
	} catch (error) {
		alert("Não foi possível atualizar os totais.");
		console.log(error);
	}
}

expenseList.addEventListener("click", (e) => {
	if (e.target.classList.contains("remove-icon")) {
		const item = e.target.closest(".expense");
		item.remove();
		updateTotals();
	}
});
