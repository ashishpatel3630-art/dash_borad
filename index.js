document.getElementById("themeToggle").onclick = function(){
    document.body.classList.toggle("light");
};

async function loadUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  document.getElementById("users").innerText = data.length;
}
loadUsers();


const lineCtx = document.getElementById("lineChart");
const barCtx = document.getElementById("barChart");

new Chart(lineCtx,{
    type:"line",
    data:{
        labels:["January","February","March","April","May","June"],
        datasets:[{
            label:"Sales",
            data:[12,19,3,5,2,3],
            borderColor:"rgba(75, 192, 192, 1)",
            fill:false
        }]
    }
})

new Chart(barCtx,{
    type:"bar",
    data:{
        labels:["Product A","Product B","Product C"],
        datasets:[{
            label:"Revenue",
            data:[5000,3000,4000],
            backgroundColor:[
                "rgba(255, 99, 132, 0.2)",
                "rgba(54, 162, 235, 0.2)",
                "rgba(255, 206, 86, 0.2)"
            ],
            borderColor:[
                "rgba(255, 99, 132, 1)",
                "rgba(54, 162, 235, 1)",
                "rgba(255, 206, 86, 1)"
            ],
            borderWidth:1
        }]
    }
})