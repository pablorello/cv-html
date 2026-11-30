$(document).ready(function() {

    $('html').addClass('js-enabled');

    setup_nivo_lightbox();
    setup_dense();

    // carga una clase random
     const classes = ['estilo-1', 'estilo-2', 'estilo-3'];
    $('body').each(function() {
    const randomClass = classes[Math.floor(Math.random() * classes.length)];
    $(this).addClass(randomClass);

    // Cambia color de fondo en evento scroll

    let lastScrollY = window.scrollY;

function randomHslColor() {
  const hue = Math.floor(Math.random() * 360);
  const saturation = Math.floor(Math.random() * 41) + 60; // 60–100%
  const lightness = Math.floor(Math.random() * 31) + 35;  // 35–65%
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

window.addEventListener("scroll", () => {
  if (Math.abs(window.scrollY - lastScrollY) > 10) {
    $('.t-link-container__item').css("color",randomHslColor() );
    $('.t-primary-bg').css("background", randomHslColor() );
    lastScrollY = window.scrollY;
  }
}, { passive: true });

  });

    $(window).load(function() {
        $(".js-preloader").fadeOut(800, function() {
            $(".js-main-container").fadeIn(800);

            setup_scrollreveal();
            setup_progress_bar_animation();
        });
    });

});



function setup_progress_bar_animation()
{
    console.log('progress bar 1');
    var $animation_elements = $("[class*='a-']");
    var $window = $(window);

    $window.on('scroll resize', function() {
        var window_height = $window.height();
        var window_top_position = $window.scrollTop();
        var window_bottom_position = (window_top_position + window_height);

        $.each($animation_elements, function() {
            var $element = $(this);
            var element_height = $element.outerHeight();
            var element_top_position = $element.offset().top;
            var element_bottom_position = (element_top_position + element_height);

            // Check to see if this current container is within viewport
            if ((element_bottom_position >= window_top_position) &&
                (element_top_position <= window_bottom_position)) {
                $element.addClass('in-view');

                // Animate progress bar
                if ($element.hasClass('a-progress-bar')) {
                    $element.css('width', $element.attr('data-percent') + '%');
                }

            }
            else {
                $element.removeClass('in-view');
            }
        });
    });

    $window.trigger('scroll');
     console.log('barritas');

}



function setup_dense()
{
    if($.isFunction($.fn.dense)) {

        $('img').dense({
            'glue': '@'
        });

    };
     console.log('dense');
}



function setup_scrollreveal()
{
    
    if(typeof ScrollReveal !== 'undefined' && $.isFunction(ScrollReveal)) {

        window.sr =  ScrollReveal();

        var default_config = {
            duration: 800,
            delay: 120,
            easing: 'ease',
            scale: 1.5,
            mobile: true,
            distance: '20px',
            origin: 'bottom',
            interval: 150
        };
        var header_config = $.extend(false, default_config, {
            duration: 1200,
            delay: 700
        });
        var footer_config = $.extend(false, default_config, {
            duration: 1500,
            distance: 0,
            viewOffset: {top: 0, right: 0, bottom: 100, left: 0}
        });

        var default_delay = 275;
        sr.reveal('.animate_showing', header_config, default_delay);
       // sr.reveal('.a-header, .a-header-1, .a-header-2, .a-header-3, .a-header-4, .a-header-5, .a-header-6, .a-header-7, .a-header-8, .a-header-9, .a-header-10', header_config, default_delay);
        //sr.reveal('.a-footer-1, .a-footer-2, .a-footer-3, .a-footer-4', footer_config, default_delay);
    };
    console.log('scrol reveal');
}



function setup_nivo_lightbox()
{
    if($.isFunction($.fn.nivoLightbox))
    {
        var $selector = $('.js-lightbox');

        // Hide all titles to prevent tooltip from showing
        $selector.each(function() {
            var title = $(this).attr('title');
            $(this).attr('data-title', title);
            $(this).attr('title', '');
        });

        // On click, add titles back, so lightbox can display them
        $selector.click(function() {
            $selector.each(function() {
                var title = $(this).attr('data-title');
                $(this).attr('title', title);
            });
        });

        $selector.nivoLightbox({
            effect: 'fade',                               // The effect to use when showing the lightbox
            theme: 'default',                             // The lightbox theme to use
            keyboardNav: true,                            // Enable/Disable keyboard navigation (left/right/escape)
            clickOverlayToClose: true,                    // If false clicking the "close" button will be the only way to close the lightbox
            onInit: function(){},                         // Callback when lightbox has loaded
            beforeShowLightbox: function(){},             // Callback before the lightbox is shown
            afterShowLightbox: function(lightbox){},      // Callback after the lightbox is shown
            beforeHideLightbox: function(){},             // Callback before the lightbox is hidden
            //afterHideLightbox: function(){},              // Callback after the lightbox is hidden
            onPrev: function(element){},                  // Callback when the lightbox gallery goes to previous item
            onNext: function(element){},                  // Callback when the lightbox gallery goes to next item
            afterHideLightbox: function() {
                // Remove title to prevent tooltip from showing
                $selector.attr('title', '');
            },
            errorMessage: 'Aquí iba algo cool :(' // Error message when content can't be loaded
        });

    };
}
