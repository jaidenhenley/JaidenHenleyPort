import type { ImageMetadata } from 'astro';

import cognitionHero from '../assets/icons/cognition-daily.png';
import cognitionDashboard from '../assets/images/CognitionDailyDashboard.png';
import cognitionTrend from '../assets/images/CognitionDailyTrend.png';
import cognitionTrackers from '../assets/images/CognitionDailyTrackers.png';
import cognitionConsent from '../assets/images/CognitionDailyConsent.png';
import cognitionScreener from '../assets/images/CognitionDailyScreener.png';
import cognitionTyping from '../assets/images/CognitionDailyTyping.png';
import cognitionPadSimple from '../assets/images/CognitionDailyPadSimple.png';
import cognitionPadSideBySide from '../assets/images/CognitionDailyPadSideBySide.png';
import cognitionPadChoice from '../assets/images/CognitionDailyPadChoice.png';
import cognitionPadDiet from '../assets/images/CognitionDailyPadDiet.png';

import coastcastHero from '../assets/icons/coastcast.png';
import coastcastHome from '../assets/images/CoastCastHome.png';
import coastcastSearch from '../assets/images/CoastCastSearch.png';
import coastcastMap from '../assets/images/CoastCastMap.png';
import coastcastDetail from '../assets/images/CoastCastBeachDetail.png';

import quickstudyHero from '../assets/icons/quickstudy.png';
import quickstudyToday from '../assets/images/QuickStudyToday.png';
import quickstudyReview from '../assets/images/QuickStudyReview.png';
import quickstudySource from '../assets/images/QuickStudySource.png';
import quickstudyWhy from '../assets/images/QuickStudyWhy.png';
import quickstudyDemoPoster from '../assets/images/QuickStudyDemoPoster.png';

import takeflightHero from '../assets/icons/take-flight.png';
import takeflightCover from '../assets/images/TakeFlightCoverPhoto.png';
import takeflightRun from '../assets/images/FinishRestReplay.jpg';
import takeflightChallenges from '../assets/images/QuickChallenges.png';
import takeflightNest from '../assets/images/BuildNest.png';
import takeflightPredator from '../assets/images/EscapePredator.png';

import commonsightHero from '../assets/icons/commonsight.png';
import commonsightDash from '../assets/images/CommonSightDash.png';
import commonsightObservation from '../assets/images/CommonSightObservation.png';
import commonsightStory from '../assets/images/CommonSIghtStoryCard.png';
import commonsightCoalition from '../assets/images/CommonSightCoalition.png';


import roastingHero from '../assets/icons/roastingplant.png';
import roastingDash from '../assets/images/RoastingPlantDash.png';
import roastingOrder from '../assets/images/RoastingPlantOrder.png';
import roastingCart from '../assets/images/RoastingPlantCart.png';

export interface CaseStudyCta {
	label: string;
	href: string;
}

// External CTAs open in a new tab; on-site ones (like /contact) stay in this one.
export function linkTarget(href: string) {
	return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export interface CaseStudyScreen {
	image: ImageMetadata;
	imageAlt: string;
	caption: string;
	body: string;
}

export interface CaseStudyDemo {
	/** Public path under /videos. */
	video: string;
	/** Omit when no still is distinct from the hero art; the first frame is used instead. */
	poster?: ImageMetadata;
	/** phone renders inside an iPhone bezel, tablet in a landscape iPad, wide in a 16:9 frame. */
	aspect: 'phone' | 'tablet' | 'wide';
	heading: string;
	body: string;
}

/** A later release with a story of its own. Screens are landscape iPad captures. */
export interface CaseStudyUpdate {
	/** Short name for the sidebar links. */
	navLabel: string;
	title: string;
	intro: string[];
	screens: CaseStudyScreen[];
	decisions: { term: string; body: string }[];
	closing: string;
}

export interface CaseStudy {
	number: string;
	category: string;
	tech: string;
	status: string;
	lead: string;
	primaryCta: CaseStudyCta;
	secondaryCta: CaseStudyCta;
	hero: ImageMetadata;
	heroAlt: string;
	overview: [string, string];
	problem: { intro: string; points: [string, string, string] };
	approach: { title: string; body: string }[];
	highlights: { term: string; body: string }[];
	update?: CaseStudyUpdate;
	/** Omitted while a study is still waiting on device screenshots. */
	screens?: CaseStudyScreen[];
	demo?: CaseStudyDemo;
	role: string;
	timeline: string;
	platform: string;
	stack: string[];
	stats: { value: string; label: string }[];
	/** A single paragraph, or several rendered in order. */
	reflection: string | string[];
}

export const caseStudies: Record<string, CaseStudy> = {
	'cognition-daily': {
		number: '01',
		category: 'Brain health',
		tech: 'SwiftUI and HealthKit',
		status: 'Live on the App Store',
		lead: 'A free brain health app built to HIPAA standards from the first commit. Validated clinical screeners, Apple Health data, and a single Brain Health Score, all held to a privacy bar that was set before the first feature was designed.',
		primaryCta: {
			label: 'View on the App Store',
			href: 'https://apps.apple.com/us/app/cognition-daily/id6789218350',
		},
		secondaryCta: { label: 'Visit the site', href: 'https://cognitiondaily.net/' },
		hero: cognitionHero,
		heroAlt: 'Cognition Daily app icon',
		overview: [
			'Cognition Daily helps people build and keep the everyday habits that support brain health. You track physical activity, diet, sleep, mindfulness, and social connection, play cognitive games, and take screening tools at your own pace. All of it rolls up into a single Brain Health Score with a breakdown by pillar, so the daily choices that matter show up in one place instead of across five different apps.',
			'I am the sole iOS developer and designer. The web app came first, so the work was adapting it into a native app rather than starting from a blank page. Since June 2026 I have built every screen, every service, and every piece of the data layer on iOS. What I did not own was the medicine. A medical research team owned instrument selection, question wording, and scoring validity, and my job was to implement their work exactly rather than improve on it. That split defines the project. It is the first app I have built where the constraints came from outside the code, and where being right mattered more than being clever.',
		],
		problem: {
			intro:
				'Most apps can treat privacy as a checklist item near the end. An app that reads Apple Health, asks about depression and anxiety, and stores a person\u2019s medical history cannot. The compliance bar had to come before the architecture, because almost every default convenience in iOS development quietly breaks it.',
			points: [
				'Health data rules out the normal conveniences. No print debugging against real data, no caching responses to UserDefaults, no analytics SDK anywhere near a HealthKit read. Every usual shortcut for building a feature faster is off the table.',
				'The clinical content is a validated instrument, not copy. Question wording, scale labels, and scoring are fixed by the research team. Paraphrasing a question to fit a screen or rounding a score to look cleaner invalidates the data the app exists to collect.',
				'Deletion has to be real. A user who asks to leave has to actually be gone, locally and remotely, which is a much harder engineering problem than flipping a soft delete flag and hiding a few rows.',
			],
		},
		approach: [
			{
				title: 'Decide what is allowed to touch disk',
				body: 'Before writing features I drew a line through the data model: credentials and session tokens go to Keychain, non-identifying preferences go to UserDefaults, and everything clinical stays server side behind the user\u2019s session. Nothing sensitive is written to a local file, and the app ships with a data protection entitlement so anything that does land on disk is unreadable while the device is locked. Drawing that line first meant I never had to go back and audit for leaks, because nothing ever had a path to write one.',
			},
			{
				title: 'Debug without ever printing the data',
				body: 'Losing print debugging on the data that matters most sounds small and is not. I leaned on tests instead, more than twelve hundred of them across ninety nine files, written in Swift Testing, that exercise scoring, health imports, and purging against synthetic inputs. When something broke, the fix came from reproducing it in a test with fake data, never from logging a real user\u2019s answers to the console.',
			},
			{
				title: 'Read from Apple Health, never write, never forward',
				body: 'The app reads steps, exercise minutes, workouts, sleep, and mindful sessions so weekly tracking fills itself in. It writes nothing back, and the usage string says so in plain language rather than leaving users to guess. HealthKit values never cross into any third party integration. Nothing in the SDK enforces that for you, so I enforced it by hand at every integration point.',
			},
			{
				title: 'Implement the instruments exactly, then get out of the way',
				body: 'Every screener question, scale label, and option string is copied character for character from the validated source, apostrophes and punctuation included. Where my scoring disagreed with the reference implementation, the reference won and I changed my code. Screening results open behind a consent sheet with crisis resources, and nothing in the app uses diagnostic language, because a screener that flags a risk is not a diagnosis, and the interface is not allowed to suggest otherwise.',
			},
		],
		highlights: [
			{
				term: 'Keychain only for credentials',
				body: 'Session tokens live in Keychain and never in UserDefaults or a plist. The launch route resolver reads Keychain state directly to decide where to send a returning user, so routing never needs a less secure copy of auth state somewhere else.',
			},
			{
				term: 'Real deletion, both ends',
				body: 'Account deletion runs a local purge alongside the server side removal, and Apple sign in users are re-authenticated before it proceeds. A pending deletion state covers the gap between the request and its completion, so the app never presents a half deleted account as if it were healthy.',
			},
			{
				term: 'Privacy cover on backgrounding',
				body: 'Sensitive screens are masked in the app switcher, so a screener in progress does not end up in a system snapshot sitting on disk. It works against SwiftUI\u2019s normal lifecycle assumptions and took far more care than the single modifier it looks like.',
			},
			{
				term: 'A privacy manifest that matches reality',
				body: 'Ten collected data types, every one linked to the user, every one marked as not used for tracking, and zero tracking domains. Required reason declarations cover both the app\u2019s own UserDefaults access and the system boot time clock the keystroke timing uses. I kept the manifest current as features landed instead of filling it out the week of submission.',
			},
			{
				term: 'Modern concurrency under isolation',
				body: 'Forty six observable models and fifty nine files under actor or main actor isolation, with async await throughout, no completion handlers, and a single dispatch queue that Apple\u2019s network monitor requires. Weekly pillar scores are fetched concurrently and composed into one dashboard state, so a slow pillar does not serialize behind the others.',
			},
			{
				term: 'Accessibility as part of the instrument',
				body: 'Dynamic Type is supported across the app and OpenDyslexic is available as a font preference. Inter and Merriweather are bundled deliberately rather than substituted with system fonts, because in an app that asks people to read carefully and answer honestly, legibility is part of the measurement.',
			},
		],
		update: {
			navLabel: 'Version 1.2',
			title: 'Version 1.2: designing for iPad',
			intro: [
				'Version 1.2 brought the whole app to iPad in December 2026. I had already designed and built the layout most iPad apps use, with a sidebar and two columns. Then the project\u2019s director asked for a layout choice with older users in mind, and the question changed from how much fits on the screen to how much someone has to sort through before they know what to do next.',
				'My answer was two layouts with plain names. Simple puts one thing under another. Side by side shows more at once.',
			],
			screens: [
				{
					image: cognitionPadSimple,
					imageAlt: 'Simple layout on iPad: one column with the Today card and a grid of nine large buttons, and no sidebar',
					caption: 'Simple',
					body: 'One column, no sidebar, and every section opened from the dashboard.',
				},
				{
					image: cognitionPadSideBySide,
					imageAlt: 'Side by side layout on iPad: a sidebar, the Today card, and the Brain Health Score and trend in a second column',
					caption: 'Side by side',
					body: 'A sidebar and a second column, for people who want more in view.',
				},
				{
					image: cognitionPadChoice,
					imageAlt: 'Choose your dashboard layout screen with a small preview of each layout and Simple already selected',
					caption: 'Asked once',
					body: 'A picture of each layout, with Simple already selected.',
				},
				{
					image: cognitionPadDiet,
					imageAlt: 'Diet tracker on iPad with a line chart of the last eight weeks and page buttons at the bottom',
					caption: 'Weekly charts',
					body: 'Each tracker now shows the last eight weeks.',
				},
			],
			decisions: [
				{
					term: 'Make the calm layout the default',
					body: 'Simple is selected when the question appears, so someone who taps Continue without reading gets the easier screen. Anyone who wants more can choose it.',
				},
				{
					term: 'Remove navigation, not features',
					body: 'Simple has no tab bar and no sidebar. Games, trackers, tests, tools, and resources open from one grid on the dashboard, and a Back button leads home. It follows the web dashboard, so people who started on the website already know their way around.',
				},
				{
					term: 'Ask once, with pictures',
					body: 'The first launch on iPad shows a small drawing of each layout instead of describing it in settings language. The answer can be changed at any time in Profile Preferences.',
				},
				{
					term: 'Let the window decide the columns',
					body: 'Side by side shows two columns only when the window is wide enough for them, and drops to one when it is not. The cards keep their state as the window is resized, because the layout around them changes and the cards themselves are not rebuilt.',
				},
			],
			closing:
				'The director reviewed screenshots of both and liked Simple as the default, so that is how it shipped. The same release added the Today card, which adapts the web app\u2019s redesigned dashboard to put progress, the next activity, and anything due in one place.',
		},
		screens: [
			{
				image: cognitionDashboard,
				imageAlt: 'Cognition Daily dashboard with the Today card showing daily progress, the next activity, and a due screening',
				caption: 'Dashboard',
				body: 'The Today card gathers progress, the next activity, and anything due.',
			},
			{
				image: cognitionTrend,
				imageAlt: 'Brain Health Trend chart with toggleable sub-scores for each pillar',
				caption: 'Brain Health Trend',
				body: 'The score over time, with each pillar available as its own sub-score.',
			},
			{
				image: cognitionTrackers,
				imageAlt: 'Weekly trackers for diet, sleep, activity, mindfulness, and social connection',
				caption: 'Weekly Trackers',
				body: 'The five pillars as weekly check-ins, with activity, sleep, and mindfulness filled in from Apple Health.',
			},
			{
				image: cognitionConsent,
				imageAlt: 'Before you begin sheet with a not-a-diagnosis notice, instrument citations, and crisis lines',
				caption: 'Before You Begin',
				body: 'Every screener opens behind a notice that it is not a diagnosis, with citations and crisis lines.',
			},
			{
				image: cognitionScreener,
				imageAlt: 'GAD anxiety screener showing questions and answer options word for word from the validated instrument',
				caption: 'Validated Screeners',
				body: 'Questions and answer options match the published instrument word for word.',
			},
			{
				image: cognitionTyping,
				imageAlt: 'Typing rhythm test with a passage, live timing stats, and a touchscreen caveat',
				caption: 'Typing Rhythm',
				body: 'Key hold times and typing rhythm tracked over time, with an upfront note on the limits of touch timing.',
			},
		],
		demo: {
			video: '/videos/CognitionDaily12Demo-web.mp4',
			poster: cognitionPadSideBySide,
			aspect: 'tablet',
			heading: 'One question, two layouts',
			body: 'Version 1.2 on iPad, recorded with a demo account. First the Simple layout, down to the weekly chart in the Diet tracker. Then Side by side, with sleep and activity compared on the trend.',
		},
		role: 'Sole iOS developer and designer, adapting an existing web app, clinically supervised',
		timeline: 'Jun 2026 to Present',
		platform: 'iPhone and iPad',
		stack: ['SwiftUI', 'Swift Concurrency', 'Observation', 'HealthKit', 'Supabase', 'Keychain Services', 'Sign in with Apple', 'Swift Charts', 'Swift Testing'],
		stats: [
			{ value: '5', label: 'Brain health pillars' },
			{ value: '5', label: 'Validated screeners' },
			{ value: '10', label: 'Declared data types' },
			{ value: '0', label: 'Tracking domains' },
		],
		reflection: [
			'I went in thinking compliance was a checklist I would work through before submission. It is not. It is a design constraint that reaches back to the first file you write and takes away tools you did not realize you depended on. Not being able to print a value, cache a response, or reach for an analytics SDK forced a discipline on this codebase that I would not have arrived at on my own, and the app is better built for it.',
			'The other lesson was learning to build to a specification I was not allowed to improve. My instinct on every prior project was to fix anything that looked wrong. Here, wording I would have tightened and scoring I would have rounded were both off limits, because the value of the data depends on the instrument staying identical to the validated version. Letting go of that authorship was harder than any of the engineering, and it is the lesson I expect to matter most in the work I do next.',
		],
	},

	coastcast: {
		number: '02',
		category: 'Weather',
		tech: 'SwiftUI and Python',
		status: 'Live on the App Store',
		lead: 'Live beach conditions for Michigan in one screen, pulled from three federal data sources and served by a Python API I built and host myself.',
		primaryCta: {
			label: 'View on the App Store',
			href: 'https://apps.apple.com/us/app/coastcast/id6760917476',
		},
		secondaryCta: {
			label: 'Source',
			href: 'https://github.com/jaidenhenley/Swift-MichiganAPIWeather',
		},
		hero: coastcastHero,
		heroAlt: 'CoastCast app icon',
		overview: [
			'CoastCast is an iOS app I built because checking beach conditions in Michigan meant jumping between three different government websites. You browse beaches by region, save favorites, and see live temperature, wind, and humidity for each one.',
			'I built both halves: the SwiftUI app on the front end and a Python API on the back end that pulls live readings from National Weather Service stations, NOAA buoys, and active alert feeds.',
		],
		problem: {
			intro:
				'The data people need before driving to a beach already exists, but it is scattered across federal services that were never designed for a casual reader.',
			points: [
				'Weather, buoy readings, and alerts each live behind a separate government endpoint with its own format and its own uptime.',
				'Every reading comes back in metric, so raw values mean nothing to someone deciding whether to pack a towel.',
				'Any one of those sources can go down, and a naive client would fail the whole screen when it does.',
			],
		},
		approach: [
			{
				title: 'Fetch everything at once',
				body: 'The backend kicks off the weather, buoy, and alert requests together instead of waiting on each in turn. The detail screen loads as fast as the slowest single source, not all three added up.',
			},
			{
				title: 'One endpoint per screen',
				body: 'A single beach detail endpoint resolves the beach, then composes weather, conditions, and alerts into one response. The app makes one request to fill the whole screen.',
			},
			{
				title: 'Convert at the edge',
				body: 'The app keeps the original metric values and converts on display, imperial by default with a one tap switch to Celsius. A missing reading renders a dash instead of an error.',
			},
			{
				title: 'Predict crowds on device',
				body: 'A CoreML model I trained runs each day of the WeatherKit forecast through a crowd predictor using temperature, precipitation, wind, and water temp. No extra network call.',
			},
		],
		highlights: [
			{
				term: 'Concurrent composition',
				body: 'asyncio.gather with return_exceptions=True means a failing source degrades to an empty section rather than taking down the response.',
			},
			{
				term: 'NDBC text parsing',
				body: "NOAA publishes buoy readings as whitespace-delimited text using MM for missing values, so the parser falls back to MM even when a column is absent entirely.",
			},
			{
				term: 'Blocking work off the loop',
				body: 'The pandas processing is synchronous, so asyncio.to_thread runs it without rewriting it or stalling the async API.',
			},
			{
				term: 'Batched favorite refresh',
				body: 'A TaskGroup refreshes every saved beach in parallel, then decides which ones are worth a notification: a great beach day, a threshold crossing, or a severe alert.',
			},
			{
				term: 'Layered SwiftUI',
				body: 'Fetching, storage, and presentation live in separate types, which is what made pull to refresh and stale-while-loading straightforward to add.',
			},
		],
		screens: [
			{
				image: coastcastHome,
				imageAlt: 'CoastCast home screen with nearby beaches',
				caption: 'Home Screen',
				body: 'Nearby beaches and recommendations the moment you open the app.',
			},
			{
				image: coastcastSearch,
				imageAlt: 'CoastCast search and filter screen',
				caption: 'Search and Filter',
				body: 'Narrow by lake, park type, or activity, with quick-glance tags on each result.',
			},
			{
				image: coastcastMap,
				imageAlt: 'CoastCast interactive map with beach pins',
				caption: 'Interactive Map',
				body: 'Every beach plotted with custom pins and a swipeable card tray.',
			},
			{
				image: coastcastDetail,
				imageAlt: 'CoastCast beach detail screen with conditions',
				caption: 'Beach Conditions',
				body: 'Air and water temperature, UV guidance, and a live hourly forecast.',
			},
		],
		demo: {
			video: '/videos/CoastCastDemo-web.mp4',
			poster: coastcastHome,
			aspect: 'phone',
			heading: 'One tap, one screen',
			body: 'Browsing by region, opening a beach, and reading live conditions, all from a single request to the API.',
		},
		role: 'Full-stack developer',
		timeline: 'Mar 2026 to May 2026',
		platform: 'iPhone',
		stack: ['SwiftUI', 'Python', 'FastAPI', 'Pydantic', 'HTTPX', 'Render', 'WeatherKit', 'CoreML', 'CoreLocation', 'MapKit'],
		stats: [
			{ value: '3', label: 'Live data sources' },
			{ value: '4', label: 'Great Lakes covered' },
			{ value: '1', label: 'API call per beach' },
			{ value: '50+', label: 'Years of NWS data' },
		],
		reflection:
			'This was the first time I owned a backend end to end. Pulling federal data sources, handling their failures gracefully, and shaping a response that Swift could consume cleanly taught me more about API design than any tutorial had. On the client side it sharpened how I think about state when the data behind the UI is genuinely unpredictable.',
	},

	quickstudy: {
		number: '03',
		category: 'Study tools',
		tech: 'On-device and cloud AI',
		status: 'Version 2.0 live on the App Store',
		lead: 'Scan a page, import a PDF, or paste notes and get a deck where every card links back to the passage it came from, then study it a few minutes a day.',
		primaryCta: {
			label: 'View on the App Store',
			href: 'https://apps.apple.com/us/app/quickstudy-flashcard-tool/id6759993537',
		},
		secondaryCta: { label: 'Source', href: 'https://github.com/jaidenhenley/QuickStudy' },
		hero: quickstudyHero,
		heroAlt: 'QuickStudy app icon',
		overview: [
			'QuickStudy 2.0 rebuilds the app around studying every day. Import a page, a PDF, or your notes, and cards draft in the background while you keep using the app. Each card carries its source passage, an explanation, and its own quiz answers, and Today shows only the cards that are due.',
			'Drafting runs through Apple Intelligence, on the iPhone or on Private Cloud Compute. QuickStudy Pro adds Claude Haiku, through a server I run on Cloudflare Workers, for longer documents and for iPhones without Private Cloud Compute. Nothing leaves the device without your agreement, and there is still no account.',
		],
		problem: {
			intro:
				'Version 1.0 got notes into a deck. It did not give anyone a reason to open the app the next day, and its safeguards cost more than they saved.',
			points: [
				'Every generated card started unapproved, so a fresh set read "0 cards" until you toggled each one on. The safety step had become the main chore.',
				'A card could not show where it came from. The line numbers stored on quiz questions only ever held the question index, so there was no honest answer to "why is this right?"',
				'On-device generation needs an Apple Intelligence iPhone, and every other device got a text-chunking fallback instead of real questions.',
			],
		},
		approach: [
			{
				title: 'Keep drafts by default',
				body: 'Cards arrive kept. Tap to edit, swipe to remove, and Save commits the set. The human check stays, but it costs one swipe per bad card instead of one tap per good one.',
			},
			{
				title: 'Make every card cite its source',
				body: 'The model quotes the passage it used, and a deterministic locator maps that quote back onto the document\'s pages, paragraphs, and lines. The model never counts lines, so the link cannot be invented.',
			},
			{
				title: 'Route to the best engine available',
				body: 'An engine plan tries Private Cloud Compute, then the Pro server running Claude Haiku, then the on-device model, depending on consent, subscription, document length, and what the device supports. Every engine conforms to one CardGenerating protocol.',
			},
			{
				title: 'Build a reason to come back',
				body: 'A Leitner schedule of 1, 1, 3, 7, 14, and 30 days decides what is due, and Today turns that into one session. Streaks are derived from session history rather than a counter that can drift, and a Streak Freeze is earned for each full study week.',
			},
		],
		highlights: [
			{
				term: 'One call per card',
				body: 'Question, answer, explanation, source quote, and three distractors come back in a single generation call and are stored on the card, so a quiz builds instantly and works offline.',
			},
			{
				term: 'Drafting never blocks',
				body: 'Generation runs in the background and reports through a Library status card. Drafts persist to disk, so a crash or force quit does not lose them.',
			},
			{
				term: 'Claude behind a verified server',
				body: 'The Pro server holds the Anthropic API key, so it never ships in the app. Each request is signed with App Attest and carries the StoreKit transaction, and the server verifies both before it calls Claude Haiku.',
			},
			{
				term: 'Consent before the cloud',
				body: 'Cloud drafting is asked for only after a source is picked, and only when the draft would leave the device. Declining drafts on device and never blocks.',
			},
			{
				term: 'Seven languages',
				body: 'The app is localized into seven languages, and cards are drafted in the language of your notes, not the language of your phone.',
			},
		],
		screens: [
			{
				image: quickstudyToday,
				imageAlt: 'QuickStudy Today screen with a nine card session',
				caption: 'Today',
				body: 'One session made of only the cards that are due, with how long it will take.',
			},
			{
				image: quickstudyReview,
				imageAlt: 'QuickStudy Review Cards sheet',
				caption: 'Review Cards',
				body: 'Every draft is kept. Tap to edit, swipe to delete, and check to save.',
			},
			{
				image: quickstudySource,
				imageAlt: 'QuickStudy Source sheet highlighting the passage a card came from',
				caption: 'Card Source',
				body: 'Each card opens the exact passage it was drafted from.',
			},
			{
				image: quickstudyWhy,
				imageAlt: 'QuickStudy wrong answer with an explanation',
				caption: 'Know Why',
				body: 'Your answer and the right one side by side, with why. Missed cards come back tomorrow.',
			},
		],
		demo: {
			video: '/videos/QuickStudy2Demo-web.mp4',
			poster: quickstudyDemoPoster,
			aspect: 'phone',
			heading: 'Notes to quiz in one pass',
			body: 'Pasted notes draft in the background, every card opens the passage it came from, and the quiz explains each answer. Recorded on the simulator, with drafting sped up.',
		},
		role: 'iOS developer, solo',
		timeline: 'Dec 2025 to Nov 2026',
		platform: 'iPhone and iPad',
		stack: ['SwiftUI', 'Foundation Models', 'Private Cloud Compute', 'StoreKit 2', 'App Attest', 'VisionKit', 'PDFKit', 'Claude Haiku', 'Cloudflare Workers'],
		stats: [
			{ value: '4', label: 'Drafting engines, one protocol' },
			{ value: '7', label: 'Languages' },
			{ value: '200', label: 'Automated tests' },
			{ value: '0', label: 'Accounts required' },
		],
		reflection: [
			'In 1.0 I wrote that the approval step was the part I would keep in any version of this app. 2.0 removed it. The goal was right, a person should decide what is in the deck, but approving every card put the cost on the wrong side. Keeping drafts by default and making removal one swipe kept the person in charge without making them do the work twice.',
			'The bigger lesson was about trust. A card that can show the sentence it came from is worth more than a smarter model, and the reliable way to get that link was to keep it out of the model\'s hands: let it quote, and let deterministic code find the quote.',
		],
	},

	'take-flight': {
		number: '04',
		category: 'Games',
		tech: 'SpriteKit and SwiftUI',
		status: 'Live on the App Store',
		lead: 'A Belle Isle survival game built in six weeks at the Apple Developer Academy, where five mini games feed one shared score and hunger loop.',
		primaryCta: {
			label: 'View on the App Store',
			href: 'https://apps.apple.com/us/app/takeflight-a-bird-life/id6758803964',
		},
		secondaryCta: { label: 'Source', href: 'https://github.com/jaidenhenley/TakeFlight' },
		hero: takeflightHero,
		heroAlt: 'Take Flight app icon',
		overview: [
			'Take Flight is a 5-in-1 mini game collection set on Belle Isle, built by a team of five in six weeks. The loop is survive, grow your nest, and chase a high score across challenges built around memory, coordination, speed, and reflexes.',
			'It was my first SpriteKit project. I owned the core game loop, Game Center integration, the virtual controller, and tutorial mode.',
		],
		problem: {
			intro:
				'Five separate mini games can very easily feel like a playlist of unrelated screens rather than one game with stakes.',
			points: [
				'Each mini game had its own scene and its own logic, but all of them needed to read and write the same hunger, score, and progression state.',
				'Input had to work as a touch joystick on device and as keyboard control in the simulator, both driving the same movement system.',
				'I had never used SpriteKit, so the scene graph, physics bodies, update loop, and camera all had to be learned while the build was already running.',
			],
		},
		approach: [
			{
				title: 'Learn it system by system',
				body: 'Rather than reading the whole framework first, I built small isolated tests for physics, cameras, and collision, then wired each proven piece into the real game.',
			},
			{
				title: 'One state across five scenes',
				body: 'A central RunState model that every scene reads from and writes to. Scene transitions hand the same model forward, so hunger and score carry across challenges.',
			},
			{
				title: 'One input layer',
				body: 'A custom SwiftUI joystick normalizes drag into a CGPoint velocity clamped to the joystick radius. Keyboard input writes the same property, so SpriteKit only ever reads one value.',
			},
			{
				title: 'Persist as you play',
				body: 'The update loop accumulates deltas and writes player position, camera position, and hunger on an interval, so a run survives being interrupted.',
			},
		],
		highlights: [
			{
				term: 'Accumulator-driven updates',
				body: 'Position saves and hunger decay run off separate time accumulators in the update loop rather than per frame, keeping writes cheap.',
			},
			{
				term: 'Camera and player clamping',
				body: 'Both the player and the following camera clamp to map bounds each frame, so the world never shows its edges.',
			},
			{
				term: 'Game Center',
				body: 'Full authentication, leaderboards, and achievement reporting, wired in early enough that progression could be designed around it.',
			},
			{
				term: 'SwiftUI and SpriteKit split',
				body: 'Menus, HUD, and tutorial live in SwiftUI while gameplay stays in SpriteKit, with a clear boundary about which layer owns what.',
			},
		],
		screens: [
			{
				image: takeflightRun,
				imageAlt: 'Take Flight run summary',
				caption: 'The Run',
				body: 'Survive, feed, nest, and push the score higher on Belle Isle.',
			},
			{
				image: takeflightChallenges,
				imageAlt: 'Take Flight quick challenges',
				caption: 'Quick Challenges',
				body: 'Rotating mini games testing memory, coordination, speed, and reflexes.',
			},
			{
				image: takeflightNest,
				imageAlt: 'Take Flight nest building',
				caption: 'Build Your Nest',
				body: 'Collect materials around the island and find the right nesting tree.',
			},
			{
				image: takeflightPredator,
				imageAlt: 'Take Flight predator encounter',
				caption: 'Avoid Predators',
				body: 'Dodge threats around the island to keep the run alive.',
			},
		],
		demo: {
			video: '/videos/TakeFlightDemo-web.mp4',
			poster: takeflightCover,
			aspect: 'wide',
			heading: 'One run, five challenges',
			body: 'Hunger, score, and nest progress carry across every mini game, which is what makes a run feel like one game instead of five.',
		},
		role: 'iOS developer, team of 5',
		timeline: 'Jan 2026 to Feb 2026',
		platform: 'iPhone',
		stack: ['SpriteKit', 'SwiftUI', 'SwiftData', 'Game Center', 'AVFoundation'],
		stats: [
			{ value: '5', label: 'Mini games' },
			{ value: '6', label: 'Weeks to ship' },
			{ value: '5', label: 'Person team' },
			{ value: '1', label: 'Shared run loop' },
		],
		reflection:
			'The final build feels like one survival game rather than a bundle of mini games, and that came down to a single shared state model more than any individual scene. Learning SpriteKit under a six week deadline also changed how I approach unfamiliar frameworks: isolate the piece, prove it works, then integrate, instead of trying to understand everything before writing anything.',
	},

	commonsight: {
		number: '05',
		category: 'Civic tech',
		tech: 'Firebase and Foundation Models',
		status: 'In development',
		lead: 'A civic app for Detroit neighborhoods that turns short resident observations into shareable story cards, built end to end as the sole iOS engineer.',
		primaryCta: { label: 'Request a demo', href: '/contact' },
		secondaryCta: { label: 'All case studies', href: '/case-studies' },
		hero: commonsightHero,
		heroAlt: 'CommonSight app icon',
		overview: [
			'CommonSight helps Detroit neighborhoods document issues and organize around them. Residents log what they see, the app maps it, and an on-device model turns clusters of observations into story cards with context and a call to action.',
			'I joined a codebase someone else had started and took over the full iOS layer: Firebase Auth, a Firestore schema scoped per neighborhood, Cloud Messaging for coalitions, MapKit, and the Foundation Models flow. Most of it was new to me going in.',
			'I later led the move from Firebase to Supabase: rewriting auth, designing the Postgres schema, and writing row level security policies, then polished the build for a conference demo.',
		],
		problem: {
			intro:
				'A resident noticing rising property taxes or another empty storefront has nowhere to put that observation where it turns into anything.',
			points: [
				'Individual observations are a few sentences long and give no one a reason to care or act on their own.',
				'Neighborhood data has to stay scoped to a neighborhood, syncing live across accounts without loading the whole city.',
				'On-device AI has several distinct availability states, and any of them can leave a resident staring at a blank screen.',
			],
		},
		approach: [
			{
				title: 'Auth first, then data',
				body: 'I got sign up, sign in, and session persistence working against real accounts before building anything on top, so the data layer was designed against real users from day one.',
			},
			{
				title: 'Scope the schema',
				body: 'Firestore is structured per neighborhood and the map subscribes only to what is relevant to the neighborhood in view, instead of pulling everything and filtering on the client.',
			},
			{
				title: 'Live map through listeners',
				body: 'Firestore listeners feed MapKit directly, so a submitted observation appears on the map without a refresh or a trip through a list view.',
			},
			{
				title: 'Narrative Alchemy',
				body: 'Selected observations go to Foundation Models and come back as a story card with a title, narrative, and call to action, shaped from messy resident input into something readable and shareable.',
			},
		],
		highlights: [
			{
				term: 'Five availability states',
				body: 'The generator checks available, notEligible, notEnabled, modelNotReady, and unknown, each with its own message and a handcrafted fallback narrative so a card is always produced.',
			},
			{
				term: 'Neighborhood-scoped Firestore',
				body: 'Data is partitioned by community code, which keeps queries small and keeps one neighborhood out of another neighborhood results.',
			},
			{
				term: 'Cloud Messaging',
				body: 'Coalition campaigns and member updates run through Firebase Cloud Messaging, wired into the in-app coalition views.',
			},
			{
				term: 'Groundtruth reporting',
				body: 'A structured logging flow with category, location, and description, so observations arrive consistent enough for the model to work with.',
			},
		],
		screens: [
			{
				image: commonsightDash,
				imageAlt: 'CommonSight home screen',
				caption: 'Home Screen',
				body: 'Events, coalition spotlights, and your own submissions in one hub.',
			},
			{
				image: commonsightObservation,
				imageAlt: 'CommonSight new observation form',
				caption: 'New Observation',
				body: 'Pick a category, drop a location, describe what is happening, submit.',
			},
			{
				image: commonsightStory,
				imageAlt: 'CommonSight generated story card',
				caption: 'Story Card',
				body: 'Raw observations become a narrative people can read and share.',
			},
			{
				image: commonsightCoalition,
				imageAlt: 'CommonSight coalition view',
				caption: 'Coalition View',
				body: 'Where scattered observations turn into organized action.',
			},
		],
		demo: {
			video: '/videos/CommonSightDemo-web.mp4',
			poster: commonsightDash,
			aspect: 'phone',
			heading: 'Observation to story card',
			body: 'A resident logs what they see, it lands on the neighborhood map, and Foundation Models turns a cluster of reports into something worth sharing.',
		},
		role: 'Full iOS engineer, team of 5',
		timeline: 'Feb 2026 to Apr 2026',
		platform: 'iPhone',
		stack: ['SwiftUI', 'Firebase Auth', 'Firestore', 'Cloud Messaging', 'MapKit', 'Foundation Models'],
		stats: [
			{ value: '1', label: 'iOS engineer on the build' },
			{ value: '5', label: 'Services integrated' },
			{ value: '5', label: 'AI availability states handled' },
			{ value: '3', label: 'Months in development' },
		],
		reflection:
			'I started by taking apart code someone else wrote, which is a different skill from starting clean, and most of the stack was unfamiliar. What I keep coming back to is the fallback work: an app that generates a decent story card when Apple Intelligence is unavailable is far more useful to a resident than one that explains why it cannot. Designing for the degraded path first changed how the whole feature came out.',
	},

	roastingplant: {
		number: '06',
		category: 'Commerce',
		tech: 'SwiftUI',
		status: 'First solo build',
		lead: 'A mobile ordering app for a Detroit coffee shop, with drink customization, a multi-item cart, and real pricing. My first solo iOS project from empty Xcode project to finished flow.',
		primaryCta: {
			label: 'Source',
			href: 'https://github.com/jaidenhenley/RoastingPlantCoffeeProject',
		},
		secondaryCta: { label: 'All case studies', href: '/case-studies' },
		hero: roastingHero,
		heroAlt: 'Roasting Plant app icon',
		overview: [
			'Roasting Plant is a mobile ordering app built entirely in SwiftUI. You browse the menu, customize a drink by size, milk, sugar, and temperature, then add it to a cart with itemized pricing and tax.',
			'I built it as my first solo iOS project, which made it the place where SwiftUI state management actually clicked for me.',
		],
		problem: {
			intro:
				'An ordering flow looks simple until three screens all need to agree about the same drink and the same running total.',
			points: [
				'Menu, customization, and cart all read the same drink data, and an edit on one screen has to be visible on the others without being overwritten.',
				'Price depends on size, milk type, and whether the drink is iced, and the cart has to keep subtotal, tax, and total accurate as items come and go.',
				'A drink added by accident needs a way out of the cart that does not feel like a form.',
			],
		},
		approach: [
			{
				title: 'One source of truth',
				body: 'A single State-owned array of ordered drinks passed down through Binding. The Coffee struct holds every customization option so there is one shape moving through the app.',
			},
			{
				title: 'Pricing lives in the model',
				body: 'Each part of the price is its own function on the Coffee struct: base price by size, milk upcharges, iced upcharge. The cart just loops and sums.',
			},
			{
				title: 'Confirm before the cart',
				body: 'An order confirmation sheet lets you review a drink and its price before it joins the cart, so the cart never fills with half-decided items.',
			},
			{
				title: 'Swipe to remove',
				body: 'Cart rows use swipe actions with full swipe enabled, and removal recomputes subtotal, tax, and total immediately.',
			},
		],
		highlights: [
			{
				term: 'Modifier-based pricing',
				body: 'Oat, soy, and almond each carry their own upcharge and iced adds a flat amount, so a price is derived from the drink rather than stored alongside it.',
			},
			{
				term: 'State and Binding',
				body: 'Five connected views share one array without any external state library, which is exactly the lesson the project was for.',
			},
			{
				term: 'Live totals',
				body: 'Subtotal, tax, and total recompute on every add and remove, so what the cart shows always matches what was actually ordered.',
			},
			{
				term: 'No dependencies',
				body: 'Entirely SwiftUI and the standard library, no third-party packages.',
			},
		],
		screens: [
			{
				image: roastingDash,
				imageAlt: 'Roasting Plant order menu',
				caption: 'Order Menu',
				body: 'Browse espresso and drip options with search to find a drink fast.',
			},
			{
				image: roastingOrder,
				imageAlt: 'Roasting Plant drink customization',
				caption: 'Customization',
				body: 'Size, milk, sugar, and iced, each feeding the running price.',
			},
			{
				image: roastingCart,
				imageAlt: 'Roasting Plant cart and checkout',
				caption: 'Cart and Checkout',
				body: 'Itemized pricing with tax, and swipe to remove any drink.',
			},
		],
		demo: {
			video: '/videos/RoastingPlantDemo-web.mp4',
			poster: roastingDash,
			aspect: 'phone',
			heading: 'Menu to checkout',
			body: 'Customizing a drink, confirming it in the sheet, and watching the cart totals recompute as items come and go.',
		},
		role: 'iOS developer and designer, solo',
		timeline: 'Oct 2025',
		platform: 'iPhone',
		stack: ['SwiftUI'],
		stats: [
			{ value: '5', label: 'Connected views' },
			{ value: '3', label: 'Price modifiers' },
			{ value: '0', label: 'Third-party packages' },
			{ value: '1', label: 'Solo build' },
		],
		reflection:
			'Going from an empty Xcode project to a working ordering flow is where SwiftUI state stopped being abstract for me. Putting the pricing logic on the model instead of in the cart view is the decision I would make again, because it meant every screen could ask a drink what it costs rather than each one recalculating.',
	},
};
