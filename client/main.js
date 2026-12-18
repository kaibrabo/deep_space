const input = document.getElementById("file");
const label = document.getElementById("file-label");

input.addEventListener("change", () => {
	if (!input.files.length) return;

	let n = 0;
	const table = document.createElement("table");
	const tbody = document.createElement("tbody");
	label.replaceChildren();
	label.appendChild(table.appendChild(tbody));
	console.log(input.files);

	for (let file of input.files) {
		const tr = document.createElement("tr");
		const name = document.createElement("td")
		const size = document.createElement("td");
		const type = document.createElement("td");
		name.textContent = `name: ${file.name}`;
		size.textContent = `size: ${file.size}`;
		type.textContent = `type: ${file.type}`;
		tr.append(name, size, type);
		tbody.appendChild(tr);
	}
});
console.log("Script Loaded");