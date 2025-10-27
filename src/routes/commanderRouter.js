import express from "express";
import CommanderController from "../controllers/commanderController.js";
import {
    groupCardsIntoSections,
    prepareCommanders,
    prepareColorsWithCounts,
} from "../utils/card-grouping.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = express.Router();

router.get(
    "/:name",
    asyncHandler(async (req, res) => {
        const { name: deckCommanders } = req.params;

        const { list, cards, deckCounts } = await CommanderController.getDataForCommanderName(
            deckCommanders,
        );

        const count = list.map((cmd) => ({ ...cmd, commander_name: cmd.card_id }));

        const sections = groupCardsIntoSections(cards);
        const commanders = prepareCommanders(list, count);
        const colors = prepareColorsWithCounts(deckCounts);

        res.render("commanders", { sections, commanders, colors });
    }),
);

export default router;
