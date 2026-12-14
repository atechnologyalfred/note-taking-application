import { Schema, model } from 'mongoose';
const userSchema = new Schema({
    firstname: {
        type: "string",
        required: true,
        trim: true,
    },
    lastname: {
        type: "string",
        required: true,
        trim: true
    },
    email: {
        type: "string",
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: "string",
        minlength: 3,
        required: true
    },
    role: {
        type: "string",
        required: true,
        enum: ["admin", "user"],
        default: "user"
    }
},
    {
        timestamps: true
    }
)
export const User = model("User", userSchema);