// Mobile Navigation
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.classList.add('active');
        });
    });
    
    // Action buttons functionality
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.querySelector('span').textContent;
            alert(`Opening ${action} feature...`);
        });
    });
    
    // Add meal button functionality
    const addMealButton = document.querySelector('.add-meal .btn-primary');
    if (addMealButton) {
        addMealButton.addEventListener('click', function() {
            alert('Opening food logging interface...\n\nThis would integrate with:\n- Restaurant partners\n- AI photo analysis\n- Industry average data');
        });
    }
    
    // Workout start buttons
    const workoutButtons = document.querySelectorAll('.exercise-action .btn-small');
    workoutButtons.forEach(button => {
        button.addEventListener('click', function() {
            const exercise = this.closest('.exercise').querySelector('h4').textContent;
            alert(`Starting ${exercise} workout...\n\nTracking your form and progress with AI assistance.`);
        });
    });
    
    // Log meal buttons
    const logMealButtons = document.querySelectorAll('.meal-action .btn-small');
    logMealButtons.forEach(button => {
        button.addEventListener('click', function() {
            const meal = this.closest('.meal-card, .meal-recommendation').querySelector('h4').textContent;
            alert(`Logging ${meal} to your daily intake...\n\nCalculating nutritional values and adjusting your goals.`);
        });
    });
    
    // Redeem coupon buttons
    const couponButtons = document.querySelectorAll('.coupon-action .btn-small');
    couponButtons.forEach(button => {
        button.addEventListener('click', function() {
            const coupon = this.closest('.coupon-card').querySelector('h4').textContent;
            const restaurant = this.closest('.coupon-card').querySelector('p').textContent;
            alert(`Redeeming ${coupon} at ${restaurant}...\n\nThis coupon will be available in your digital wallet.`);
        });
    });
    
    // View menu buttons
    const menuButtons = document.querySelectorAll('button span');
    menuButtons.forEach(button => {
        if (button.textContent.includes('View Menu') || button.textContent.includes('Menu')) {
            button.parentElement.addEventListener('click', function() {
                alert('Loading exclusive menu from restaurant partner...\n\nThis menu is personalized based on your fitness goals.');
            });
        }
    });
    
    // Change goal button
    const changeGoalButton = document.querySelector('button span');
    if (changeGoalButton && changeGoalButton.textContent.includes('Change Goal')) {
        changeGoalButton.parentElement.addEventListener('click', function() {
            alert('Opening goal selection interface...\n\nChoose from:\n- Weight Loss\n- Muscle Building\n- Endurance\n- General Fitness');
        });
    }
    
    // AI Analysis button
    const aiAnalysisButton = document.querySelector('button span');
    if (aiAnalysisButton && aiAnalysisButton.textContent.includes('AI Analysis')) {
        aiAnalysisButton.parentElement.addEventListener('click', function() {
            alert('Activating AI photo analysis...\n\nPlease upload a photo of your meal for nutritional analysis.');
        });
    }
    
    // Share button functionality
    const shareButton = document.getElementById('shareButton');
    if (shareButton) {
        // Check if Web Share API is supported
        if (navigator.share) {
            shareButton.addEventListener('click', async () => {
                try {
                    // Use a web-accessible URL instead of local file path
                    const shareUrl = 'https://solo-levelup.example.com'; // Replace with your actual web URL
                    const currentUrl = window.location.href;
                    
                    // If running locally, provide a placeholder URL
                    const urlToShare = currentUrl.startsWith('file://') ? shareUrl : currentUrl;
                    
                    await navigator.share({
                        title: 'Solo LevelUp - Fitness & Nutrition App',
                        text: 'Check out Solo LevelUp, the ultimate fitness and nutrition app that helps you level up your health journey!',
                        url: urlToShare
                    });
                    console.log('Shared successfully');
                } catch (error) {
                    console.log('Error sharing:', error);
                }
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            shareButton.addEventListener('click', () => {
                // Provide a web-accessible URL instead of local file path
                let shareUrl = 'https://solo-levelup.example.com'; // Replace with your actual web URL
                
                // If not running locally, use the current URL
                if (!window.location.href.startsWith('file://')) {
                    shareUrl = window.location.href;
                }
                
                // Copy URL to clipboard as fallback
                const dummy = document.createElement('input');
                document.body.appendChild(dummy);
                dummy.value = shareUrl;
                dummy.select();
                document.execCommand('copy');
                document.body.removeChild(dummy);
                alert('Link copied to clipboard! You can now share it with your friends.\n\nNote: For others to access this page, it needs to be hosted on a web server.');
            });
        }
    }
});

// Progress tracking simulation
function updateProgress() {
    const progressBar = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.stat-value');
    
    if (progressBar && progressText) {
        // Simulate progress updates
        let width = parseInt(progressBar.style.width);
        if (width < 100) {
            width += 5;
            progressBar.style.width = width + '%';
            progressText.textContent = width + '%';
        }
    }
}

// Simulate progress updates every 5 seconds
setInterval(updateProgress, 5000);

// Form submission handling
document.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Form submitted successfully!');
});

// Animation for elements when they come into view
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.dashboard-card, .meal-entry, .restaurant-card, .coach-card, .exercise, .points-card, .coupon-card').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});