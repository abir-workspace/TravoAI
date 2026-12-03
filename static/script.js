async function sendMessage() {
    const input = document.getElementById("userInput");
    const sendButton = document.getElementById("sendBtn");
    const buttonText = document.getElementById("btnText");
    const loader = document.getElementById("btnLoader");
    const errorBox = document.getElementById("errorBox");
    const resultSection = document.getElementById("resultSection");

    const message = input.value.trim();
    errorBox.textContent = "";
    errorBox.classList.add("hidden");

    if (!message) {
        errorBox.textContent = "Enter a travel request before generating a plan.";
        errorBox.classList.remove("hidden");
        input.focus();
        return;
    }

    sendButton.disabled = true;
    buttonText.textContent = "Generating...";
    loader.classList.remove("hidden");

    try {
        const response = await fetch("/api/travel", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });
        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.error || `Request failed (${response.status}).`);
        }

        const resultBox = document.getElementById("resultBox");
        const answer = String(data.answer || "The planner returned an empty response.");

        if (window.marked && typeof window.marked.parse === "function") {
            resultBox.innerHTML = window.marked.parse(answer);
        } else {
            resultBox.textContent = answer;
        }

        document.getElementById("threadInfo").textContent =
            `Thread ID: ${data.thread_id || "-"}`;
        resultSection.classList.remove("hidden");
        resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
        errorBox.textContent = error.message || "Unable to generate a travel plan.";
        errorBox.classList.remove("hidden");
    } finally {
        sendButton.disabled = false;
        buttonText.textContent = "Generate Plan";
        loader.classList.add("hidden");
    }
}

function setPrompt(prompt) {
    const input = document.getElementById("userInput");
    input.value = prompt;
    input.focus();
}

async function copyResult() {
    const result = document.getElementById("resultBox").innerText;

    try {
        await navigator.clipboard.writeText(result);
    } catch (error) {
        const errorBox = document.getElementById("errorBox");
        errorBox.textContent = "Could not copy the plan. Check your browser clipboard permissions.";
        errorBox.classList.remove("hidden");
    }
}

function downloadPDF() {
    if (typeof window.html2pdf !== "function") {
        const errorBox = document.getElementById("errorBox");
        errorBox.textContent = "PDF export is unavailable. Check your internet connection and try again.";
        errorBox.classList.remove("hidden");
        return;
    }

    window.html2pdf()
        .set({
            margin: 10,
            filename: "travo-ai-travel-plan.pdf",
            html2canvas: { scale: 2 },
            jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
        })
        .from(document.getElementById("pdfContent"))
        .save();
}