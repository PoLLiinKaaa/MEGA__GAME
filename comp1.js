$(document).ready(function(){
    $('.theme-switch input').on('change', function(){
        if ($(this).is(':checked')) {
            // Светлая тема
            $('body').css({
                'color': '#000000',
                'background': '#fffefe'
            });
        } else {
            // Тёмная тема (как в CSS по умолчанию)
            $('body').css({
                'color': '#fffefe',
                'background':  '#0a0a0f',
                'background-repeat' : 'no-repeat',
                'background-size': 'cover',
            });
        }
    });
});
$(document).ready(function(){
    let g = 0; 
    $('#e2').click(function(){
        if (g==0) {
            $('#p2').css({
                'display': 'none'
            });
            g = 1; 
        } else {
            $('#p2').css({
                'display': 'block'
            });
            g = 0;  
        }
    });
});
$(document).ready(function(){
    let g = 0; 
    $('#e3').click(function(){
        if (g==0) {
            $('#p3').css({
                'display': 'none'
            });
            g = 1; 
        } else {
            $('#p3').css({
                'display': 'block'
            });
            g = 0;  
        }
    });
});
$(document).ready(function(){
    let g = 0; 
    $('#e4').click(function(){
        if (g==0) {
            $('#p4').css({
                'display': 'none'
            });
            g = 1; 
        } else {
            $('#p4').css({
                'display': 'block'
            });
            g = 0;  
        }
    });
});
$(document).ready(function(){
    let g = 0; 
    $('#e5').click(function(){
        if (g==0) {
            $('#p5').css({
                'display': 'none'
            });
            g = 1; 
        } else {
            $('#p5').css({
                'display': 'block'
            });
            g = 0;  
        }
    });
});
$(document).ready(function(){
    let g = 0; 
    $('#e6').click(function(){
        if (g==0) {
            $('#p6').css({
                'display': 'none'
            });
            g = 1; 
        } else {
            $('#p6').css({
                'display': 'block'
            });
            g = 0;  
        }
    });
});
$(document).ready(function(){
    let g = 0; 
    $('#e2').click(function(){
        if (g==0) {
            $('#p2').css({
                'display': 'none'
            });
            g = 1; 
        } else {
            $('#p2').css({
                'display': 'block'
            });
            g = 0;  
        }
    });
});
window.addEventListener('load', function() {
    // Задержка на 3000 мс после полной загрузки страницы
    setTimeout(function() {
      document.getElementById('preloader').style.display = 'none';
    }, 3000);
  });