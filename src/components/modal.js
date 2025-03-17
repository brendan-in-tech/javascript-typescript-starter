// Modal component
export const initModal = () => {
    const modal = document.getElementById('modal');
    const closeBtn = modal.querySelector('.modal-close');
    const modalBody = modal.querySelector('.modal-body');
    
    // Close modal when clicking close button
    closeBtn.addEventListener('click', () => closeModal());
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
    
    // Export modal functions to window object for global access
    window.showModal = (content) => {
        modalBody.innerHTML = content;
        modal.hidden = false;
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
        
        // Focus the close button for accessibility
        setTimeout(() => {
            closeBtn.focus();
        }, 100);
    };
    
    window.closeModal = closeModal;
};

const closeModal = () => {
    const modal = document.getElementById('modal');
    modal.hidden = true;
    document.body.style.overflow = ''; // Restore scrolling
    
    // Return focus to the element that opened the modal
    const opener = document.activeElement;
    if (opener && opener.tagName !== 'BODY') {
        opener.focus();
    }
}; 