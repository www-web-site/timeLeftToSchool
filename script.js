'use strick';
document.addEventListener('DOMContentLoaded', () =>{

    const deadline = new Date('2025-09-04');
    
    function timer(deadline) {
        const result = deadline - new Date;
    
        const days = Math.floor(result / (1000 * 60 * 60 * 24));
        const hours = Math.floor((result / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((result / 1000 / 60) % 60);
        const seconds = Math.floor((result / 1000) % 60);
        
        return{
            day: days,
            hour: hours,
            minute: minutes,
            second : seconds
        }
    }
    
    function clock () {
        const days = document.getElementById('days');
        const hours = document.getElementById('hours');
        const minutes = document.getElementById('minutes');
        const seconds = document.getElementById('seconds');
        
        const result = timer(deadline);
        days.textContent = result.day;
        hours.textContent = result.hour;
        minutes.textContent = result.minute;
        seconds.textContent = result.second;
    }

    const interval = setInterval(clock, 1000);

    const mainpart = document.querySelector('.main');
    const text = document.querySelector('.text')

    function ending() {
        if(result <= 0) {
            mainpart.style.display = 'none';
            text.style.display = 'flex'
        }
    }
})
