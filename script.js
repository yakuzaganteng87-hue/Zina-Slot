// Simulasi login user
document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      if (username === 'demo' && password === '12345') {
        alert('Login sukses!');
        window.location.href = 'index.html';
      } else {
        alert('Username/password salah!');
      }
    });
  }

  // Simulasi kirim pesan kontak
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      document.getElementById('contactResult').textContent = 'Pesan berhasil dikirim (simulasi)!';
      contactForm.reset();
    });
  }

  // Simulasi detail artikel
  if (window.location.pathname.includes('post.html')) {
    const params = new URLSearchParams(window.location.search);
    const postId = params.get('id');
    let postData = {
      "1": {
        title: "Belajar Web Dasar",
        date: "24 Oktober 2025",
        content: "Ini adalah artikel tentang belajar web dasar menggunakan HTML, CSS, dan JS."
      },
      "2": {
        title: "Tips Desain Responsif",
        date: "22 Oktober 2025",
        content: "Artikel ini membahas tips membuat desain web yang responsif untuk berbagai perangkat."
      }
    };
    if (postId && postData[postId]) {
      document.getElementById('postTitle').textContent = postData[postId].title;
      document.getElementById('postDate').textContent = postData[postId].date;
      document.getElementById('postContent').textContent = postData[postId].content;
    }
  }
});