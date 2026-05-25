// middleware/validation.js

const validateStudent = (req, res, next) => {
    const { name, age, email } = req.body;

    // 1. Check if Name is missing or empty
    if (!name || name.trim() === "") {
        return res.status(400).json({
            error: "Name is required and cannot be empty."
        });
    }

    // 2. Check if Age is missing or not a number
    if (!age || typeof age !== "number") {
        return res.status(400).json({
            error: "Age must be a number."
        });
    }

    // 3. Check if Email is missing or invalid format (Simple Regex)
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            error: "Please provide a valid email address."
        });
    }

    // If everything is valid, move to the controller
    next();
};

module.exports = validateStudent;