document.addEventListener('DOMContentLoaded', function() {
    
    // --- Mobile Menu Toggle Logic ---
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    // Toggle menu visibility on button click
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when a navigation link is clicked
        mobileMenu.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                mobileMenu.classList.add('hidden');
            }
        });
    }

    // --- Accordion Functionality for Internship Experience ---
    const accordionContainer = document.getElementById('accordion-container');
    
    if (accordionContainer) {
        accordionContainer.addEventListener('click', function(e) {
            // Find the closest button ancestor that triggers the accordion
            const button = e.target.closest('.accordion-button');
            if (!button) return;

            const content = button.nextElementSibling;
            
            // Close all other accordions
            const allButtons = accordionContainer.querySelectorAll('.accordion-button');
            allButtons.forEach(btn => {
                if (btn !== button) {
                    btn.classList.remove('open');
                    btn.nextElementSibling.style.maxHeight = null;
                }
            });

            // Toggle the clicked one
            button.classList.toggle('open');
            if (content.style.maxHeight) {
                // Collapse the content
                content.style.maxHeight = null;
            } else {
                // Expand the content by setting max-height to its scroll height
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    }

    // --- Chart.js Skills Chart Initialization ---
    const ctx = document.getElementById('skillsChart')?.getContext('2d');
    
    if (ctx) {
        // Data inferred from resume's emphasis and experience quantification
        const skillsData = {
            labels: [
                'Drone Assembly & Testing', 
                'CATIA V5 / CREO', 
                'CNC Operation (G & M Code)', 
                'Mechanical Assembly',
                'Python (Fundamentals)'
            ],
            datasets: [{
                label: 'Assessed Proficiency',
                data: [90, 85, 85, 75, 60], // Proficiency scores (out of 100)
                backgroundColor: [
                    'rgba(37, 99, 235, 0.7)',
                    'rgba(59, 130, 246, 0.7)',
                    'rgba(96, 165, 250, 0.7)',
                    'rgba(147, 197, 253, 0.7)',
                    'rgba(191, 219, 254, 0.7)'
                ],
                borderColor: [
                    'rgba(37, 99, 235, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(96, 165, 250, 1)',
                    'rgba(147, 197, 253, 1)',
                    'rgba(191, 219, 254, 1)'
                ],
                borderWidth: 1
            }]
        };
        
        // Global Chart.js configuration for aesthetics
        Chart.defaults.font.family = "'Inter', sans-serif";
        Chart.defaults.font.size = 14;
        Chart.defaults.color = '#374151'; // Text color

        new Chart(ctx, {
            type: 'bar',
            data: skillsData,
            options: {
                indexAxis: 'y', // Horizontal bars
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Proficiency (Based on Experience)'
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: '#111827',
                        titleFont: {
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 14
                        },
                        callbacks: {
                            label: function(context) {
                                return ` Proficiency: ${context.raw}%`;
                            }
                        }
                    }
                }
            }
        });
    }

});
