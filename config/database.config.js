/**
 * Database query configuration
 * This file contains filtering and selection criteria for deck queries
 */

/**
 * List of deck IDs to exclude from queries
 * Add problematic or test decks here
 */
export const EXCLUDED_DECKS = [686777, 714327, 691341];

/**
 * Tournament levels to include in queries
 * Options: Professional, Major, Competitive, Regular
 * Only the first letter is used for matching
 */
export const TOURNAMENT_LEVELS = ["Professional", "Major", "Competitive", "Regular"].map(
    (level) => level[0],
);

/**
 * Event name patterns to exclude
 * Use SQL LIKE patterns (% for wildcard)
 */
export const EXCLUDE_PLACEHOLDERS = ["%Rareless%"];

/**
 * Start date for filtering events (YYYY-MM-DD)
 * Only events on or after this date will be included
 */
export const DATE_FROM = "2025-09-19";
