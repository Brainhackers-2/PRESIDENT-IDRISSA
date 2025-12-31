// Countdown Timer for Elections

document.addEventListener('DOMContentLoaded', function() {
    
    // Set election date (example: June 15, 2024)
    const electionDate = new Date('June 15, 2024 23:59:59').getTime();
    
    // Update countdown every second
    const countdownTimer = setInterval(function() {
        const now = new Date().getTime();
        const distance = electionDate - now;
        
        // Calculate days, hours, minutes
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        
        // Display results
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        
        if (daysElement) daysElement.textContent = days.toString().padStart(2, '0');
        if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
        if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
        
        // If countdown is over
        if (distance < 0) {
            clearInterval(countdownTimer);
            if (daysElement) daysElement.textContent = '00';
            if (hoursElement) hoursElement.textContent = '00';
            if (minutesElement) minutesElement.textContent = '00';
            
            // Show election day message
            const countdownContainer = document.querySelector('.hero-countdown');
            if (countdownContainer) {
                countdownContainer.innerHTML = `
                    <h3><i class="fas fa-vote-yea"></i> C'est le jour des élections !</h3>
                    <p>N'oubliez pas d'aller voter pour Idrissa !</p>
                `;
            }
        }
    }, 1000);
});