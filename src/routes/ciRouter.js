import express from "express";
import ColorIdentityController from "../controllers/colorIdentityController.js";
import { getIdentityName } from "../utils/color.js";
import {
    groupCardsIntoSections,
    prepareCommanders,
    prepareColorsWithCounts,
} from "../utils/card-grouping.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = express.Router();

router.get(
    "/:ci",
    asyncHandler(async (req, res) => {
        const { ci } = req.params;

        if (!isValid(ci)) {
            const error = new Error("Invalid color identity");
            error.statusCode = 400;
            throw error;
        }

        const { list, count, cards, deckCounts } =
            await ColorIdentityController.getDataForColorIdentity(ci);

        const commanders = prepareCommanders(list, count);
        const sections = groupCardsIntoSections(cards);
        const colors = prepareColorsWithCounts(deckCounts);

        res.render("ci", {
            identity: getIdentityName(ci),
            commanders,
            sections,
            selectedCode: ci.toUpperCase(),
            colors,
        });
    }),
);

function isValid(ci) {
    const color = ci.toUpperCase();
    if (color === "C") return true;
    return /^[WUBRG]+$/.test(color);
}

export default router;
