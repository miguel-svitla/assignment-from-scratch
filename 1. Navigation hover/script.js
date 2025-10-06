const tabs = document.querySelectorAll('.tab');

function switchTab(newTab) {
    tabs.forEach(tab => {
        tab.classList.remove('active');
        tab.setAttribute('aria-selected', 'false');
        tab.setAttribute('tabindex', '-1');
    });
    
    newTab.classList.add('active');
    newTab.setAttribute('aria-selected', 'true');
    newTab.setAttribute('tabindex', '0');
    newTab.focus();
}

// Click event
tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        e.preventDefault();
        switchTab(tab);
    });

    // Keyboard navigation
    tab.addEventListener('keydown', (e) => {
        let index = Array.from(tabs).indexOf(tab);
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            let nextIndex = (index + 1) % tabs.length;
            switchTab(tabs[nextIndex]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            let prevIndex = (index - 1 + tabs.length) % tabs.length;
            switchTab(tabs[prevIndex]);
        } else if (e.key === 'Home') {
            e.preventDefault();
            switchTab(tabs[0]);
        } else if (e.key === 'End') {
            e.preventDefault();
            switchTab(tabs[tabs.length - 1]);
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
        }
    });
});