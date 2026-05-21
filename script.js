const tombolNavs = document.querySelectorAll('.nav-item');
const halamanSections = document.querySelectorAll('.halaman-section');

tombolNavs.forEach(tombol => {
    tombol.addEventListener('click', function(e) {
        e.preventDefault();

        tombolNavs.forEach(t => t.classList.remove('aktif'));
        
        this.classList.add('aktif');

        const targetId = this.getAttribute('href').substring(1);

        halamanSections.forEach(section => {
            if (section.getAttribute('id') === targetId) {
                section.classList.add('aktif');
            } else {
                section.classList.remove('aktif');
            }
        });
    });
});