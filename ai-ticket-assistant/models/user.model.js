import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password:{
        type: String,
        required: true,
    },
    role:{
        type:String,
        default: "user",
        enum:["user", "moderator", "admin"]
    },
    skills:{
        type: [String],
        default:[]
    },
    createdAt:{
        type: Date,
        default: Date.now
    }
});

userSchema.pre("save", async function(next) {
    if(!this.isModified(this.password)) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.methods.comparePassword = async function(candidate) {
    return await bcrypt.compare(candidate, this.password);
};

export const User = mongoose.model('User', userSchema);