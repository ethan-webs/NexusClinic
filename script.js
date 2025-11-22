// Nexus Clinic - JavaScript Functionality

// Questionnaire functionality
class TherapistQuestionnaire {
    constructor() {
        this.currentQuestion = 1;
        this.totalQuestions = 5;
        this.answers = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateProgress();
        this.startTherapistAvailabilitySimulation();
    }

    setupEventListeners() {
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const modal = document.getElementById('questionnaireModal');

        nextBtn.addEventListener('click', () => this.nextQuestion());
        prevBtn.addEventListener('click', () => this.prevQuestion());

        // Reset questionnaire when modal is closed
        modal.addEventListener('hidden.bs.modal', () => this.resetQuestionnaire());
    }

    nextQuestion() {
        if (this.validateCurrentQuestion()) {
            this.saveCurrentAnswer();
            
            if (this.currentQuestion < this.totalQuestions) {
                this.hideCurrentQuestion();
                this.currentQuestion++;
                this.showCurrentQuestion();
                this.updateProgress();
                this.updateButtons();
            } else {
                this.showResults();
            }
        } else {
            this.showValidationMessage();
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 1) {
            this.hideCurrentQuestion();
            this.currentQuestion--;
            this.showCurrentQuestion();
            this.updateProgress();
            this.updateButtons();
        }
    }

    validateCurrentQuestion() {
        const currentQuestionElement = document.getElementById(`question${this.currentQuestion}`);
        const radioInputs = currentQuestionElement.querySelectorAll('input[type="radio"]:checked');
        const checkboxInputs = currentQuestionElement.querySelectorAll('input[type="checkbox"]:checked');
        
        return radioInputs.length > 0 || checkboxInputs.length > 0;
    }

    saveCurrentAnswer() {
        const currentQuestionElement = document.getElementById(`question${this.currentQuestion}`);
        const radioInputs = currentQuestionElement.querySelectorAll('input[type="radio"]:checked');
        const checkboxInputs = currentQuestionElement.querySelectorAll('input[type="checkbox"]:checked');
        
        if (radioInputs.length > 0) {
            this.answers[`question${this.currentQuestion}`] = radioInputs[0].value;
        } else if (checkboxInputs.length > 0) {
            this.answers[`question${this.currentQuestion}`] = Array.from(checkboxInputs).map(input => input.value);
        }
    }

    hideCurrentQuestion() {
        const currentQuestionElement = document.getElementById(`question${this.currentQuestion}`);
        currentQuestionElement.style.display = 'none';
    }

    showCurrentQuestion() {
        const currentQuestionElement = document.getElementById(`question${this.currentQuestion}`);
        currentQuestionElement.style.display = 'block';
    }

    showResults() {
        // Hide all questions
        for (let i = 1; i <= this.totalQuestions; i++) {
            document.getElementById(`question${i}`).style.display = 'none';
        }
        
        // Show results
        document.getElementById('results').style.display = 'block';
        
        // Hide navigation buttons
        document.getElementById('nextBtn').style.display = 'none';
        document.getElementById('prevBtn').style.display = 'none';
        
        // Update progress to 100%
        document.getElementById('questionProgress').style.width = '100%';
    }

    updateProgress() {
        const progress = (this.currentQuestion / this.totalQuestions) * 100;
        document.getElementById('questionProgress').style.width = `${progress}%`;
    }

    updateButtons() {
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        
        prevBtn.style.display = this.currentQuestion > 1 ? 'inline-block' : 'none';
        
        if (this.currentQuestion === this.totalQuestions) {
            nextBtn.textContent = 'Complete';
        } else {
            nextBtn.textContent = 'Next';
        }
    }

    showValidationMessage() {
        // Create a temporary alert
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-warning alert-dismissible fade show';
        alertDiv.innerHTML = `
            <strong>Please select an option</strong> before continuing.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        const modalBody = document.querySelector('.modal-body');
        modalBody.insertBefore(alertDiv, modalBody.firstChild);
        
        // Auto-dismiss after 3 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 3000);
    }

    resetQuestionnaire() {
        this.currentQuestion = 1;
        this.answers = {};
        
        // Reset all questions to be visible/hidden appropriately
        for (let i = 1; i <= this.totalQuestions; i++) {
            const questionElement = document.getElementById(`question${i}`);
            questionElement.style.display = i === 1 ? 'block' : 'none';
            
            // Clear all inputs
            const inputs = questionElement.querySelectorAll('input');
            inputs.forEach(input => input.checked = false);
        }
        
        // Hide results
        document.getElementById('results').style.display = 'none';
        
        // Reset buttons
        document.getElementById('nextBtn').style.display = 'inline-block';
        document.getElementById('nextBtn').textContent = 'Next';
        document.getElementById('prevBtn').style.display = 'none';
        
        // Reset progress
        this.updateProgress();
    }
}

// Therapist availability simulation
class TherapistAvailability {
    constructor() {
        this.baseCount = 12;
        this.currentCount = this.baseCount;
        this.isSimulating = false;
    }

    startSimulation() {
        if (this.isSimulating) return;
        
        this.isSimulating = true;
        this.simulateAvailability();
    }

    simulateAvailability() {
        if (!this.isSimulating) return;
        
        // Randomly change availability count (between 8-16)
        const variation = Math.floor(Math.random() * 9) - 4; // -4 to +4
        this.currentCount = Math.max(8, Math.min(16, this.baseCount + variation));
        
        this.updateDisplay();
        
        // Schedule next update (every 10-30 seconds)
        const nextUpdate = Math.random() * 20000 + 10000;
        setTimeout(() => this.simulateAvailability(), nextUpdate);
    }

    updateDisplay() {
        const countElement = document.getElementById('therapist-count');
        if (countElement) {
            countElement.textContent = `${this.currentCount} therapists available now`;
        }
    }

    stopSimulation() {
        this.isSimulating = false;
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize animations on scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.approach-card, .testimonial-card, .pricing-card, .insurance-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Form validation and enhancement
function initFormEnhancements() {
    // Add focus effects to form inputs
    const formInputs = document.querySelectorAll('.form-check-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize questionnaire
    new TherapistQuestionnaire();
    
    // Initialize therapist availability
    const availability = new TherapistAvailability();
    availability.startSimulation();
    
    // Initialize other features
    initSmoothScrolling();
    initScrollAnimations();
    initFormEnhancements();
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.approach-card, .testimonial-card, .pricing-card, .insurance-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key closes modal
    if (e.key === 'Escape') {
        const modal = document.getElementById('questionnaireModal');
        if (modal && modal.classList.contains('show')) {
            const modalInstance = bootstrap.Modal.getInstance(modal);
            if (modalInstance) {
                modalInstance.hide();
            }
        }
    }
    
    // Enter key advances questionnaire
    if (e.key === 'Enter') {
        const nextBtn = document.getElementById('nextBtn');
        if (nextBtn && nextBtn.style.display !== 'none') {
            nextBtn.click();
        }
    }
});

// Add accessibility improvements
document.addEventListener('DOMContentLoaded', function() {
    // Add ARIA labels to interactive elements
    const statusDot = document.querySelector('.status-dot');
    if (statusDot) {
        statusDot.setAttribute('aria-label', 'Therapist availability indicator');
    }
    
    // Add focus management for modal
    const modal = document.getElementById('questionnaireModal');
    if (modal) {
        modal.addEventListener('shown.bs.modal', function() {
            const firstInput = modal.querySelector('input[type="radio"]');
            if (firstInput) {
                firstInput.focus();
            }
        });
    }
});
