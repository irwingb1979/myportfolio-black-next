export const navLinks = [
    {
        id: "home",
        title: "Home",
    },
    {
        id: "work",
        title: "Work",
        featured: true,
    },
    {
        id: "coding",
        title: "Coding",
    },
    {
        id: "blog",
        title: "Blog",
    }
]

// // Getting JSON from WP
export const WP_URL = "https://irwinborjas.com/"

function getWPApiUrl(endpoint) {
    return `${WP_URL}wp-json/wp/v2/${endpoint}`;
}

export const WP_API_ENDPOINTS = {
    POSTS: getWPApiUrl("posts"),
    PAGES: getWPApiUrl("pages"),
    CATEGORIES: getWPApiUrl("categories"),
    TAGS: getWPApiUrl("tags"),
    MEDIA: getWPApiUrl("media"),
    USERS: getWPApiUrl("users"),
    PORTFOLIO: getWPApiUrl("portfolio?_embed"),
};

export async function getPortfolioItems() {
    const res = await fetch(WP_API_ENDPOINTS.PORTFOLIO, {
        next: { revalidate: 86000 }, // Revalidate every 24 hours
    });

    if (!res.ok) {
        throw new Error('Failed to fetch portfolio data');
    }

    return res.json();
}