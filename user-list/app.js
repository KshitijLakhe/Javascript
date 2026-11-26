let tableBody = document.getElementById('tableBody')
async function loadData() {
    let response = await fetch('https://jsonplaceholder.typicode.com/users')
    let data = await response.json()
    return data
}

async function renderData() {
    let userData = await loadData()

    userData.forEach((user, i) => {
        tableBody.innerHTML +=
            `<tr>
                <td>${i + 1}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.address.city}</td>
            </tr>`
    })
}

renderData()