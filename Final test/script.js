document.addEventListener('DOMContentLoaded', (event) => {
// DOMContentLoaded 이벤트가 발생하면 실행되도록 설정
    const currentPage = window.location.pathname.split("/").pop();
   // 현재 페이지의 URL 경로를 가져와 '/'로 나눈 후 마지막 부분(파일명)을 가져옵니다
    
    const navLinks = document.querySelectorAll('nav ul li a');
    // 네비게이션 메뉴의 모든 링크(a 태그)를 가져옵니다
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) { // 현재 링크의 href 속성 값과 현재 페이지 파일명이 일치하는지 확인
            link.classList.add('active');
        }
    });
// Sign up 폼 제출 처리
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
      signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        console.log('Sign up submitted:', { username, email, password });
        
        // join.html 페이지로 리다이렉트
        window.location.href = 'join.html';
    });
}

/*upload*/
    const form = document.querySelector('.upload-form');
    const fileInputs = document.querySelectorAll('input[type="file"]');
    const submitBtn = document.querySelector('.submit-btn');

    fileInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.style.maxWidth = '100px';
                    img.style.maxHeight = '100px';
                    img.style.marginTop = '10px';
                    const container = input.parentElement;
                    if (container.querySelector('img')) {
                        container.removeChild(container.querySelector('img'));
                    }
                    container.appendChild(img);
                }
                reader.readAsDataURL(file);
            }
        });
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let allFilled = true;
        fileInputs.forEach(input => {
            if (!input.files[0]) {
                allFilled = false;
            }
        });
        if (allFilled) {
            alert('모든 사진이 선택되었습니다. 업로드를 시작합니다.');
            // 여기에 실제 업로드 로직을 추가할 수 있습니다.
        } else {
            alert('모든 사진을 선택해주세요.');
        }
    });
    const photoItems = document.querySelectorAll('.photo-item');
/*카드 클릭*/
    photoItems.forEach(item => {
        item.addEventListener('click', function() {
            alert('안녕하세요!');
        });
    });
// sign up 제출 처리
  /*  const signupForm2 = document.getElementById('signupForm2');
    if (signupForm2) {
        signupForm2.addEventListener('submit', function(event) {
            event.preventDefault();

            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            // 간단한 유효성 검사
            if (password !== confirmPassword) {
                alert('비밀번호가 일치하지 않습니다.');
                return;
            }

            if (password.length < 8) {
                alert('비밀번호는 8자 이상이어야 합니다.');
                return;
            }

            // 여기에 서버로 데이터를 보내는 코드를 추가할 수 있습니다.
            console.log('회원가입 정보:', { username, email, password });
            alert('회원가입이 완료되었습니다!');
            signupForm2.reset();
        });
    }*/
    // script.js

document.addEventListener('DOMContentLoaded', function() {

    // 메인 페이지 기능
    function initMainPage() {
      const photoItems = document.querySelectorAll('.photo-item');
  
      photoItems.forEach(item => {
        item.addEventListener('click', function() {
          alert('안녕하세요!');
        });
      });
  
      // 업로드된 이미지 표시
      const uploadedImages = JSON.parse(localStorage.getItem('uploadedImages'));
      if (uploadedImages && uploadedImages.length === 3) {
        for (let i = 0; i < 3; i++) {
          const img = document.getElementById(`todayPhoto${i+1}`);
          if (img) {
            img.src = uploadedImages[i];
          }
        }
        // 이미지를 표시한 후 localStorage 초기화
        localStorage.removeItem('uploadedImages');
      }
    }
  });
});
