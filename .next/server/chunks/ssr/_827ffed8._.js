module.exports = {

"[project]/.next-internal/server/app/blog/blogger/[id]/page/actions.js [app-rsc] (server actions loader, ecmascript)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
}}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}}),
"[project]/lib/blogger.ts [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "getPost": (()=>getPost),
    "getPosts": (()=>getPosts)
});
function toExcerpt(html, length = 150) {
    const text = html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    return text.length > length ? `${text.slice(0, length).trimEnd()}...` : text;
}
function toPost(entry) {
    const html = entry.content?.$t ?? entry.summary?.$t ?? "";
    const id = entry.id.$t.match(/post-(\d+)/)?.[1] ?? entry.id.$t;
    return {
        id,
        title: entry.title.$t,
        url: entry.link.find((l)=>l.rel === "alternate")?.href ?? "",
        date: entry.published.$t,
        content: html,
        excerpt: toExcerpt(html)
    };
}
async function getPosts() {
    const blogId = process.env.BLOGGER_BLOG_ID?.trim();
    const base = process.env.BLOGGER_URL?.trim().replace(/\/+$/, "");
    const feedUrl = blogId ? `https://www.blogger.com/feeds/${blogId}/posts/default?alt=json&max-results=50` : base ? `${base}/feeds/posts/default?alt=json&max-results=50&ncr=1` : null;
    if (!feedUrl) {
        console.warn("BLOGGER_BLOG_ID missing; returning no posts.");
        return [];
    }
    try {
        const res = await fetch(feedUrl, ("TURBOPACK compile-time falsy", 0) ? ("TURBOPACK unreachable", undefined) : {
            cache: "no-store"
        });
        if (!res.ok) throw new Error(`Blogger feed responded ${res.status}`);
        const type = res.headers.get("content-type") ?? "";
        if (!type.includes("json")) {
            throw new Error(`Expected JSON but got "${type}" from ${res.url}. ` + `Check the blog ID and that the blog is public.`);
        }
        const data = await res.json();
        return (data.feed?.entry ?? []).map(toPost);
    } catch (err) {
        console.error("Failed to load Blogger posts:", err);
        return [];
    }
}
async function getPost(id) {
    const posts = await getPosts();
    return posts.find((p)=>p.id === id) ?? null;
}
}}),
"[project]/lib/clean-html.ts [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "cleanBloggerHtml": (()=>cleanBloggerHtml)
});
function cleanBloggerHtml(html) {
    return html// remove inline styles and legacy color attributes
    .replace(/\sstyle="[^"]*"/gi, "").replace(/\sstyle='[^']*'/gi, "").replace(/\s(bgcolor|color|face|size)="[^"]*"/gi, "")// unwrap <font> tags, keeping their contents
    .replace(/<\/?font[^>]*>/gi, "")// Blogger's line-break spam between images
    .replace(/(<br\s*\/?>\s*){3,}/gi, "<br /><br />");
}
}}),
"[project]/app/blog/blogger/[id]/page.tsx [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>BloggerPostPage),
    "generateMetadata": (()=>generateMetadata)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blogger$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/blogger.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$clean$2d$html$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/clean-html.ts [app-rsc] (ecmascript)");
;
;
;
;
;
async function generateMetadata({ params }) {
    const { id } = await params;
    const post = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blogger$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPost"])(id);
    if (!post) return {
        title: "Post not found"
    };
    return {
        title: post.title,
        description: post.excerpt
    };
}
async function BloggerPostPage({ params }) {
    const { id } = await params;
    const post = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blogger$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPost"])(id);
    if (!post) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "surface-teal min-h-screen",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
            className: "container-page pt-40 pb-24",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: "/blog",
                    className: "text-sm text-(--ink-muted) hover:underline underline-offset-4",
                    children: "← Back to writing"
                }, void 0, false, {
                    fileName: "[project]/app/blog/blogger/[id]/page.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "font-display mt-8 mb-4 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl",
                    children: post.title
                }, void 0, false, {
                    fileName: "[project]/app/blog/blogger/[id]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                    dateTime: post.date,
                    className: "mb-12 block text-sm text-(--ink-muted)",
                    children: new Date(post.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    })
                }, void 0, false, {
                    fileName: "[project]/app/blog/blogger/[id]/page.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "blogger-content prose max-w-2xl [&_img]:h-auto [&_img]:max-w-full [&_iframe]:max-w-full",
                    dangerouslySetInnerHTML: {
                        __html: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$clean$2d$html$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cleanBloggerHtml"])(post.content)
                    }
                }, void 0, false, {
                    fileName: "[project]/app/blog/blogger/[id]/page.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/blog/blogger/[id]/page.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/blog/blogger/[id]/page.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}}),
"[project]/app/blog/blogger/[id]/page.tsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/app/blog/blogger/[id]/page.tsx [app-rsc] (ecmascript)"));
}}),

};

//# sourceMappingURL=_827ffed8._.js.map