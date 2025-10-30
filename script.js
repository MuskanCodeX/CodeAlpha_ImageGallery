const galleryItemImgs = document.querySelectorAll('.gallery-item img');
const galleryItemsDivs = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentIndex = 0; // Tracks the index of the currently viewed image

// --- Core Lightbox Functionality ---

// Function to open the lightbox
function openLightbox(src) {
    lightbox.style.display = 'flex'; // Show the lightbox (CSS sets display: flex)
    lightboxImage.src = src;         // Set the image source
    document.body.style.overflow = 'hidden'; // Prevents background scroll when modal is open
}

// Function to close the lightbox
function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable background scroll
}

// 2. Open Lightbox Event Listeners
galleryItemImgs.forEach((img, index) => {
    img.addEventListener('click', () => {
        // Only set the index from visible images if filtering is applied
        const visibleImages = Array.from(galleryItemImgs).filter(i => i.closest('.gallery-item').style.display !== 'none');
        
        // Find the index of the clicked image within the visible set
        const clickedIndex = visibleImages.findIndex(visibleImg => visibleImg.src === img.src);

        // If filtering is applied, we adjust the index based on the visible list
        currentIndex = Array.from(galleryItemImgs).findIndex(i => i.src === img.src);

        openLightbox(img.src);
    });
});


// 3. Close Lightbox Event Listeners
closeBtn.addEventListener('click', closeLightbox);

// Close on ESC key press
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.style.display === 'flex') {
        closeLightbox();
    }
});

// --- Navigation Functionality (Next/Prev Buttons) ---

// Helper function to update the lightbox image based on currentIndex
function updateLightboxImage(direction) {
    const allImages = Array.from(galleryItemImgs);
    const visibleImages = allImages.filter(i => i.closest('.gallery-item').style.display !== 'none');
    
    // Find the current image object based on the global index
    const currentImageObj = allImages[currentIndex];

    // Find the index of the current image within the visible list
    let currentVisibleIndex = visibleImages.findIndex(img => img.src === currentImageObj.src);

    if (direction === 'next') {
        currentVisibleIndex = (currentVisibleIndex + 1) % visibleImages.length;
    } else if (direction === 'prev') {
        currentVisibleIndex = (currentVisibleIndex - 1 + visibleImages.length) % visibleImages.length;
    }

    const newImageObj = visibleImages[currentVisibleIndex];
    if (newImageObj) {
        // Update the global currentIndex to reflect the new image's position in the original list
        currentIndex = allImages.findIndex(i => i.src === newImageObj.src);
        lightboxImage.src = newImageObj.src;
    }
}


prevBtn.addEventListener('click', () => updateLightboxImage('prev'));
nextBtn.addEventListener('click', () => updateLightboxImage('next'));


// --- Bonus: Image Filtering Logic ---

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');

        // Update active state of buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Loop through all gallery items and show/hide based on category
        galleryItemsDivs.forEach(item => {
            const itemCategory = item.getAttribute('data-category');

            // Check if the item matches the filter or if filter is 'all'
            if (filterValue === 'all' || filterValue === itemCategory) {
                // Use block display for grid items
                item.style.display = 'block'; 
                // Reset opacity/transform for smooth transition if previously hidden
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            } else {
                // Hide the item gracefully
                item.style.display = 'none';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.9)';
            }
        });
    });
});

console.log("Image Gallery Script Loaded. Click on an image to test the lightbox!");
