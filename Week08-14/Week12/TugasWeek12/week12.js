use ('LAB_WEEK12');

// 1. Inserting Documents: insertOne, insertMany
// a. 
db.LAB_WEEK12.insertOne({
    fullName: "Livia Junike",
    email: "livia.junike@student.umn.ac.id",
    age: 19,
    phoneNumber: "081387651024",
    registeredAt: new Date()
})

// 1a. TODO
db.LAB_WEEK12.insertOne({
    fullName : 'Raditya Indra', email : 'raditya.s@student.umn.ac.id', age : 19, phoneNumber : '085171241706', registeredAt : new Date()})
    
db.LAB_WEEK12.insertOne({    
    fullName : 'Jenseng Huang', email : 'jensen.nvidia@student.umn.ac.id', age : 21, phoneNumber : '085123456789', registeredAt : new Date()})


db.LAB_WEEK12.find()

// b
db.LAB_WEEK12.insertMany([
    {
        fullName: "Budi Santoso",
        email: "budi.santoso@example.com",
        age: 34,
        phoneNumber: "081122334455",
        registeredAt: new Date()
    },
    {
        fullName: "Citra Lestari",
        email: "citra.lestari@example.com",
        age: 25,
        phoneNumber: "085566778899",
        registeredAt: new Date()
    }
])

// 1b. TODO
db.LAB_WEEK12.insertMany([
    {
        fullName: "Raffi Sigit",
        email: "raffi.sigit@example.com",
        age: 20,
        phoneNumber: "081111111111",
        registeredAt: new Date()
    },
    {
        fullName: "Faruq Albar",
        email: "faruq.albar@example.com",
        age: 22,
        phoneNumber: "081222222222",
        registeredAt: new Date()
    },
    {
        fullName: "Haikal Wibowo",
        email: "haikal.wibowo@example.com",
        age: 19,
        phoneNumber: "081333333333",
        registeredAt: new Date()
    }
])

// 2. Updating Document: updateOne
db.LAB_WEEK12.updateOne(
    { fullName: "Livia Junike" },
    { "$set": { age: 20 } }
)

// 2. TODO
db.LAB_WEEK12.updateOne(
    {fullName: "Raffi Sigit" },
    {"$set": {age: 19}}
)

db.LAB_WEEK12.updateOne(
    {fullName: "Haikal Wibowo" },
    {"$set": {age: 20}}
)

db.LAB_WEEK12.replaceOne(
    {fullName: "Faruq Albar"},
    {
        fullName: "Faruq Albar",
        email: "faruq.albar@student.umn.ac.id",
        age: 22,
        phoneNumber: '081222222222',
        registeredAt: ISODate('2026-11-27T02:19:35.223Z')
    }
)

// 3. Removing Document: drop
db.LAB_WEEK12.find()

var database = db.LAB_WEEK12
database.deleteOne({ fullName: "Citra Lestari" })
database.find()

//3. TODO
db.LAB_WEEK12.drop() // DROP DATABASE
db.LAB_WEEK12.find()

db.LAB_WEEK12.deleteMany({
    fullName: { $in: ["Haikal Wibowo", "Jenseng Huang", "Raffi Sigit"] }
})
db.LAB_WEEK12.find()

//4. Upsert 
db.LAB_WEEK12.insertOne({
    fullName: "Harry Potter",
    email: "harry.potter@student.umn.ac.id",
    age: 23,
    phoneNumber: "089611112222",
    registeredAt: new Date()
})

//4. TODO
db.LAB_WEEK12.updateOne(
    { email: "harry.potter@student.umn.ac.id" },
    {
        $set: { phoneNumber: "089699998888", displayName: "potter" },
        $setOnInsert: { fullName: "Harry Potter", age: 23, registeredAt: new Date() }
    },
    { upsert: true }
)

db.LAB_WEEK12.updateOne(
    { email: "uzumaki.naruto@student.umn.ac.id" },
    {
        $set: { phoneNumber: "089655554444", displayName: "naruto" },
        $setOnInsert: { fullName: "Uzumaki Naruto", age: 18, registeredAt: new Date() }
    },
    { upsert: true }
)

db.LAB_WEEK12.find()

//5. Updating Multiple Document: updateMany 
db.LAB_WEEK12.updateMany(
    { role: { $exists: false } },
    { $set: { role: "user" } }
)

//5. TODO
db.LAB_WEEK12.updateMany(
    { age: { $gte: 21 } },
    { $set: { isOverLegalAge: "Yes" } }
)

db.LAB_WEEK12.updateMany(
    { age: { $lt: 21 } },
    { $set: { isOverLegalAge: "No" } }
)

//6. Embedding for Locality, Atomicity, and Isolation
db.LAB_WEEK12.updateOne( //one to one
    { email: "harry.potter@student.umn.ac.id" },
    { $set: { address: { street: "Jl. Scientia Boulevard", cityOrRegency: "Tangerang", zipCode: "15810" } } }
)

db.LAB_WEEK12.updateOne( //one to few
    { email: "harry.potter@student.umn.ac.id" },
    {
        $unset: { address: "" },
        $push: {
            addresses: {
                $each: [
                    { street: "Jl. Scientia Boulevard", cityOrRegency: "Tangerang", zipCode: "15810", type: "work" },
                    { street: "Jl. Benteng Makasar", cityOrRegency: "Tangerang", zipCode: "15111", type: "home" }
                ]
            }
        }
    }
)

db.LAB_WEEK12.bulkWrite([
    {
        updateOne: {
            filter: { email: "harry.potter@student.umn.ac.id" },
            update: {
                $addToSet: {
                    likedPosts: {
                        $each: [
                            { postId: "P001", caption: "Discover, Develop, Dominate!", postedBy: "faruq.a", postedAt: new Date("2025-08-12") },
                            { postId: "P105", caption: "Explore Tomorrow, Create Today!", postedBy: "haikal.w", postedAt: new Date("2025-11-05") }
                        ]
                    }
                }
            }
        }
    },
    {
        updateOne: {
            filter: { email: "haikal.wibowo@example.com" },
            update: {
                $addToSet: {
                    likedPosts: { postId: "P001", caption: "Discover, Develop, Dominate!", postedBy: "faruq.a", postedAt: new Date("2025-08-12") }
                }
            }
        }
    }
])

db.LAB_WEEK12.find({ "likedPosts.postId": "P105" }).pretty()

db.LAB_WEEK12.updateMany(
    { "likedPosts.postId": "P105" },
    { $set: { "likedPosts.$[element].caption": "Bringing Your Tech Experience 2025" } },
    { arrayFilters: [{ "element.postId": "P105" }] }
)

//6.TODO
db.LAB_WEEK12.updateOne(
    { email: "faruq.albar@student.umn.ac.id" },
    { $set: { displayName: "faruq.a", posts: [
        { postId: "P001", caption: "Discover, Develop, Dominate!", postedBy: "faruq.a", postedAt: new Date("2025-08-12") }
    ] } }
)

db.LAB_WEEK12.updateOne(
    { email: "haikal.wibowo@example.com" },
    { $set: { displayName: "haikal.w", posts: [
        { postId: "P105", caption: "Bringing Your Tech Experience 2025", postedBy: "haikal.w", postedAt: new Date("2025-11-05") },
        { postId: "P895", caption: "Registration Is Now Open!", postedBy: "haikal.w", postedAt: new Date("2025-11-05") }
    ] } }
)

db.LAB_WEEK12.updateOne(
    { email: "harry.potter@student.umn.ac.id" },
    { $set: { posts: [
        { postId: "P189", caption: "Hello world", postedBy: "harryp", postedAt: new Date("2025-09-18") }
    ] } }
)

db.LAB_WEEK12.find(
    { posts: { $exists: true } },
    { _id: 1, email: 1, displayName: 1, fullName: 1, likedPosts: 1, posts: 1 }
)

// 7. Referencing for Flexibility
db.LAB_WEEK12.aggregate([
    { $unwind: "$posts" },
    { $project: { _id: "$posts.postId", caption: "$posts.caption", postedBy: "$_id", postedAt: "$posts.postedAt" } },
    { $merge: { into: "posts", whenMatched: "replace", whenNotMatched: "insert" } }
])

db.LAB_WEEK12.updateMany({ posts: { $exists: 1 } }, { $unset: { posts: "" } })

db.posts.find().pretty()

db.posts.aggregate([
    { $lookup: { from: "LAB_WEEK12", localField: "postedBy", foreignField: "_id", as: "author" } },
    { $unwind: "$author" },
    { $project: { _id: 0, caption: 1, authorDisplayName: "$author.displayName" } }
])

//7. TODO
var faruq = db.LAB_WEEK12.findOne({ fullName: "Faruq Albar" })._id
var harry = db.LAB_WEEK12.findOne({ fullName: "Harry Potter" })._id
var naruto = db.LAB_WEEK12.findOne({ fullName: "Uzumaki Naruto" })._id

db.comments.insertMany([
    { postId: "P105", userId: harry,  comment: "Keren banget!", commentedAt: new Date() },
    { postId: "P105", userId: faruq,  comment: "Ditunggu ya!",  commentedAt: new Date() },
    { postId: "P001", userId: naruto, comment: "Mantap!",       commentedAt: new Date() },
    { postId: "P001", userId: harry,  comment: "Menyala!",      commentedAt: new Date() }
])

db.comments.find().pretty()










