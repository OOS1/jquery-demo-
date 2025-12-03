$(document).ready(function () {

    // ========== NAVIGATION ==========
    $('.nav-link').click(function () {
        // Remove active class from all links and sections
        $('.nav-link').removeClass('active');
        $('.content-section').removeClass('active').hide();

        // Add active class to clicked link
        $(this).addClass('active');

        // Show corresponding section with fade effect
        var section = $(this).data('section');
        $('#' + section).fadeIn().addClass('active');
    });


    // ========== IMAGE GALLERY ==========
    $('.gallery img').click(function () {
        var imgSrc = $(this).attr('src');
        $('#modalImage').attr('src', imgSrc);
        $('#imageModal').fadeIn().css('display', 'flex');
    });

    // Close modal when clicking anywhere on it
    $('#imageModal').click(function () {
        $(this).fadeOut();
    });


    // ========== FORM VALIDATION ==========
    $('#contactForm').submit(function (e) {
        e.preventDefault();

        var isValid = true;
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Clear previous errors
        $('input, textarea').removeClass('error');
        $('.error-msg').text('');
        $('#successMsg').hide();

        // Validate Name
        var name = $('#name').val().trim();
        if (name === '') {
            $('#name').addClass('error');
            $('#nameError').text('Name is required');
            isValid = false;
        }

        // Validate Email
        var email = $('#email').val().trim();
        if (email === '') {
            $('#email').addClass('error');
            $('#emailError').text('Email is required');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#email').addClass('error');
            $('#emailError').text('Please enter a valid email');
            isValid = false;
        }

        // Validate Message
        var message = $('#message').val().trim();
        if (message === '') {
            $('#message').addClass('error');
            $('#messageError').text('Message is required');
            isValid = false;
        } else if (message.length < 10) {
            $('#message').addClass('error');
            $('#messageError').text('Message must be at least 10 characters');
            isValid = false;
        }

        // Show success or keep errors displayed
        if (isValid) {
            $('#successMsg').text('Form submitted successfully!').show();
            $('#contactForm')[0].reset();
        }
    });


    // ========== TO-DO LIST ==========
    $('#addTask').click(function () {
        var taskText = $('#taskInput').val().trim();

        if (taskText !== '') {
            var taskItem = '<li><span>' + taskText + '</span><button class="btn-delete">Delete</button></li>';
            $('#todoList').append(taskItem);
            $('#taskInput').val('');
        }
    });

    // Allow adding task with Enter key
    $('#taskInput').keypress(function (e) {
        if (e.which === 13) {
            $('#addTask').click();
        }
    });

    // Delete task (event delegation for dynamic elements)
    $('#todoList').on('click', '.btn-delete', function () {
        $(this).parent().fadeOut(300, function () {
            $(this).remove();
        });
    });


    // ========== INTERACTIVE BUTTON ==========
    $('#hoverBtn').hover(
        function () {
            // Mouse enter - change to green
            $(this).css('background-color', '#28a745');
        },
        function () {
            // Mouse leave - change back to blue
            $(this).css('background-color', '#007bff');
        }
    );

});