```javascript
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../api";
import Header from "../components/site/Header";
import Footer from "../components/site/Footer";
import { Blocks } from "../components/site/Blocks";
import NotFound from "./site/NotFound";
import { useLang } from "../context/LangContext";
import { applySeo } from "./seo";
function PageLoader() {
 return (
 );
}
```
```javascript
export default function SitePage() {
 const { pathname } = useLocation();
 const { lang, pick } = useLang();
 const slug = pathname === "/" ? "home" : pathname.replace(/^\/+|\/+$/g, "");
 const = useState(undefined);
 useEffect(() => {
 let alive = true;
 setPage(undefined);
 api
 .get(`/pages/by-slug/${slug}`)
 .then((r) => alive && setPage(r.data))
 .catch(() => alive && setPage(null));
 return () => {
 alive = false;
 };
 }, );
```
```javascript
useEffect(() => {
 if (!page) return;
 const seo = page.seo || {};
 applySeo({
 title: seo?.title || pick(page.title) || "Elite Master",
 description: seo?.description || "",
 path: page.slug === "home" ? "/" : `/${page.slug}`,
 });
}, );
if (page === undefined) return ;
if (page === null) return ;
```
```javascript
function PageLoader() {
 return (
 );
}
// ...
