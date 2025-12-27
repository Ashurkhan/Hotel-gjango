
// your_script.js

// Функция для добавления эффектов при наведении на элемент
$(document).ready(function () {
    $(".item").hover(
        function () {
            $(this).addClass("hover-effect");
        },
        function () {
            $(this).removeClass("hover-effect");
        }
    );
});
