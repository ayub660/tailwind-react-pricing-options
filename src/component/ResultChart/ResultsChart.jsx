import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
    {
        "id": 1,
        "name": "Ayaan",
        "physics": 92,
        "chemistry": 88,
        "math": 95
    },
    {
        "id": 2,
        "name": "Riya",
        "physics": 85,
        "chemistry": 90,
        "math": 82
    },
    {
        "id": 3,
        "name": "Tanvir",
        "physics": 78,
        "chemistry": 76,
        "math": 80
    },
    {
        "id": 4,
        "name": "Sneha",
        "physics": 88,
        "chemistry": 92,
        "math": 89
    },
    {
        "id": 5,
        "name": "Arjun",
        "physics": 74,
        "chemistry": 69,
        "math": 72
    },
    {
        "id": 6,
        "name": "Zara",
        "physics": 95,
        "chemistry": 93,
        "math": 97
    },
    {
        "id": 7,
        "name": "Kabir",
        "physics": 69,
        "chemistry": 72,
        "math": 70
    },
    {
        "id": 8,
        "name": "Meera",
        "physics": 81,
        "chemistry": 85,
        "math": 84
    },
    {
        "id": 9,
        "name": "Sohail",
        "physics": 90,
        "chemistry": 89,
        "math": 91
    },
    {
        "id": 10,
        "name": "Diya",
        "physics": 87,
        "chemistry": 86,
        "math": 88
    }
]


const ResultsChart = () => {
    return (
        <div >
            <LineChart width={800} height={500} data={resultData}>
                <XAxis datakey="name"></XAxis>
                <YAxis></YAxis>
                <Line datakey="math"></Line>
                <Line datakey={'math'} stroke='red'></Line>

            </LineChart>

        </div>
    );
};

export default ResultsChart;
