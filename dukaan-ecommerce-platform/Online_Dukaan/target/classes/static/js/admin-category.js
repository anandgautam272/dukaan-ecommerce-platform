document.addEventListener("DOMContentLoaded", () => {

    console.log("✅ category.js loaded");

    loadCategories();

    const form = document.getElementById("categoryForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const formData = new FormData(this);

            fetch('/admin/saveCategory', {
                method: 'POST',
                body: formData
            })
            .then(() => {
                this.reset();
                loadCategories();

                bootstrap.Modal.getInstance(
                    document.getElementById("categoryModal")
                )?.hide();
            })
            .catch(err => console.error(err));
        });
    }

    const modal = document.getElementById('categoryModal');
    if (modal) {
        modal.addEventListener('hidden.bs.modal', () => {
            form.reset();
            document.getElementById("categoryId").value = "";

            const btn = document.querySelector("#categoryForm button[type='submit']");
            btn.innerHTML = `<i class="fa-solid fa-plus-circle"></i> Add Category`;
        });
    }
});


function loadCategories() {
    fetch('/admin/categories')
        .then(res => res.json())
        .then(data => {

            const tbody = document.getElementById("categoryTableBody");
            if (!tbody) return;

            tbody.innerHTML = "";

            data.forEach((cat, index) => {
                tbody.innerHTML += `
                    <tr class="text-center align-middle">
                        <td>${index + 1}</td>
                        <td><img src="/img/category/${cat.image}" height="50"></td>
                        <td>${cat.name}</td>
                        <td>
                            <span class="badge ${cat.status ? 'bg-success' : 'bg-danger'}">
                                ${cat.status ? 'Active' : 'Inactive'}
                            </span>
                        </td>
                        <td>
                            <button class="btn btn-sm btn-primary me-1"
                                onclick="editCategory(${cat.id})">
                                <i class="fa-solid fa-pen"></i>
                            </button>
                            <button class="btn btn-sm btn-danger"
                                onclick="deleteCategory(${cat.id})">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </td>
                    </tr>`;
            });
        });
}


function editCategory(id) {
    fetch(`/admin/category/${id}`)
        .then(res => res.json())
        .then(cat => {

            document.getElementById("categoryId").value = cat.id;
            document.getElementById("categoryName").value = cat.name;

            if (cat.status) {
                document.getElementById("statusActive").checked = true;
            } else {
                document.getElementById("statusInactive").checked = true;
            }

            const btn = document.querySelector("#categoryForm button[type='submit']");
            btn.innerHTML = `<i class="fa-solid fa-pen"></i> Update Category`;

            new bootstrap.Modal(
                document.getElementById("categoryModal")
            ).show();
        });
}


function deleteCategory(id) {
    if (!confirm("Are you sure?")) return;

    fetch(`/admin/category/${id}`, { method: 'DELETE' })
        .then(res => res.text())
        .then(msg => {
            alert(msg === "success" ? "Deleted" : "Failed");
            loadCategories();
        });
}
