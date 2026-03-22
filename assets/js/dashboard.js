/**
 * Mobile Car Mechanic - Dashboard JS
 * Specialized for dashboard layout and logic
 */

document.addEventListener('DOMContentLoaded', () => {
    initDashboardSidebar();
    initBookingTracking();
    initMessages();
});

/* --- Dashboard Sidebar Toggle --- */
function initDashboardSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const toggle = document.querySelector('.sidebar-toggle');
    const links = document.querySelectorAll('.sidebar-nav .nav-link');

    if (toggle) {
        toggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }

    // Active state management
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            links.forEach(l => l.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });
}

/* --- Live Tracking UI Logic --- */
function initBookingTracking() {
    const trackingSteps = document.querySelectorAll('.tracking-step');
    if (trackingSteps.length === 0) return;

    // Simulate progress
    let currentStep = 0;
    const interval = setInterval(() => {
        if (currentStep < trackingSteps.length) {
            trackingSteps[currentStep].classList.add('active');
            currentStep++;
        } else {
            clearInterval(interval);
        }
    }, 2000);
}

/* --- Messages logic --- */
function initMessages() {
    const chatForm = document.getElementById('chat-form');
    const chatOutput = document.getElementById('chat-messages');

    if (!chatForm || !chatOutput) return;

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = chatForm.querySelector('input');
        if (input.value.trim()) {
            const msg = document.createElement('div');
            msg.className = 'message-bubble sent mb-16';
            msg.innerHTML = `
                <div class="msg-content p-16 rounded-16 bg-accent text-white d-inline-block">
                    ${input.value}
                </div>
            `;
            chatOutput.appendChild(msg);
            input.value = '';
            chatOutput.scrollTop = chatOutput.scrollHeight;
        }
    });
}
