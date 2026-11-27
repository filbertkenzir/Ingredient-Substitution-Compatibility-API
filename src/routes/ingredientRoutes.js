const express = require("express");
const router = express.Router();
const controller = require("../controllers/ingredientController");

router.get("/compatibility", controller.checkCompatibility);
router.get("/", controller.getIngredients);
router.get("/:id/substitutions", controller.getSubstitutions);
router.get("/:id", controller.getIngredientById);
router.post("/", controller.createIngredient);
router.put("/:id", controller.updateIngredient);
router.delete("/:id", controller.deleteIngredient);

module.exports = router;
