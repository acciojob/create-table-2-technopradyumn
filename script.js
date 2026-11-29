
function createTable() {
    const rn = prompt("Input number of rows");
    const cn = prompt("Input number of columns");

    if (rn === null || cn === null || rn.trim() === "" || cn.trim() === "") {
        return;
    }

    if (isNaN(rn) || isNaN(cn)) {
        return;
    }

    const rows = Number(rn);
    const columns = Number(cn);

    if (rows <= 0 || columns <= 0 || !Number.isInteger(rows) || !Number.isInteger(columns)) {
        alert("Please enter positive numbers");
        return;
    }

    const table = document.getElementById("myTable");

    table.innerHTML = "";

    for (let i = 0; i < rows; i++) {
        const newRow = table.insertRow();

        for (let j = 0; j < columns; j++) {
            const newCell = newRow.insertCell();
            newCell.textContent = "Row-" + i + " Column-" + j;
        }
    }
}
