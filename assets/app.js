hambergur = document.getElementById("hambergur");
menu = document.getElementById("menu");



document.addEventListener

hambergur.addEventListener("click", ()=> {
    menu.classList.toggle("hidden")
    hambergur.classList.toggle("text-gray-100")
})




auto_type = document.getElementById("auto_type");
const my_jobs = ["Developer", "Instructor", "Designer", "IT Manager"];
let i = 0;
document.addEventListener("DOMContentLoaded", ()=> {
    setInterval(()=> {
        if (i == 4) {
            i = 0;
        }
        auto_type.innerHTML = my_jobs[i];
        auto_type.classList.toggle("text-indigo-900")
        i += 1;
    }, 2000)
})


document.getElementById("menu").addEventListener("click", (e)=> {
    if (e.target.tagName == "A") {
        menu.classList.add("hidden")
        hambergur.classList.remove("text-gray-100")
    }
})


const darkToggle = document.querySelector(".fa-moon");

darkToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
});