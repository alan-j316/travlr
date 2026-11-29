const mongoose = require("mongoose");
const User = require("../models/user");
const passport = require("passport");

const register = async (req, res) => {
    // Validate message to ensure that all parameters are present.
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;

    // Validation
    if (!email || !password || !name) {
        return res.status(400).json({ message: "All fields required" });
    }
    const user = new User({
        name: name, // Set user name
        email: email, // Set email address
        password: "", // Start with empty password
    });
    user.setPassword(password);
    let q;
    try {
        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(409).json({ error: "User already exists." });
        }
        q = await user.save();
    } catch (err) {
        console.log(`Error: ${err}`);

        return res
            .status(400)
            .json({ error: "An error occurred while creating the user!" });
    }
    console.log(`Register: ${q}`);
    if (!q) {
        // Database returned no data
        return res.status(404).json({ error: "User not found!" });
    } else {
        // Return new user token
        const token = user.generateJWT();
        return res.status(200).json({ token });
    }
};

const login = (req, res) => {
    // Validate message to ensure that email and password are present.
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ error: "All fields required" });
    }
    // Delegate authentication to passport module
    passport.authenticate("local", (err, user, info) => {
        if (err) {
            // Error in Authentication Process
            return res.status(404).json({ error: err });
        }
        if (user) {
            // Auth succeeded - generate JWT and return to caller
            const token = user.generateJWT();
            res.status(200).json({ token });
        } else {
            // Auth failed return error
            res.status(401).json({ error: info });
        }
    })(req, res);
};

module.exports = {
    register,
    login,
};
