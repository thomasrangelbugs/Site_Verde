(() => {
  const tableA = document.querySelector("#tblA tbody");
  const tableB = document.querySelector("#tblB tbody");
  if (!tableA || !tableB) return;

  const periodInputs = ["aP1", "aP2", "bP1", "bP2"];

  const rowTemplate = (team) => `
    <tr>
      <td><input type="number" min="0" placeholder="Nº" /></td>
      <td><input type="text" placeholder="Nome do atleta" /></td>
      <td><input type="number" min="0" value="0" class="gols gols${team}" /></td>
      <td><input type="text" placeholder="Advertências" /></td>
      <td><input type="text" placeholder="Expulsões" /></td>
      <td><input type="text" placeholder="Observações" /></td>
    </tr>
  `;

  const getById = (id) => document.getElementById(id);

  const addRow = (team) => {
    const tbody = team === "A" ? tableA : tableB;
    tbody.insertAdjacentHTML("beforeend", rowTemplate(team));
  };

  const removeRow = (team) => {
    const tbody = team === "A" ? tableA : tableB;
    if (tbody.lastElementChild) {
      tbody.removeChild(tbody.lastElementChild);
    }
    updateTotals(team);
  };

  const updateTotals = (team) => {
    const prefix = team.toLowerCase();
    const p1 = Number.parseInt(getById(`${prefix}P1`)?.value || "0", 10) || 0;
    const p2 = Number.parseInt(getById(`${prefix}P2`)?.value || "0", 10) || 0;
    const totalInput = getById(`${prefix}Total`);

    if (totalInput) {
      totalInput.value = String(p1 + p2);
    }
  };

  for (let i = 0; i < 10; i += 1) {
    addRow("A");
    addRow("B");
  }

  updateTotals("A");
  updateTotals("B");

  document.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-row-action]");
    if (!actionButton) return;

    const team = actionButton.getAttribute("data-team");
    const action = actionButton.getAttribute("data-row-action");
    if (!team || !action) return;

    if (action === "add") addRow(team);
    if (action === "remove") removeRow(team);
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;

    if (periodInputs.includes(target.id)) {
      const team = target.id.startsWith("a") ? "A" : "B";
      updateTotals(team);
    }
  });

  const printButton = document.getElementById("print-btn");
  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }
})();
