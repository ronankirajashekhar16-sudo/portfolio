// Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');

    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? 'Close' : 'Menu';
    });

    document.querySelectorAll('.m-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = 'Menu';
      });
    });

    // Scroll Spy Active Link
    const sections = document.querySelectorAll('main section[id]');
    const spyLinks = document.querySelectorAll('.spy-link');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
      });
      spyLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
      });
    }, { passive: true });

    // Copy Email with Fallback
    const toast = document.getElementById('toast');
    let toastTimer;

    function showToast() {
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    document.querySelectorAll('.copy-email-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const email = 'ronankirajashekhar16@gmail.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(showToast);
        } else {
          const tmp = document.createElement('textarea');
          tmp.value = email;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand('copy');
          document.body.removeChild(tmp);
          showToast();
        }
      });
    });

    // Project Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        projectCards.forEach((card) => {
          const show = target === 'all' || card.dataset.category === target;
          card.classList.toggle('hidden', !show);
        });
      });
    });

    // Project Detail Modal
    const modalData = {
      srms: {
        type: 'Desktop Application',
        title: 'Student Result Management System',
        desc: 'Designed and built as a local desktop application to manage student records, course catalogs, and exam results reliably without external server dependencies.',
        points: [
          'Complete CRUD operations for students, courses, and exam results',
          'Secure login authentication with password hashing',
          'Structured input validation and automatic percentage calculation',
          'Image handling powered by Pillow (PIL) inside Tkinter / ttk'
        ],
        tags: ['Python', 'Tkinter', 'ttk', 'SQLite', 'Pillow (PIL)']
      },
      portal: {
        type: 'Web Application',
        title: 'Student Internship Process Portal',
        desc: 'A front-end web portal created to organize and clearly present student internship workflow stages, guidelines, and reference documentation.',
        points: [
          'Clear visual hierarchy for multi-step student internship workflows',
          'Responsive CSS3 layout across desktop, tablet, and mobile screens',
          'Clean, accessible semantic HTML5 markup'
        ],
        tags: ['HTML5', 'CSS3', 'Responsive Design']
      }
    };

    const modal = document.getElementById('project-modal');
    document.querySelectorAll('[data-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = modalData[btn.dataset.modal];
        if (!item) return;
        document.getElementById('m-type').textContent = item.type;
        document.getElementById('m-title').textContent = item.title;
        document.getElementById('m-desc').textContent = item.desc;
        document.getElementById('m-points').innerHTML = item.points.map((p) => '<li>' + p + '</li>').join('');
        document.getElementById('m-tags').innerHTML = item.tags.map((t) => '<span class="tag">' + t + '</span>').join('');
        modal.classList.add('open');
      });
    });

    function closeModal() {
      modal.classList.remove('open');
    }

    document.getElementById('m-close-x').addEventListener('click', closeModal);
    document.getElementById('m-close-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
