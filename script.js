// Bar Chart
const ctx1 = document.getElementById("barChart").getContext("2d");

new Chart(ctx1, {
    type: "bar",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
            {
                label: "CHN",
                data: [10, 20, 30, 25, 35, 40],
                backgroundColor: "#8e44ec"
            },
            {
                label: "USA",
                data: [20, 15, 25, 30, 20, 35],
                backgroundColor: "#ff6b6b"
            },
            {
                label: "UK",
                data: [15, 25, 20, 35, 30, 25],
                backgroundColor: "#36d1dc"
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: "top"
            }
        }
    }
});


// Pie Chart
const ctx2 = document.getElementById("pieChart").getContext("2d");

new Chart(ctx2, {
    type: "doughnut",
    data: {
        labels: ["Search Engines", "Direct Click", "Bookmarks Click"],
        datasets: [{
            data: [40, 35, 25],
            backgroundColor: ["#8e44ec", "#36d1dc", "#ff6b6b"]
        }]
    },
    options: {
        responsive: true,
        cutout: "60%"
    }
});
