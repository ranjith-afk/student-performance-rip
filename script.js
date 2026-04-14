const form = document.getElementById("form");
let chart;

form.addEventListener("submit", async(e) => {
    e.preventDefault();

    const hoursEl = document.getElementById("hours");
    const attendanceEl = document.getElementById("attendance");
    const previousEl = document.getElementById("previous");
    const resultEl = document.getElementById("result");

    const data = {
        hours: parseFloat(hoursEl.value),
        attendance: parseFloat(attendanceEl.value),
        previous: parseFloat(previousEl.value)
    };

    // Input validation
    if (!data.hours || !data.attendance || !data.previous ||
        data.hours < 0 || data.attendance < 0 || data.previous < 0 ||
        data.hours > 20 || data.attendance > 100 || data.previous > 100) {
        resultEl.innerText = "❌ Please enter valid values (Hours: 0-20, Attendance/Previous: 0-100)";
        resultEl.style.color = "red";
        return;
    }

    try {
        resultEl.innerText = "Predicting...";
        resultEl.style.color = "blue";

        const res = await fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (!res.ok) {
            throw new Error(`Server error: ${res.status}`);
        }

        const result = await res.json();

        resultEl.innerText = `Predicted Score: ${result.prediction}% 🎯`;
        resultEl.style.color = "green";

        drawChart(data, result.prediction);
    } catch (error) {
        console.error("Prediction error:", error);
        resultEl.innerText = "❌ Server not running? Start with 'python app.py' or check connection.";
        resultEl.style.color = "red";
    }
});

function drawChart(data, prediction) {
    const ctx = document.getElementById("chart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Study Hours", "Attendance %", "Previous Score", "Prediction"],
            datasets: [{
                label: "Student Performance",
                data: [data.hours, data.attendance, data.previous, prediction],
                backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384", "#4BC0C0"]
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
        }
    });
}