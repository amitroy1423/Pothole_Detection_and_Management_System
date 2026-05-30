const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const tokenBlacklistModel = require("../models/blacklist.model");


//function to register a user
async function registerUser(req, res) {
    const { username, email, password, role, region } = req.body;

    // Validate: authority must select a region
    if (role === 'authority' && !region) {
        return res.status(400).json({ message: "Region is required for authorities" });
    }

    // Validate region value if provided
    const allowedRegions = ["New Town", "Salt Lake", "Bidhannagar"];
    if (region && !allowedRegions.includes(region)) {
        return res.status(400).json({ message: "Invalid region selected" });
    }

    // Check if the user already exists
    const isUserAlreadyExist = await userModel.findOne({
        $or: [{ username: username }, { email: email }],
    });
    // if exist the return user already exist
    if (isUserAlreadyExist) {
        return res.status(409).json({ message: "user already exist" });
    }
    //Hash the password before storing it in the database
    const hash = await bcrypt.hash(password, 10);

    //Create a new user with region
    const user = await userModel.create({
        username,
        email,
        password: hash,
        role,
        region: region || null, // null for regular users who don't need a region
    });
    // Generate a JWT token for the user — include region for authority filtering
    const token = jwt.sign(
        {
            id: user._id,
            role: user.role,
            region: user.region,
        },
        process.env.JWT_SECRET, { expiresIn: "2d" }
    );

    //set the token in the cookie
    res.cookie("token", token);

    // Return the user data and token including region
    res.status(201).json({
        message: "user registered successfully",
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            region: user.region,
        },
    });
}


//function to login a user
async function loginUser(req, res) {
    const { username, email, password } = req.body;
    // Check if the user exists
    const user = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    // if user doesn't exist return error
    if (!user) {
        return res.status(401).json({ message: "invalid credentials" })
    }
    // compare the password with the hash stored in the database
    const isPasswordValid = await bcrypt.compare(password, user.password);

    // if password is invalid return error
    if (!isPasswordValid) {
        return res.status(401).json({ message: "invalid credentials" });
    }

    // Generate a JWT token — include region so authority filtering works via req.user.region
    const token = jwt.sign({
        id: user._id,
        role: user.role,
        region: user.region,
    }, process.env.JWT_SECRET, { expiresIn: "2d" });

    //set the token in the cookie
    res.cookie("token", token);

    // Return the user data and token including region
    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            region: user.region,
        }
    })

}

//function to logout a user
async function logoutUser(req, res) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (token) {
        await tokenBlacklistModel.create({ token })
    }

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })
}

module.exports = { registerUser, loginUser, logoutUser };


/*
    The Flow of registerUser function is as follows:
        1. The function receives a request to register a new user, which includes the username, email, password, and an optional role (defaulting to "user").
        2. It checks if a user with the same username or email already exists.
        3. If the user exists, it returns an error message.
        4. If the user doesn't exist, it hashes the password.
        5. It creates a new user in the database with the provided information.
        6. It generates a JWT token for the new user.
        7. It sets the token in a cookie.
        8. It returns the user data and the token in the response.

    The Flow of loginUser function is as follows:
        1. The function receives a request to log in a user, which includes the username or email and the password.
        2. It checks if a user with the provided username or email exists.
        3. If the user doesn't exist, it returns an error message.
        4. If the user exists, it compares the provided password with the hashed password stored in the database.
        5. If the password is invalid, it returns an error message.
        6. If the password is valid, it generates a JWT token for the user.
        7. It sets the token in a cookie.
        8. It returns the user data and the token in the response.

    The Flow of logoutUser function is as follows:
        1. The function receives a request to log out a user.
        2. It clears the token from the cookie.
        3. It returns the success message in the response.

*/