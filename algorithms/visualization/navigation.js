// Switch visualizations within a single page.
const navigationLinks = [
    ...document.querySelectorAll('.sidebar nav a[href^="#"]'),
];
const algorithmSections = [...document.querySelectorAll('.algo-section')];

function showAlgorithm(sectionId) {
    // Find the section by ID; fall back to the first visualization for an unknown hash.
    const selectedSection =
        algorithmSections.find(section => section.id === sectionId) ??
        algorithmSections[0];

    if (!selectedSection) return;

    // Hide the other sections while keeping their DOM and JavaScript state.
    algorithmSections.forEach(section => {
        section.hidden = section !== selectedSection;
    });

    // Highlight the selected link for pointer users and screen readers.
    navigationLinks.forEach(link => {
        const isCurrent = link.hash === `#${selectedSection.id}`;
        link.classList.toggle('active', isCurrent);

        if (isCurrent) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

function showAlgorithmFromHash() {
    // Remove # from the URL fragment so it matches a section ID.
    const sectionId = window.location.hash.slice(1);
    showAlgorithm(sectionId || algorithmSections[0]?.id);
}

// The hashchange event also handles browser back and forward navigation.
window.addEventListener('hashchange', showAlgorithmFromHash);
showAlgorithmFromHash();
