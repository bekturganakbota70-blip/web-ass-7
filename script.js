$(document).ready(function() {
    console.log("jQuery is ready!");

    // Task 0: jQuery Setup
    $('#testConsole').click(function() {
        console.log("jQuery is working perfectly!");
        alert('Check browser console for the message!');
    });

    // Task 1: Selectors & CSS
    $('#changeText').click(function() {
        $('#myId').text('Text changed using .text() method!');
        $('.myClass').text('Class element text changed!');
        $('.task1-p').text('Paragraph text changed!');
    });
    
    $('#changeHTML').click(function() {
        $('#myId').html('<strong>HTML changed using .html() method!</strong>');
        $('.myClass').html('<em>Class element HTML changed!</em>');
        $('.task1-p').html('Paragraph <span style="color: red;">HTML</span> changed!');
    });
    
    $('#changeCSS').click(function() {
        $('#myId').css({
            'background-color': '#ffeb3b',
            'color': '#333',
            'font-weight': 'bold',
            'border': '2px solid #ff9800',
            'transform': 'rotate(2deg)'
        });
        
        $('.myClass').css({
            'background-color': '#4caf50',
            'color': 'white',
            'font-style': 'italic',
            'transform': 'scale(1.02)'
        });
        
        $('.task1-p').css({
            'background-color': '#2196f3',
            'color': 'white',
            'border-radius': '15px',
            'transform': 'translateX(10px)'
        });
    });
    
    $('#resetTask1').click(function() {
        $('#myId, .myClass, .task1-p').removeAttr('style');
        $('#myId').text('This is an element with ID');
        $('.myClass').text('This is an element with Class');
        $('.task1-p').text('This is a paragraph element');
    });

    // Task 2: Visibility Methods
    $('#hideBtn').click(function() {
        $('#targetParagraph').hide(500);
    });
    
    $('#showBtn').click(function() {
        $('#targetParagraph').show(500);
    });
    
    $('#toggleBtn').click(function() {
        $('#targetParagraph').toggle(500);
    });

    // Task 3: Fade Methods
    $('#fadeImage').hide();
    
    $('#fadeInBtn').click(function() {
        $('#fadeImage').fadeIn(1000);
    });
    
    $('#fadeOutBtn').click(function() {
        $('#fadeImage').fadeOut(1000);
    });
    
    $('#fadeToggleBtn').click(function() {
        $('#fadeImage').fadeToggle(1000);
    });

    // Task 4: Slide Methods
    $('#slideToggleBtn').click(function() {
        $('#slidePanel').slideToggle(600);
    });

    // Task 5: Add & Remove Elements
    let itemCounter = 3;
    
    $('#addItem').click(function() {
        $('#itemList').append(`<li>New Item ${itemCounter}</li>`);
        itemCounter++;
    });
    
    $('#prependItem').click(function() {
        $('#itemList').prepend(`<li>Prepended Item ${itemCounter}</li>`);
        itemCounter++;
    });
    
    $('#removeItem').click(function() {
        $('#itemList li:last').remove();
        if (itemCounter > 3) itemCounter--;
    });

    // Task 6: Modifying Attributes
    let imageCounter = 1;
    $('#changeImage').click(function() {
        imageCounter = (imageCounter % 5) + 1;
        $('#changeableImage').attr('src', `https://picsum.photos/300/200?image=${imageCounter * 100}`);
        $('#changeableImage').attr('alt', `Image ${imageCounter}`);
    });
    
    $('#changeLink').click(function() {
        $('#changeableLink').attr('href', 'https://www.youtube.com');
        $('#changeableLink').text('Visit YouTube');
        $('#changeableLink').css('background', '#ff0000');
    });

    // Task 7: Form Interaction
    $('#name').on('input', function() {
        const name = $(this).val() || 'Not entered';
        $('#nameOutput').text(`Name: ${name}`);
    });
    
    $('#email').on('input', function() {
        const email = $(this).val() || 'Not entered';
        $('#emailOutput').text(`Email: ${email}`);
    });

    // Task 8: Basic Animation
    $('#animateBox').click(function() {
        $('#animatedBox').animate({
            width: '200px',
            height: '200px',
            left: '100px',
            top: '20px'
        }, 1000);
    });
    
    $('#resetBox').click(function() {
        $('#animatedBox').animate({
            width: '100px',
            height: '100px',
            left: '0px',
            top: '0px'
        }, 500);
    });

    // Task 9: Sequential Animations
    $('#startSequence').click(function() {
        $('#sequentialBox')
            .animate({ left: '200px' }, 800)
            .animate({ top: '100px' }, 800)
            .animate({ width: '50px', height: '50px' }, 600)
            .animate({ left: '0', top: '0', width: '100px', height: '100px' }, 800);
    });

    // Task 10: Combined Animation
    $('#startCombined').click(function() {
        $('#combinedBox').animate({
            left: '150px',
            top: '50px',
            width: '150px',
            height: '150px',
            opacity: 0.7,
            borderRadius: '50px'
        }, 1200);
    });

    // Task 11: Mini Project - Image Gallery
    $('.thumbnails img').click(function() {
        // Remove active class from all thumbnails
        $('.thumbnails img').removeClass('active');
        
        // Add active class to clicked thumbnail
        $(this).addClass('active');
        
        // Get the image source and update main image with fade effect
        const newSrc = $(this).attr('src').replace('100/100', '400/300');
        $('#mainGalleryImage').fadeOut(300, function() {
            $(this).attr('src', newSrc).fadeIn(300);
        });
    });

    // Initialize first thumbnail as active
    $('.thumbnails img:first').addClass('active');
});