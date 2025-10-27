import CardQueries from "../queries/CardQueries.js";
import CommanderQueries from "../queries/CommanderQueries.js";

export default class CommanderController {
    static async getDataForCommanderName(name) {
        try {
            const [count, list, cards, deckCounts] = await Promise.all([
                CommanderQueries.getCommanderCountByName(name),
                CommanderQueries.getCommandersByName(name),
                CardQueries.getCardSinergyByCommanderNameExcluding(name, 9 * 3),
                CommanderQueries.getDeckCountsByColor(),
            ]);
            return { count, list, cards, deckCounts };
        } catch (error) {
            console.error(`Error fetching data for commander ${name}:`, error);
            throw error;
        }
    }
}
