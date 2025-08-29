const desc = document.getElementById("desc");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const addBtn = document.getElementById("addBtn");
const resetBtn = document.getElementById("resetBtn");
const entryList = document.getElementById("entryList");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const netBalanceEl = document.getElementById("netBalance");

let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editId = null;

// Save to localStorage
function saveToLocalStorage() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

// Update summary totals
function updateSummary() {
  let income = 0, expense = 0;
  entries.forEach(item => {
    if (item.type === "income") income += item.amount;
    else expense += item.amount;
  });

  totalIncomeEl.textContent = income;
  totalExpenseEl.textContent = expense;
  netBalanceEl.textContent = income - expense;
}

// Render list dynamically
function renderEntries(filter = "all") {
  entryList.innerHTML = "";
  entries
    .filter(item => filter === "all" || item.type === filter)
    .forEach((item, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${item.desc} - ₹${item.amount} 
        <span class="${item.type}">(${item.type})</span>
        <div class="actions">
          <button onclick="editEntry(${index})">Edit</button>
          <button onclick="deleteEntry(${index})">Delete</button>
        </div>
      `;
      entryList.appendChild(li);
    });
  updateSummary();
}

// Add or Update Entry
function addEntry() {
  const descVal = desc.value.trim();
  const amountVal = parseFloat(amount.value);

  if (!descVal || isNaN(amountVal) || amountVal <= 0) {
    alert("Please enter valid details!");
    return;
  }

  if (editId !== null) {
    entries[editId] = { desc: descVal, amount: amountVal, type: type.value };
    editId = null;
  } else {
    entries.push({ desc: descVal, amount: amountVal, type: type.value });
  }

  saveToLocalStorage();
  renderEntries();
  resetForm();
}

// Edit Entry
function editEntry(index) {
  const item = entries[index];
  desc.value = item.desc;
  amount.value = item.amount;
  type.value = item.type;
  editId = index;
}

// Delete Entry
function deleteEntry(index) {
  if (confirm("Are you sure you want to delete this entry?")) {
    entries.splice(index, 1);
    saveToLocalStorage();
    renderEntries();
  }
}

// Reset Form Fields
function resetForm() {
  desc.value = "";
  amount.value = "";
  type.value = "income";
  editId = null;
}

// Event Listeners
addBtn.addEventListener("click", addEntry);
resetBtn.addEventListener("click", resetForm);

// Filter change
document.querySelectorAll('input[name="filter"]').forEach(radio => {
  radio.addEventListener("change", (e) => renderEntries(e.target.value));
});

// Initial render
renderEntries();
