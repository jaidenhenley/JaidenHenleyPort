import type { ImageMetadata } from 'astro';

import cognitionCover from '../assets/icons/cognition-daily.png';
import coastcastCover from '../assets/icons/coastcast.png';
import quickstudyCover from '../assets/icons/quickstudy.png';
import takeflightCover from '../assets/icons/take-flight.png';
import commonsightCover from '../assets/icons/commonsight.png';
import roastingCover from '../assets/icons/roastingplant.png';

export interface ProjectStat {
	value: string;
	label: string;
}

export interface Project {
	slug: string;
	title: string;
	summary: string;
	cover: ImageMetadata;
	coverAlt: string;
	tags: string[];
	appStoreUrl?: string;
	featured?: boolean;
	stats?: ProjectStat[];
}

export const projects: Project[] = [
	{
		slug: 'cognition-daily',
		title: 'Cognition Daily',
		summary:
			'A free brain health app for iPhone and iPad, built to HIPAA standards, pairing validated clinical screeners with Apple Health data in a single Brain Health Score.',
		cover: cognitionCover,
		coverAlt: 'Cognition Daily app icon',
		tags: ['SwiftUI', 'HealthKit', 'Supabase', 'Swift Testing'],
		appStoreUrl: 'https://apps.apple.com/us/app/cognition-daily/id6789218350',
		featured: true,
		stats: [
			{ value: '5', label: 'Brain health pillars' },
			{ value: '5', label: 'Validated screeners' },
			{ value: '10', label: 'Declared data types' },
			{ value: '0', label: 'Tracking domains' },
		],
	},
	{
		slug: 'coastcast',
		title: 'CoastCast',
		summary:
			'A SwiftUI weather app that pulls live NWS data for Michigan beaches, with search, favorites, and real-time alerts.',
		cover: coastcastCover,
		coverAlt: 'CoastCast app icon',
		tags: ['Swift', 'Python', 'CoreML', 'MapKit'],
		appStoreUrl: 'https://apps.apple.com/us/app/coastcast/id6760917476',
		stats: [
			{ value: '3', label: 'Live data sources' },
			{ value: '4', label: 'Great Lakes covered' },
			{ value: '1', label: 'API call per beach' },
			{ value: '50+', label: 'Years of NWS and attendance data' },
		],
	},
	{
		slug: 'quickstudy',
		title: 'QuickStudy',
		summary:
			'A daily study app that turns scans, PDFs, and notes into flashcards that link back to their source, drafted with Apple Intelligence or Claude.',
		cover: quickstudyCover,
		coverAlt: 'QuickStudy app icon',
		tags: ['SwiftUI', 'Foundation Models', 'StoreKit 2', 'App Attest'],
		appStoreUrl: 'https://apps.apple.com/us/app/quickstudy-flashcard-tool/id6759993537',
	},
	{
		slug: 'take-flight',
		title: 'Take Flight',
		summary:
			'A 5-in-1 survival game set on Belle Isle, with a polished game loop and an achievement system.',
		cover: takeflightCover,
		coverAlt: 'Take Flight app icon',
		tags: ['SpriteKit', 'SwiftUI', 'SwiftData', 'AVFoundation', 'Game Center'],
		appStoreUrl: 'https://apps.apple.com/us/app/takeflight-a-bird-life/id6758803964',
	},
	{
		slug: 'commonsight',
		title: 'CommonSight',
		summary:
			'AI-assisted civic reporting and story cards built to help communities document issues and organize action.',
		cover: commonsightCover,
		coverAlt: 'CommonSight app icon',
		tags: ['SwiftUI', 'Firebase', 'Supabase', 'MapKit'],
	},
	{
		slug: 'roastingplant',
		title: 'Roasting Plant',
		summary:
			'Browse, customize, and order coffee drinks with a full cart and checkout flow. My first solo SwiftUI app.',
		cover: roastingCover,
		coverAlt: 'Roasting Plant app icon',
		tags: ['SwiftUI'],
	},
];

export const featuredProjects = projects.filter((project) =>
	['cognition-daily', 'quickstudy'].includes(project.slug)
);
