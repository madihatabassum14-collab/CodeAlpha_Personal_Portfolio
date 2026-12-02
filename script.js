function showSection(sectionId, clickedLink) {

    // Hide all portfolio sections
    const sections = document.querySelectorAll(".page-section");

    sections.forEach(function(section) {
        section.classList.remove("active-section");
    });

    // Show the selected section
    document.getElementById(sectionId).classList.add("active-section");

    // Remove active style from all navigation links
    const links = document.querySelectorAll(".nav-links a");

    links.forEach(function(link) {
        link.classList.remove("active");
    });

    // Highlight the clicked navigation link
    if (clickedLink) {
        clickedLink.classList.add("active");
    }

}