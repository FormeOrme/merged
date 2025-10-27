import CommanderQueries from "../queries/CommanderQueries.js";
import CardQueries from "../queries/CardQueries.js";
import { getColorNumber } from "../utils/bitmask.js";

export default class ColorIdentityController {
    static async getDataForColorIdentity(colorIdentity) {
        try {
            const colorNumber = getColorNumber(colorIdentity);
            const [count, list, cards, deckCounts] = await Promise.all([
                CommanderQueries.getCommanderCountByColor(colorNumber),
                CommanderQueries.getCommandersByColor(colorNumber),
                CardQueries.getCardsByCommanderColor(colorNumber, 9 * 3),
                CommanderQueries.getDeckCountsByColor(),
            ]);
            return { list, count, cards, deckCounts };
        } catch (error) {
            console.error(`Error fetching data for color identity ${colorIdentity}:`, error);
            throw error;
        }
    }
}
