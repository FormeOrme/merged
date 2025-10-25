export const Strings = {
    normalize: (s) => s?.normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
    strip: (s) => Strings.normalize(s)?.split("/")[0]?.trim().replace(/\W+/g, "_").toLowerCase(),
};

function nameParts({ name: fullName }) {
    const relevant = fullName.split(" // ")[0];
    const match = relevant.match(/^(.*?)(?:, |( of the | of | the ))(.*)/);
    if (match) {
        const [, name, link, title] = match;
        return { name: name.trim(), title: `${link ?? ""} ${title}`.trim() };
    }
    return { name: relevant.trim(), title: undefined };
}

export function titleFromCard(details) {
    if (details.length === 1) {
        return nameParts(details[0]);
    } else {
        // If one of the commanders is an enchantment
        if (details.some((d) => d.type === 8) && details.length === 2) {
            const enchantment = details.find((d) => d.type === 8);
            const creature = details.filter((d) => d !== enchantment)[0];
            return {
                name: nameParts(creature).name,
                title: enchantment.name,
            };
        } else {
            return {
                name: details.map((d) => nameParts(d).name).join(" and "),
            };
        }
    }
}
