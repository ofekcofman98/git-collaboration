async function getMessage() {
    try {
        const response = await fetch("/message");
        const message = await response.text();

        document.getElementById("message").textContent = message;
    }
    catch (error) {
        console.error(error);
    }
}

getMessage();