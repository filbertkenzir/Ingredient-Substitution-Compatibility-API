const mongoose = require("mongoose");

const substitutionSchema = new mongoose.Schema(
  {
    ingredientName: { type: String, required: true, trim: true },
    ratio: { type: String, default: "1:1" },
    notes: { type: String, default: "" }
  },
  { _id: false }
);

const compatibilitySchema = new mongoose.Schema(
  {
    ingredientName: { type: String, required: true, trim: true },
    score: { type: Number, min: 0, max: 100, required: true },
    reason: { type: String, default: "" }
  },
  { _id: false }
);

const ingredientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    category: {
      type: String,
      required: true,
      enum: ["Dairy", "Dairy Alternative", "Sweetener", "Flour", "Oil & Fat", "Protein", "Vegetable", "Fruit", "Spice", "Other"]
    },
    description: { type: String, default: "" },
    dietaryTags: [{ type: String, trim: true, lowercase: true }],
    allergens: [{ type: String, trim: true, lowercase: true }],
    flavorProfile: [{ type: String, trim: true, lowercase: true }],
    texture: { type: String, default: "" },
    substitutions: [substitutionSchema],
    compatibility: [compatibilitySchema]
  },
  { timestamps: true }
);

ingredientSchema.index({ name: "text", description: "text" });

module.exports = mongoose.model("Ingredient", ingredientSchema);
