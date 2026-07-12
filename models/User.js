const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
    {
        name : {
            type : String,
            required : true,
            trim : true,
        },
        email : {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true,
        },
        password : {
            type : String,
            required : true,
            minlength : 6,
        },
        role:{
            type : String,
            enum : ["customer","vendor","admin"],
            default : "customer",
        },
        bio: {
            type: String,
            default: "",
        },
        categories: {
            type: [String],
            default: [],
        },
        serviceArea: {
            type: String,
            default: "",
        },
        isApproved: {
            type: Boolean,
            default: false,
        },
        avgRating: {
            type: Number,
            default: 0,
        },
        refreshToken: {
            type: String,
            default: null,
        },
        createdAt : {
            type : Date,
            default : Date.now,
        },
    },
    {versionKey : false} 
)
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password);
};



module.exports = mongoose.model("User",userSchema);