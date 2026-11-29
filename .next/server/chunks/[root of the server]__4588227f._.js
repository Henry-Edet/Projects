module.exports = {

"[project]/.next-internal/server/app/api/blogger/route/actions.js [app-rsc] (server actions loader, ecmascript)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route.runtime.dev.js [external] (next/dist/compiled/next-server/app-route.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page.runtime.dev.js [external] (next/dist/compiled/next-server/app-page.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}}),
"[project]/lib/blogger.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "getPost": (()=>getPost),
    "getPosts": (()=>getPosts)
});
const API = "https://www.googleapis.com/blogger/v3/blogs";
function getConfig() {
    const apiKey = process.env.BLOGGER_API_KEY;
    const blogId = process.env.BLOGGER_BLOG_ID ?? process.env.NEXT_PUBLIC_BLOG_ID;
    return apiKey && blogId ? {
        apiKey,
        blogId
    } : null;
}
function toExcerpt(html, length = 150) {
    const text = html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    return text.length > length ? `${text.slice(0, length).trimEnd()}...` : text;
}
function toPost(post) {
    return {
        id: post.id,
        title: post.title,
        url: post.url,
        date: post.published,
        content: post.content ?? "",
        excerpt: toExcerpt(post.content ?? "")
    };
}
async function getPosts() {
    const config = getConfig();
    if (!config) {
        console.warn("Blogger env vars missing; returning no posts.");
        return [];
    }
    try {
        const res = await fetch(`${API}/${config.blogId}/posts?key=${config.apiKey}`, {
            next: {
                revalidate: 600
            }
        });
        if (!res.ok) throw new Error(`Blogger responded ${res.status}`);
        const data = await res.json();
        return (data.items ?? []).map(toPost);
    } catch (err) {
        console.error("Failed to load Blogger posts:", err);
        return [];
    }
}
async function getPost(id) {
    const config = getConfig();
    if (!config) return null;
    try {
        const res = await fetch(`${API}/${config.blogId}/posts/${encodeURIComponent(id)}?key=${config.apiKey}`, {
            next: {
                revalidate: 600
            }
        });
        if (!res.ok) return null;
        return toPost(await res.json());
    } catch (err) {
        console.error("Failed to load Blogger post:", err);
        return null;
    }
}
}}),
"[project]/app/api/blogger/route.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "GET": (()=>GET)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blogger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/blogger.ts [app-route] (ecmascript)");
;
;
async function GET() {
    const posts = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blogger$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getPosts"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(posts);
}
}}),

};

//# sourceMappingURL=%5Broot%20of%20the%20server%5D__4588227f._.js.map