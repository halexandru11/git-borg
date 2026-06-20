import betterAuth from "@convex-dev/better-auth/convex.config";
import { defineApp } from "convex/server";
import { v } from "convex/values";

const app = defineApp({
	env: {
		SITE_URL: v.string(),
	},
});
app.use(betterAuth);

export default app;
