const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["user", "authority"],
        required: true,
    },

    region: {
        type: String,
        enum: ["New Town", "Salt Lake", "Bidhannagar"],
        required: function() {
            return this.role === 'authority';
        }
    }

})

const userModel = mongoose.model('user',userSchema);
module.exports= userModel;