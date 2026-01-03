function checkFRQ1() {
    const code = document.getElementById("frq1").value;
    const result = document.getElementById("result1");

    if ((code.includes("for") || code.includes("while")) &&
        (code.includes("2") && code.includes("20"))) {
        result.innerText = "✅ Looks correct! You used a loop for even numbers.";
        result.style.color = "#22c55e";
    } else {
        result.innerText = "❌ Check your loop or range.";
        result.style.color = "#ef4444";
    }
}

function checkFRQ2() {
    const code = document.getElementById("frq2").value;
    const result = document.getElementById("result2");

    if (code.includes("while") && (code.includes("10") && code.includes("1"))) {
        result.innerText = "✅ Correct logic for countdown!";
        result.style.color = "#22c55e";
    } else {
        result.innerText = "❌ Make sure you use a while loop counting down.";
        result.style.color = "#ef4444";
    }
}

function checkFRQ3() {
    const code = document.getElementById("frq3").value;
    const result = document.getElementById("result3");

    if ((code.includes("for") || code.includes("while")) &&
        (code.includes("+=") || code.includes("sum"))) {
        result.innerText = "✅ Correct! You are accumulating values.";
        result.style.color = "#22c55e";
    } else {
        result.innerText = "❌ You need a loop and a running total.";
        result.style.color = "#ef4444";
    }
}
let pyodideReady = false;
let pyodide;

async function loadPyodideOnce() {
    if (!pyodideReady) {
        pyodide = await loadPyodide();
        pyodideReady = true;
    }
}

async function runCode() {
    const lang = document.getElementById("language").value;
    const code = document.getElementById("playground-code").value;
    const output = document.getElementById("playground-output");

    output.innerText = "Running...";

    if (lang === "python") {
        await loadPyodideOnce();
        try {
            const result = await pyodide.runPythonAsync(code);
            output.innerText = result ?? "Program finished.";
        } catch (err) {
            output.innerText = err;
        }
    } else {
        output.innerText =
            "⚠️ Java cannot run directly in the browser.\n" +
            "This will be supported when a backend is added.";
    }
}