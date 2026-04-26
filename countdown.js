const endDate = "01 jun 2026 5:38:12 PM";

let input = document.querySelectorAll('input')
let p = document.querySelector(".endDate");
p.innerText = endDate;

const clock = () => {

        let end = new Date(endDate);
        let now = new Date();
        let curr = (end - now) /1000;

        if(curr < 0) return;

        input[0].value = Math.floor (curr / 3600 / 24);
        input[1].value = Math.floor ((curr / 3600) % 24);
        input[2].value = Math.floor ((curr / 60) % 60);
        input[3].value = Math.floor (curr % 60);
       
}
clock()

setInterval( function () {
    clock()
},1000)