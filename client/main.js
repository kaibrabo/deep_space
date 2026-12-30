const input = document.getElementById("file");
const label = document.getElementById("file-label");
const upload = document.getElementById("upload");
let files = null;

upload.style.display = "hidden";
upload.addEventListener("click", async () => {
	if (!files || !files.length) {
		alert("No files");
		return;
	}

	const formData = new FormData();
	for (let f of files) {
		formData.append("files", f, f.name);
	}
	
	const request = await fetch("/upload", {
		method: "POST",
		body: formData	
	});
	console.log("REQ:", request);
});

input.addEventListener("change", () => {
	if (!input.files.length) return;
	files = input.files;

	let n = 0;
	const table = document.createElement("table");
	const tbody = document.createElement("tbody");
	label.replaceChildren();
	label.appendChild(table.appendChild(tbody));

	for (let file of files) {		
		const tr = document.createElement("tr");
		const name = document.createElement("td")
		const size = document.createElement("td");
		const type = document.createElement("td");
		name.textContent = `name: ${file.name}`;
		size.textContent = `size: ${file.size}`;
		type.textContent = `type: ${file.type ? file.type : file.name.split(".").at(-1)}`;
		tr.append(name, size, type);
		tbody.appendChild(tr);
	}
});

console.log("Script Loaded");