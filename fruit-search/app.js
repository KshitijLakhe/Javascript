
//Render List
let fruits = ['Apple', 'Banana', 'Grapes', 'Mango', 'Pineapple', 'Watermelon', 'Muskmelon', 'Strawberry', 'Papaya']
let fruitList = document.getElementById('fruitList')

function renderlist(list) {
    fruitList.innerHTML = '';

    if (list.length === 0) {
        let li = document.createElement('li');
        li.textContent = 'No fruit is available!';
        fruitList.append(li);
        return
    }

    list.forEach((fruit) => {
        let li = document.createElement('li')
        li.textContent = fruit
        fruitList.appendChild(li)
    })
}
renderlist(fruits)

//Search Functionality
let searchInput = document.getElementById('searchInp')

function handleInput(event) {
    let userInput = event.target.value.toLowerCase().trim()

    let filteredList = fruits.filter((fruit) =>
        fruit.toLowerCase().includes(userInput)
    )
    renderlist(filteredList)
}

searchInput.addEventListener('input', handleInput)


