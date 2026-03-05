const fs = require('fs');
const path = require('path');

const talks = [
    {
        title: "The Future of JavaScript Frameworks",
        speakers: ["Jane Doe"],
        categories: ["JavaScript", "Web Development", "Frontend"],
        description: "A deep dive into the latest trends and future directions of popular JavaScript frameworks."
    },
    {
        title: "Building Scalable APIs with Node.js",
        speakers: ["John Smith"],
        categories: ["Node.js", "API", "Backend"],
        description: "Learn how to design and build APIs that can handle millions of requests."
    },
    {
        title: "State of Machine Learning in 2026",
        speakers: ["Ada Lovelace", "Alan Turing"],
        categories: ["Machine Learning", "AI", "Data Science"],
        description: "An overview of the latest advancements in machine learning and artificial intelligence."
    },
    {
        title: "Cybersecurity in a Quantum World",
        speakers: ["Grace Hopper"],
        categories: ["Cybersecurity", "Quantum Computing"],
        description: "Exploring the challenges and opportunities in cybersecurity with the advent of quantum computing."
    },
    {
        title: "The Art of UI/UX Design",
        speakers: ["Steve Jobs"],
        categories: ["UI/UX", "Design", "Frontend"],
        description: "Principles and practices for creating beautiful, intuitive, and user-friendly interfaces."
    },
    {
        title: "DevOps for Modern Applications",
        speakers: ["Linus Torvalds"],
        categories: ["DevOps", "CI/CD", "Cloud"],
        description: "Best practices for building, testing, and deploying modern applications using DevOps principles."
    }
];

const schedule = [];
let currentTime = new Date();
currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

function addMinutes(date, minutes) {
    return new Date(date.getTime() + minutes * 60000);
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

talks.forEach((talk, index) => {
    const startTime = new Date(currentTime);
    const endTime = addMinutes(startTime, 60);

    schedule.push({
        type: 'talk',
        startTime: formatTime(startTime),
        endTime: formatTime(endTime),
        ...talk
    });

    currentTime = endTime;

    if (index === 2) { // Lunch break after the 3rd talk
        const lunchStartTime = new Date(currentTime);
        const lunchEndTime = addMinutes(lunchStartTime, 60);
        schedule.push({
            type: 'break',
            title: 'Lunch Break',
            startTime: formatTime(lunchStartTime),
            endTime: formatTime(lunchEndTime)
        });
        currentTime = lunchEndTime;
    } else if (index < talks.length - 1) { // 10-minute break between other talks
        const breakStartTime = new Date(currentTime);
        const breakEndTime = addMinutes(breakStartTime, 10);
        schedule.push({
            type: 'break',
            title: 'Coffee Break',
            startTime: formatTime(breakStartTime),
            endTime: formatTime(breakEndTime)
        });
        currentTime = breakEndTime;
    }
});

const data = JSON.stringify(schedule, null, 2);
const outputPath = path.join(__dirname, 'public', 'talks.json');
fs.writeFileSync(outputPath, data);

console.log('Talk data generated successfully at public/talks.json');
