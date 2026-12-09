// use tutorial13;

// Bagian A: Basic Queries
db.students_a.drop();
db.students_a.insertMany([
    { name: "Annisa", age: 21, major: "Informatics", gpa: 3.8 },
    { name: "Rafi", age: 23, major: "Informatics", gpa: 3.2 },
    { name: "Dewi", age: 22, major: "Information Systems", gpa: 3.6 },
    { name: "Bima", age: 20, major: "Design", gpa: 2.9 },
    { name: "Siti", age: 21, major: "Informatics", gpa: 3.9 }
]);

db.students_a.find({});
db.students_a.find({ major: "Informatics" });
db.students_a.find({ major: "Informatics", gpa: { $gte: 3.5 } }, { name: 1, gpa: 1, _id: 0 });


// Bagian B: Query Operators
db.students_b.drop();
db.students_b.insertMany([
    { _id: 1, name: "Annisa", student_id: 1001, age: 21, major: "Informatics", gpa: 3.8, semester: "Ganjil 2024", city: "Tangerang" },
    { _id: 2, name: "Rafi", student_id: 1002, age: 23, major: "Information Systems", gpa: 3.4, semester: "Ganjil 2024", city: "Jakarta" },
    { _id: 3, name: "Dewi", student_id: 1003, age: 20, major: "Design", gpa: 3.1, semester: "Ganjil 2024", city: "Bandung" },
    { _id: 4, name: "Siti", student_id: 1004, age: 22, major: "Informatics", gpa: 3.9, semester: "Genap 2024", city: "Tangerang" },
    { _id: 5, name: "Bima", student_id: 1005, age: 24, major: "Informatics", gpa: 2.8, semester: "Genap 2024", city: "Jakarta" }
]);

db.students_b.find({ city: { $in: ["Jakarta", "Bandung"] } });
db.students_b.find({ $or: [{ major: "Design" }, { gpa: { $lt: 3.0 } }] });
db.students_b.find({ name: { $regex: /^A/i } });
db.students_b.find(
    {
        major: "Informatics",
        semester: "Ganjil 2024",
        gpa: { $gte: 3.5 },
        city: { $ne: "Bandung" }
    },
    { name: 1, major: 1, gpa: 1, city: 1, _id: 0 }
);


// Bagian C: Embedded Documents & Arrays
db.students_c.drop();
db.students_c.insertMany([
    {
        name: "Annisa",
        major: "Informatics",
        address: { city: "Tangerang", zip: 15111 },
        courses: [
        { code: "DB301", name: "Database Systems", score: 85 },
        { code: "ALGO", name: "Algorithms", score: 90 }
        ]
    },
    {
        name: "Rafi",
        major: "Information Systems",
        address: { city: "Jakarta", zip: 10110 },
        courses: [
        { code: "DB301", name: "Database Systems", score: 70 },
        { code: "HCI", name: "Human-Computer Interaction", score: 88 }
        ]
    },
    {
        name: "Siti",
        major: "Informatics",
        address: { city: "Tangerang", zip: 15222 },
        courses: [
        { code: "DB301", name: "Database Systems", score: 92 },
        { code: "SE", name: "Software Engineering", score: 84 }
        ]
    }
]);

db.students_c.find({ "address.city": "Tangerang" });
db.students_c.find({
    major: "Informatics",
    "address.city": "Tangerang",
    courses: {
        $elemMatch: {
        code: "DB301",
        score: { $gte: 80 }
        }
    }
});


// Bagian D: Indexing
db.students_d.drop();
db.students_d.insertMany([
    { student_id: 1001, name: "Annisa", major: "Informatics", gpa: 3.8, year: 2022 },
    { student_id: 1002, name: "Rafi", major: "Informatics", gpa: 3.6, year: 2021 },
    { student_id: 1003, name: "Dewi", major: "Design", gpa: 3.7, year: 2022 },
    { student_id: 1004, name: "Siti", major: "Informatics", gpa: 3.9, year: 2023 },
    { student_id: 1005, name: "Bima", major: "Information Systems", gpa: 3.4, year: 2022 }
]);

db.students_d.createIndex({ name: 1 });
db.students_d.createIndex({ major: 1, gpa: -1, year: 1 });
db.students_d.createIndex({ student_id: 1 }, { unique: true });
db.students_d.getIndexes();

db.students_d.find({
    major: "Informatics",
    gpa: { $gte: 3.5 }
}).sort({ gpa: -1 });


// Bagian E: Aggregation & Pipelines
db.students_e.drop();
db.students_e.insertMany([
    {
        name: "Annisa",
        major: "Informatics",
        gpa: 3.8,
        courses: [
        { code: "DB301", name: "Database Systems", score: 85 },
        { code: "ALGO", name: "Algorithms", score: 90 }
        ]
    },
    {
        name: "Rafi",
        major: "Informatics",
        gpa: 3.5,
        courses: [
        { code: "DB301", name: "Database Systems", score: 70 },
        { code: "HCI", name: "Human-Computer Interaction", score: 88 }
        ]
    },
    {
        name: "Siti",
        major: "Design",
        gpa: 3.6,
        courses: [
        { code: "DRAW", name: "Drawing Basics", score: 92 }
        ]
    }
]);

db.students_e.aggregate([
    { $unwind: "$courses" },
    {
        $group: {
        _id: "$courses.name",
        avg_score: { $avg: "$courses.score" },
        total_students: { $sum: 1 }
        }
    },
    { $sort: { avg_score: -1 } }
]);