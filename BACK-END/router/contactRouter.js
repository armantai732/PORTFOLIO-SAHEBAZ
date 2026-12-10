
import express from "express";

import {
    createContact,
    deleteContact,
    getAllContacts,
    getContactById,
    getMyContacts,
    updateContactStatus,
} from "../controler/contactControler.js";

import {
    verifyToken,
    verifyAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public contact form
router.post("/", createContact);

// Logged-in user's contacts
router.get("/my", verifyToken, getMyContacts);

// Admin routes
router.get("/", verifyToken, verifyAdmin, getAllContacts);

router.patch(
    "/:id/status",
    verifyToken,
    verifyAdmin,
    updateContactStatus
);

router.get("/:id", verifyToken, verifyAdmin, getContactById);


router.delete("/:id", verifyToken, deleteContact);

export default router;
