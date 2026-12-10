import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        source: {
            type: String,
            required: true,
            enum: [
                "Contact Form",
                "Hire Me • Studio Pro",
                "Hire Me • Creator Cut",
                "Hire Me • Cinema Signature",
            ],
            default: "Contact Form",
        },

        date: {
            type: String,
            default: "",
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },

        phone: {
            type: String,
            trim: true,
            default: "",
        },

        message: {
            type: String,
            required: true,
            trim: true,
        },

        status: {
            type: String,
            enum: ["Pending", "Processing", "Completed", "Cancelled"],
            default: "Pending",
        },
    },
    {
        timestamps: true,
    }
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;