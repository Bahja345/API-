// synchronus 
const container = document.getElementById("container");


const fetchTodo = async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    const data = await res.json();
    console.log(data);
    data.map((item) => {
        const div = document.createElement('div');
        div.innerHTML = ` <div>
            <p>${item.id}</p>
            <p>${item.title}</p>
            <p>${item.completed}</p>
        </div>`;
       container.appendChild(div)
    })
}
fetchTodo()
//endpoint:

