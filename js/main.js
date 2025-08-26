$(function () {
  $('.down').click(function () {
    $('.downul').toggle();
  });

$('.hambur').click(function () {
  $('.submenu').stop().slideToggle();
  $('.submenu').toggleClass('toggled');

  $('.white').stop().slideToggle();
  $('.white').toggleClass('toggled');
$('.nav').toggleClass('toggled');


});
  $('.mainmenu').hover(
    function () {
      if (!$('.nav').hasClass('toggled')) {
        $('.nav').addClass('toggledhover');
      }
    },
    function () {
      if (!$('.nav').hasClass('toggled')) {
        $('.nav').removeClass('toggledhover');
      }
    }
  );

  $('.mainmenu').mouseenter(function () {
    $('.submenu').stop().slideDown();
  });

  $('.mainmenu').mouseleave(function () {
    if (!$('.submenu').hasClass('toggled')) {
      $('.submenu').stop().slideUp();
    }
  });
});






  
  $('.scrolla').click(function (e) {
    $('html, body').animate({
      scrollTop: $('.section01').offset().top
    }, 800);
  });






  // 햄버거를 누르면 서브 메뉴에 토글이라는 클래스가 붙여진다ㅏ. 화이트가 토글된다
  //   const nav = $('.nav');
  //   if (nav.height() > 100) {
  //     nav.stop().animate({ height: '92.28px' }, 500);
  //   } else {
  //     nav.stop().animate({ height: '320px' }, 500);
  //   }
  // });
// 바 높이가 100보다 크면 서서히 nav 높이를 92.28로 줄인다
// 만약 그게 아니라면 높이를 320px을 한다.

  // $('.mainmenu').mouseenter(function () {
  //   if ($('.submenu').hasClass('toggled') == 'true') {
  //     $('.nav').stop().animate({ height: '320px' }, 500);
  //   } else {$('.submenu').hasClass('toggled') == 'false'
  //     $('.nav').stop().animate({ height: '300px' }, 500);
  //   }
  // })
  // 메인메뉴 마우스를 놓으면 서브메뉴가 토글클래스가 붙느다
  // nac는 320 높이로 된다
  // $('.mainmenu').mouseleave(function () {
  //   if ($('.submenu').hasClass('toggled') == 'true') {
  //     $('.nav').stop().animate({ height: '300px' }, 500);
  //   } else {
  //     $('.nav').stop().animate({ height: '92.28px' }, 500);
  //   }
  // })
// 메인 메뉴를 마우스떼면 서브메뉴가 토글이 있다면 300높이고 아니면 92.28이다
