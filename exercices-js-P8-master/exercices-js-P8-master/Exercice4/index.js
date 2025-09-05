addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("myButton");
    const message = document.getElementById("message");
    message.style.display = `none`;

    button.addEventListener("click", () => {
        message.style.display = `block`;
    });
});