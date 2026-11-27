globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx+unenv.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { a as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs").then((n) => n.a)) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/about-qaOfsif-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10ca-SYZQ0mDbS4Q60EHZPPsnbhhUBrY\"",
		"mtime": "2026-11-27T23:43:25.970Z",
		"size": 4298,
		"path": "../public/assets/about-qaOfsif-.js"
	},
	"/assets/admin-CWlpWQm3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2fb-+HujYifsFF5V2pMWMZybmXc3u6w\"",
		"mtime": "2026-11-27T23:43:25.970Z",
		"size": 49915,
		"path": "../public/assets/admin-CWlpWQm3.js"
	},
	"/assets/arrow-up-right-5P3aWL8N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a7-ifEAhKljunYB0c+YjDlu+euHIP8\"",
		"mtime": "2026-11-27T23:43:25.971Z",
		"size": 167,
		"path": "../public/assets/arrow-up-right-5P3aWL8N.js"
	},
	"/assets/Abrar Anan Raiyan-BXmaAZYN.pdf": {
		"type": "application/pdf",
		"etag": "\"118dc-YRqauL0Hdf/EPTxH3jFUhZZcKe0\"",
		"mtime": "2026-11-27T23:43:25.980Z",
		"size": 71900,
		"path": "../public/assets/Abrar Anan Raiyan-BXmaAZYN.pdf"
	},
	"/assets/arrow-left-DzGfoyya.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-gL+Q/DD23Yv+AwCwHEKwKkyt7dY\"",
		"mtime": "2026-11-27T23:43:25.971Z",
		"size": 165,
		"path": "../public/assets/arrow-left-DzGfoyya.js"
	},
	"/assets/approach-BOq28WOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14ef-x9R8t1mw48ZtUke7iUVmsj50mHI\"",
		"mtime": "2026-11-27T23:43:25.971Z",
		"size": 5359,
		"path": "../public/assets/approach-BOq28WOf.js"
	},
	"/assets/auth-CCn13Eb9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"175-Y79b1y8tjl8ZEtZZ3jRJ8cbH7Kc\"",
		"mtime": "2026-11-27T23:43:25.971Z",
		"size": 373,
		"path": "../public/assets/auth-CCn13Eb9.js"
	},
	"/assets/blog-api-Dy8Spn2r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f9-VtONfqeLb0VOmjxbZ1iy+UcGN88\"",
		"mtime": "2026-11-27T23:43:25.972Z",
		"size": 1017,
		"path": "../public/assets/blog-api-Dy8Spn2r.js"
	},
	"/assets/blog-CndeDTzg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"152-0z5/EzIT6AU+YsNNX8auLLguTi4\"",
		"mtime": "2026-11-27T23:43:25.971Z",
		"size": 338,
		"path": "../public/assets/blog-CndeDTzg.js"
	},
	"/assets/blogs.index-DmHDl1QY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19fa-aAW29PiJlVZB7qxShSux0p8nBT4\"",
		"mtime": "2026-11-27T23:43:25.973Z",
		"size": 6650,
		"path": "../public/assets/blogs.index-DmHDl1QY.js"
	},
	"/assets/blogs._slug-B37FLcHE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e85-lHhw5iVY+EU2t8noc2RipDJYv+s\"",
		"mtime": "2026-11-27T23:43:25.972Z",
		"size": 7813,
		"path": "../public/assets/blogs._slug-B37FLcHE.js"
	},
	"/assets/blog-skeleton-CWkSS1vT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6fc-JMfnE1iM1f4wYGjR2G9q1zjxgrg\"",
		"mtime": "2026-11-27T23:43:25.972Z",
		"size": 1788,
		"path": "../public/assets/blog-skeleton-CWkSS1vT.js"
	},
	"/assets/blogs-DcOTJtEx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"124-ITL70HYz+L4fGMk0qFan6vKPuhA\"",
		"mtime": "2026-11-27T23:43:25.972Z",
		"size": 292,
		"path": "../public/assets/blogs-DcOTJtEx.js"
	},
	"/assets/brand-icons-B6hwYq40.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf9-yYb3QSVxV97p612XIf//RrVL/Iw\"",
		"mtime": "2026-11-27T23:43:25.973Z",
		"size": 3065,
		"path": "../public/assets/brand-icons-B6hwYq40.js"
	},
	"/assets/blogs._slug-BTApp5AP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"441-M1Q4IJzyxTsX/AKDZrcMWpE4v2M\"",
		"mtime": "2026-11-27T23:43:25.973Z",
		"size": 1089,
		"path": "../public/assets/blogs._slug-BTApp5AP.js"
	},
	"/assets/chevron-down-Dx29vJRd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-ekwLB4xse5wMAA/6SAqiLnekFvo\"",
		"mtime": "2026-11-27T23:43:25.973Z",
		"size": 128,
		"path": "../public/assets/chevron-down-Dx29vJRd.js"
	},
	"/assets/clock-ACw3eS8R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a9-dWH+HC0m4Anf4U52r82nhRvbqdg\"",
		"mtime": "2026-11-27T23:43:25.973Z",
		"size": 169,
		"path": "../public/assets/clock-ACw3eS8R.js"
	},
	"/assets/contact-DxBAdjrp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"96-8o65HoqcGxb9OQZQxVsPyEtosNw\"",
		"mtime": "2026-11-27T23:43:25.973Z",
		"size": 150,
		"path": "../public/assets/contact-DxBAdjrp.js"
	},
	"/assets/content-api-DMW3ISD5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"674-WE6aRFKCi46N3QAV4WfZvnKXDeU\"",
		"mtime": "2026-11-27T23:43:25.974Z",
		"size": 1652,
		"path": "../public/assets/content-api-DMW3ISD5.js"
	},
	"/assets/createLucideIcon-Bsi8MwWX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a4-eUEWWmJoxaJdAMBFcO/tnOMlrIs\"",
		"mtime": "2026-11-27T23:43:25.974Z",
		"size": 1188,
		"path": "../public/assets/createLucideIcon-Bsi8MwWX.js"
	},
	"/assets/createServerFn-BpMUg3rS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9551-E3Z2kqhlFvUX6dgZPdZ22I/unnE\"",
		"mtime": "2026-11-27T23:43:25.974Z",
		"size": 38225,
		"path": "../public/assets/createServerFn-BpMUg3rS.js"
	},
	"/assets/credentials-Dqe7nbpx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-OT9RhgefCDgci6n91NvSOK4j1T0\"",
		"mtime": "2026-11-27T23:43:25.975Z",
		"size": 154,
		"path": "../public/assets/credentials-Dqe7nbpx.js"
	},
	"/assets/experience-7YWZAY93.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-EvXDzotMwJV0HcSPtpTBk0Lt4PA\"",
		"mtime": "2026-11-27T23:43:25.975Z",
		"size": 153,
		"path": "../public/assets/experience-7YWZAY93.js"
	},
	"/assets/education-8D2R1nec.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"98-pNigKHJN0TN5tQ3/zwtgQD2JJ3A\"",
		"mtime": "2026-11-27T23:43:25.975Z",
		"size": 152,
		"path": "../public/assets/education-8D2R1nec.js"
	},
	"/assets/footer-BVfqdanR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15326-tcmzwSaOcRMMx5AP2EYR7GTNWHA\"",
		"mtime": "2026-11-27T23:43:25.975Z",
		"size": 86822,
		"path": "../public/assets/footer-BVfqdanR.js"
	},
	"/assets/hobbies._id-DNSU4Zfr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4dc-nGJZMKXReaf3/WnwhBBnPbGh16c\"",
		"mtime": "2026-11-27T23:43:25.976Z",
		"size": 1244,
		"path": "../public/assets/hobbies._id-DNSU4Zfr.js"
	},
	"/assets/hobbies._id-B3VKOLks.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f75-al0Zg5fDqNg9EglG+E+1jwdQ/nc\"",
		"mtime": "2026-11-27T23:43:25.975Z",
		"size": 3957,
		"path": "../public/assets/hobbies._id-B3VKOLks.js"
	},
	"/assets/home-page-Dpy5OBrT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8151-fujk+9K43Gmmg/G0MrBdpG75HSM\"",
		"mtime": "2026-11-27T23:43:25.976Z",
		"size": 33105,
		"path": "../public/assets/home-page-Dpy5OBrT.js"
	},
	"/assets/i18n-8AYmToLO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5703-oxP4zbWYIpXN/I0fI/ZVm3Eqg5k\"",
		"mtime": "2026-11-27T23:43:25.977Z",
		"size": 22275,
		"path": "../public/assets/i18n-8AYmToLO.js"
	},
	"/assets/i18n-context-DCmmyvWq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"102-WLsnVsh02ZT3BDDKwdIpc+QHZYI\"",
		"mtime": "2026-11-27T23:43:25.977Z",
		"size": 258,
		"path": "../public/assets/i18n-context-DCmmyvWq.js"
	},
	"/assets/leadership-7vZmA1fm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-TTAg9sch182/J0jN8LpvlzsH+ko\"",
		"mtime": "2026-11-27T23:43:25.977Z",
		"size": 153,
		"path": "../public/assets/leadership-7vZmA1fm.js"
	},
	"/assets/link-S7LRuTfm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4cdc-eREZUwZN7tZw3FTcKg+AWZvkERs\"",
		"mtime": "2026-11-27T23:43:25.977Z",
		"size": 19676,
		"path": "../public/assets/link-S7LRuTfm.js"
	},
	"/assets/login-CUexF6Iz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b68-ZuqDWAWrQieGtKee1NmXWVNhFlw\"",
		"mtime": "2026-11-27T23:43:25.978Z",
		"size": 2920,
		"path": "../public/assets/login-CUexF6Iz.js"
	},
	"/assets/index-D8oUlvdu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47dc0-Cks3T4E9DwtLjkc5YTNcnwJxyVM\"",
		"mtime": "2026-11-27T23:43:25.970Z",
		"size": 294336,
		"path": "../public/assets/index-D8oUlvdu.js"
	},
	"/assets/mail-DG1jw-ZL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-koDo7i/uHmvpJBdU9Bgr8BQCQg0\"",
		"mtime": "2026-11-27T23:43:25.978Z",
		"size": 213,
		"path": "../public/assets/mail-DG1jw-ZL.js"
	},
	"/assets/matchContext-D3U4xTeB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-DwmzeRbgIoGnSal38kX5rMBV8lg\"",
		"mtime": "2026-11-27T23:43:25.978Z",
		"size": 155,
		"path": "../public/assets/matchContext-D3U4xTeB.js"
	},
	"/assets/not-found-i5RsCZif.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76-Trmr7GZIBZuvfg4uM18tBiRtOXg\"",
		"mtime": "2026-11-27T23:43:25.978Z",
		"size": 118,
		"path": "../public/assets/not-found-i5RsCZif.js"
	},
	"/assets/preload-helper-Bz2bP3gn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1438-5qRr7tQb5PnNxgoSNkio9GOvpUk\"",
		"mtime": "2026-11-27T23:43:25.978Z",
		"size": 5176,
		"path": "../public/assets/preload-helper-Bz2bP3gn.js"
	},
	"/assets/products-D5MQkf3L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97-36XrGE8Fb3tf+yPio0na8MuRZNQ\"",
		"mtime": "2026-11-27T23:43:25.978Z",
		"size": 151,
		"path": "../public/assets/products-D5MQkf3L.js"
	},
	"/assets/projects-Dy90yoKc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97-NxZ5OyyiUh+9wntcwNovA711swA\"",
		"mtime": "2026-11-27T23:43:25.978Z",
		"size": 151,
		"path": "../public/assets/projects-Dy90yoKc.js"
	},
	"/assets/og-default-pbf2f7-o.jpg": {
		"type": "image/jpeg",
		"etag": "\"14284-Ddgel7POaWWyRyBnFket0+nATmE\"",
		"mtime": "2026-11-27T23:43:25.980Z",
		"size": 82564,
		"path": "../public/assets/og-default-pbf2f7-o.jpg"
	},
	"/assets/sections-CwHVBBuV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42b-reGpfboPZp/F8Srm9B81UFRIGSo\"",
		"mtime": "2026-11-27T23:43:25.979Z",
		"size": 1067,
		"path": "../public/assets/sections-CwHVBBuV.js"
	},
	"/assets/send-DZB5f5ks.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122-oVx/tgxRxSsa+jzDm5Zb9omKcE8\"",
		"mtime": "2026-11-27T23:43:25.979Z",
		"size": 290,
		"path": "../public/assets/send-DZB5f5ks.js"
	},
	"/assets/stories._id-D_OUxC7_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76a-EkXsYz5hTh58poRNiIKrwV99n7U\"",
		"mtime": "2026-11-27T23:43:25.979Z",
		"size": 1898,
		"path": "../public/assets/stories._id-D_OUxC7_.js"
	},
	"/assets/styles-CFu5atGB.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"9503-9Jf9HJDGT7QgQmh62UGVijm6vHc\"",
		"mtime": "2026-11-27T23:43:25.981Z",
		"size": 38147,
		"path": "../public/assets/styles-CFu5atGB.css"
	},
	"/assets/raiyan-about-7jhdrrFZ.jpg": {
		"type": "image/jpeg",
		"etag": "\"164e4-15NT4hVAncxoXkIY4tfxBT53rOE\"",
		"mtime": "2026-11-27T23:43:25.981Z",
		"size": 91364,
		"path": "../public/assets/raiyan-about-7jhdrrFZ.jpg"
	},
	"/assets/use-site-copy-AnkgBH9c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"71d7-7Vh/eJ+uukZv/BQRbtumKwzpf0I\"",
		"mtime": "2026-11-27T23:43:25.980Z",
		"size": 29143,
		"path": "../public/assets/use-site-copy-AnkgBH9c.js"
	},
	"/assets/routes-BtbE77uU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e5-Hpaj2ZdqK+UJvxQfobqG7rXtbcs\"",
		"mtime": "2026-11-27T23:43:25.979Z",
		"size": 229,
		"path": "../public/assets/routes-BtbE77uU.js"
	},
	"/assets/seo-yFxSCXAX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12c8-9Z5RMOF+EezAB8Z1XvvPne7xg2s\"",
		"mtime": "2026-11-27T23:43:25.979Z",
		"size": 4808,
		"path": "../public/assets/seo-yFxSCXAX.js"
	},
	"/assets/stories._id-O1lhRVot.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d6-LBj7cOhhQuTN7dKVGHQfM0HallA\"",
		"mtime": "2026-11-27T23:43:25.980Z",
		"size": 1238,
		"path": "../public/assets/stories._id-O1lhRVot.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_w6ATrT = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_w6ATrT
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
