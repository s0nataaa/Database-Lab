use ('LAB_WEEK12');

//cari yang legal age
db.LAB_WEEK12.find({ isOverLegalAge: "Yes" }).pretty()

//cari yang under age
db.LAB_WEEK12.insertOne({
    fullname : "Lamine Yamal",
    email : "lamine.y@student.umn.ac.id",
    age : 15,
    registeredAt: new Date()
})

db.LAB_WEEK12.updateMany(
    { age: { $lt: 16 } },
    { $set: { isUnderAge: "Yes" } }
)

db.LAB_WEEK12.find({ isUnderAge: "Yes" }).pretty()


// Show the comment and fullName
db.comments.aggregate([
    {
        $lookup: {
            from: "LAB_WEEK12",
            localField: "userId",
            foreignField: "_id",
            as: "owner"
        }
    },
    
    {
        $project: {
            _id: 0,
            postId: 1,
            comment: 1,
            owner: "$owner.displayName",
            ownerFullName: "$owner.fullName"
        }
    }
])


/* --------------------------------------------------------------------------- */

use ("ecommerce_lab13");

db.products.find(
    {tags: "tech"} 
).pretty()

db.products.find({
    $or : [
        {tags: "tech"},
        {tags: "device"}
    ]
})




