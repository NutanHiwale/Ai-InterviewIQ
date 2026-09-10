import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    technicalScore: {
        type: Number,
        min: 0,
        max: 10,
        required: true
    },

    communicationScore: {
        type: Number,
        min: 0,
        max: 5,
        required: true
    },

    stack: {
        type: String,
        required: true
    },

    difficultyLevel: {
        type: String,
        required: true
    },

    weakAreas: [
        {
            type: String
        }
    ],

    strongAreas: [
        {
            type: String
        }
    ],

    feedback: {
        type: String,
        required: true
    },

    roadMap: {
        day1: String,
        day2: String,
        day3: String,
        day4: String,
        day5: String,
        day6: String,
        day7: String
    },

    conversation: [
        {
            role: {
                type: String
            },
            content: {
                type: String
            }
        }
    ],

    startedAt: {
        type: Date
    },

    endedAt: {
        type: Date
    }
});

export const Interview = mongoose.model("Interview", interviewSchema);