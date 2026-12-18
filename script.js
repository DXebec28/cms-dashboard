// Sample content for first-time visitors
const cafeImage = "https://dxebec28.github.io/le-cafe/Image/kai-weekend-cafe.png";

function createSamplePosts() {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;

    return [
        {
            title: "Weekend menu at Le Café",
            category: "Page",
            status: "Published",
            body: "Start with an egg sandwich and an iced coffee, or share a strawberry waffle over two matcha lattes.",
            image: cafeImage,
            updated: now
        },
        {
            title: "Matcha Latte",
            category: "Product",
            status: "Published",
            body: "We whisk the matcha to order and pour it over cold milk. ¥550 a glass.",
            image: "",
            updated: now - day
        },
        {
            title: "A second batch of strawberry waffles",
            category: "Announcement",
            status: "Draft",
            body: "We sold out before noon last Saturday. This weekend, we'll have another batch ready at 2 pm.",
            image: "",
            updated: now - 2 * day
        },
        {
            title: "Why we brew our iced coffee overnight",
            category: "Blog",
            status: "Published",
            body: "Our first job on Friday evening is to grind the beans for Saturday morning. A slow, cold brew keeps the coffee smooth even as the ice melts.",
            image: "",
            updated: now - 3 * day
        }
    ];
}

// Load saved content
try {
    let data = localStorage.getItem(storageKey);

    if (data === null) {
        data = JSON.stringify(createSamplePosts());
        localStorage.setItem(storageKey, data);
    }

    const items = JSON.parse(data);

    const valid = Array.isArray(items) && items.every(post =>
        post
        && typeof post.title === "string"
        && typeof post.body === "string"
        && typeof post.category === "string"
        && Number.isFinite(post.updated)
        && ["Draft", "Published"].includes(post.status)
        && typeof post.image === "string"
        && (
            !post.image
            || post.image === cafeImage
            || /^data:image\/(jpeg|png|webp);base64,/.test(post.image)
        )
    );

    if (!valid) {
        throw new Error("Invalid content");
    }

    savedData = data;
    posts = items;

    renderDashboard();
} catch {
    saveButton.disabled = true;
    imageInput.disabled = true;

    get("empty-content").textContent = "Could not load saved content.";

    showMessage("Check your browser storage and reload the page.", "error");
}

form.addEventListener("input", () => {
    if (get("form-message").className === "success") {
        showMessage("");
    }
});
