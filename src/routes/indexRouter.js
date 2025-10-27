import express from "express";
import IndexController from "../controllers/indexController.js";
import {
    groupCardsIntoSections,
    prepareCommanders,
    prepareColorsWithCounts,
} from "../utils/card-grouping.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = express.Router();

router.get(
    "/",
    asyncHandler(async (req, res) => {
        const { count, list, cards, deckCounts } = await IndexController.getData();
        const sections = groupCardsIntoSections(cards);
        const commanders = prepareCommanders(list, count);
        const colors = prepareColorsWithCounts(deckCounts);

        res.render("index", {
            title: "MTG Dashboard",
            commanders,
            sections,
            colors,
        });
    }),
);

export default router;
