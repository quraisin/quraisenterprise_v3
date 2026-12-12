$(function () {

  /* ============================================================
     1. SMOOTH SCROLL WITHOUT ADDING '#' TO THE URL
     ============================================================ */
  $('.scroll-link').on('click', function (e) {
    e.preventDefault(); // Prevent the browser from adding a hash to the URL

      var targetSelector = $(this).attr('href'); // Example: "#portfolio"
    var $target = $(targetSelector);

    if ($target.length) {
      var offset = $target.offset().top - 80; // Offset for the navbar height

      $('html, body').animate({ scrollTop: offset }, 600);

      // Manually update the active menu item
      $('.scroll-link').removeClass('active');
      $(this).addClass('active');
    }

    // Automatically close the offcanvas after a menu item is clicked on mobile
    var offcanvasEl = document.getElementById('mobileNav');
    var offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);
    if (offcanvasInstance) {
      offcanvasInstance.hide();
    }
  });

  /* ============================================================
     2. NAVBAR BACKGROUND ON SCROLL + BACK-TO-TOP BUTTON
     ============================================================ */
  var $nav = $('#mainNav');
  var $topBtn = $('#topBtn');
  var sections = ['#home', '#portfolio', '#about'];

  function updateActiveSectionOnScroll() {
    var scrollPos = $(window).scrollTop() + 110;
    var current = sections[0];

    sections.forEach(function (id) {
      var $sec = $(id);
      if ($sec.length && $sec.offset().top <= scrollPos) {
        current = id;
      }
    });

    $('.scroll-link').removeClass('active');
    $('.scroll-link[href="' + current + '"]').addClass('active');
  }

  function handleScrollUI() {
    var scrollTop = $(window).scrollTop();

    if (scrollTop > 40) {
      $nav.addClass('scrolled');
    } else {
      $nav.removeClass('scrolled');
    }

    if (scrollTop > 500) {
      $topBtn.addClass('show');
    } else {
      $topBtn.removeClass('show');
    }

    updateActiveSectionOnScroll();
  }

  $(window).on('scroll', handleScrollUI);
  handleScrollUI(); // jalankan sekali saat load

  $topBtn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  /* ============================================================
     3. PORTFOLIO DETAILS MODAL WHEN A CARD IS CLICKED
     ============================================================ */
  $('.p-card').on('click', function () {
    var title = $(this).data('title');
    var cat = $(this).data('cat');
    var img = $(this).data('img');
    var desc = $(this).data('desc');
    var url = $(this).data('url');

    $('#portfolioModalLabel').text(title);
    $('#modalCat').text(cat);
    $('#modalImg').attr('src', img).attr('alt', title);
    $('#modalCaption').text(desc);
    $('#url').attr('href', url);
  });

});
