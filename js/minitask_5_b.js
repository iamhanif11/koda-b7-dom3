const dailyExpense=[
    {time: "Monday", count:10000},
    {time: "Tuesday", count:20000},
    {time: "Wednesday", count:30000},
    {time: "Thursday", count:40000},
    {time: "Friday", count:20000},
    {time: "Saturday", count:30000},
    {time: "Sunday", count:50000}
];

const monthlyExpense =[
    {time: "January", count:700000},
    {time: "February", count:500000},
    {time: "March", count:400000},
    {time: "April", count:300000},
    {time: "May", count:800000},
    {time: "June", count:500000},
    {time: "July", count:400000},
    {time: "August", count:500000},
    {time: "September", count:600000},
    {time: "October", count:300000},
    {time: "November", count:500000},
    {time: "December", count:900000},
]

const yearlyExpense=[
    {time: 2020, count:5000000},
    {time: 2021, count:4000000},
    {time: 2022, count:6000000},
    {time: 2023, count:3000000},
    {time: 2024, count:7000000}
]

const chart = document.getElementById('myChart')
let isChart

const chartDisplay = (data, time) => {
    return new Chart(chart, {
        type: "bar",
        data: {
            labels: data.map((row) => row.time),
            datasets:[
                {
                    label: `myChart by ${time}`,
                    data: data.map((row) => row.count),
                    backgroundColor: 'Blue'
                },
            ],        
        },
    });
};

const renderChart = (data, time) => {
    if(isChart){
        isChart.destroy();
    }
    isChart = chartDisplay(data,time);
}

renderChart(dailyExpense, "Harian")

const input = document.getElementById('expenseFilter')

input.addEventListener('change', (e) => {
    const value = e.target.value;
    if (value === "daily"){
        renderChart(dailyExpense, "Harian")
    } else if (value === "monthly"){
        renderChart(monthlyExpense, "Bulanan")
    } else if (value === "yearly") {
        renderChart(yearlyExpense, "Tahunan")
    }
});

renderChart(dailyExpense, "Harian");
