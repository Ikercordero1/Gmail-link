
        document.getElementById('btnCorreo').addEventListener('click', () => {
            const email = 'kyowebsites@gmail.com';
            
          
            const esMovil = /iPhone|iPad|Android/i.test(navigator.userAgent);

            if (esMovil) {
                
                window.location.href = `mailto:${email}`;
            } else {
                
                window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, '_blank');
            }
        });
