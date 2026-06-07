document.addEventListener("DOMContentLoaded", () => {
    // Select all tab buttons and tab content elements
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    // Add click event listener to each tab button
    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Remove 'active' class from all buttons and contents
            tabLinks.forEach(item => item.classList.remove('active'));
            tabContents.forEach(item => item.classList.remove('active'));

            // Add 'active' class to the clicked button
            link.classList.add('active');

            // Find the corresponding content by ID and make it active
            const targetId = link.getAttribute('data-tab');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});
