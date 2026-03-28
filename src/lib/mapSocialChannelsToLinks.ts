export const mapSocialChannelsToLinks = (socialChannels: Record<string, { id: number; url: string }[]>) => {
    return Object.entries(socialChannels).flatMap(([platform, items]) =>
        items.map((item) => ({
            linkId: item.id,
            platform,
            url: item.url,
        }))
    );
};