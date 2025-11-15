document.addEventListener('DOMContentLoaded', function() {
    const linkButtons = document.querySelectorAll('.link-btn');
    
    linkButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const linkType = this.getAttribute('data-link');
            
            const links = {
                medium: 'https://medium.com/@mark.950719', 
                github: 'https://github.com/MarkChen0719', 
                linkedin: 'https://www.linkedin.com/in/wei-jun-chen-597797306/' 
            };
            
            if (links[linkType] && links[linkType] !== '#') {
                window.open(links[linkType], '_blank');
            }
        });
    });
    

    const highlightLinks = document.querySelectorAll('.highlight');
    highlightLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });
});
