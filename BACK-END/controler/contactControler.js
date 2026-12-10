import Contact from "../model/contactModel.js";

// POST - Create Contact
export const createContact = async (req, res) => {
    try {
        const { name, source, date, email, phone, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Name, email and message are required.",
            });
        }

        const newContact = await Contact.create({
            name,
            source: source || "Contact Form",
            date: date || "",
            email,
            phone: phone || "",
            message,
        });

        return res.status(201).json({
            success: true,
            message: "Your inquiry has been submitted successfully!",
            contact: newContact,
        });

    } catch (error) {
        console.error("Create Contact Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to submit contact form.",
        });
    }
};


// GET - Get All Contacts
export const getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            total: contacts.length,
            contacts,
        });

    } catch (error) {
        console.error("Get Contacts Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch contacts.",
        });
    }
};


// GET - Get Single Contact By ID
export const getContactById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID.",
            });
        }

        const contact = await Contact.findById(id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found.",
            });
        }

        return res.status(200).json({
            success: true,
            contact,
        });

    } catch (error) {
        console.error("Get Contact By ID Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch contact.",
        });
    }
};


export const getMyContacts = async (req, res) => {
    try {
        const email = req.user.email;

        if (!email) {
            return res.status(401).json({
                success: false,
                message: "User email not found in token",
            });
        }

        const contacts = await Contact.find({
            email: email.toLowerCase(),
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            total: contacts.length,
            contacts,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



// PATCH - Update Contact Status (Admin Only)
export const updateContactStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Processing",
            "Completed",
            "Cancelled",
        ];


        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status.',
            });
        }

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID.",
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status.",
            });
        }

        const contact = await Contact.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact status updated successfully.",
            contact,
        });

    } catch (error) {
        console.error("Update Contact Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update contact status.",
        });
    }
};



export const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate Contact ID
        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID.",
            });
        }

        // Find and Delete Contact
        const contact = await Contact.findByIdAndDelete(id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact deleted successfully.",
            contact,
        });

    } catch (error) {
        console.error("Delete Contact Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete contact.",
        });
    }
};