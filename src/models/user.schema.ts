import { model, Schema } from "mongoose";
interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    status: boolean;
}
const userSchema = new Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    }
})

export const User = model<IUser>("User", userSchema);