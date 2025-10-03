// routes/contactRoutes.js
const express = require("express");
const { body } = require("express-validator");
const { createContact, getContacts, deleteContact } = require("../controllers/contactController.js");

const router = express.Router();

// POST /api/contact
router.post(
  "/",
  [
    body("name").isString().isLength({ min: 2, max: 100 }).trim().escape(),
    body("email").isEmail().normalizeEmail(),
    body("subject").isString().isLength({ min: 3, max: 150 }).trim().escape(),
    body("message").isString().isLength({ min: 5, max: 1000 }).trim().escape(),
  ],
  createContact
);

// Get all contacts (admin)
router.get("/", getContacts);

// Delete a contact by ID (admin)
router.delete("/:id", deleteContact);

module.exports = router;
