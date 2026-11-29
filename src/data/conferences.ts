export interface ConferencePage {
	slug: string;
	year: number;
	title: string;
	location: string;
	dates?: string;
	startDate?: string;
	summary: string;
	image?: { src: string; alt: string };
}

export interface ConferenceArchiveEntry {
	year: number;
	location: string;
	dates?: string;
	href?: string;
}

export const conferencePages: ConferencePage[] = [
	{
		slug: 'nettverkskonferansen-2027',
		year: 2027,
		title: 'Nettverkskonferansen 2027',
		location: 'Trondheim, St. Olavs hospital',
		dates: '26.–27. mai 2027',
		startDate: '2027-05-26',
		summary: 'Velkommen til MedSimNorge nettverkskonferanse 2027.',
		image: { src: '/images/trondheim-nidelven.png', alt: 'Bryggene langs Nidelva i Trondheim' },
	},
	{
		slug: 'nettverkskonferansen-2026',
		year: 2026,
		title: 'Nettverkskonferansen 2026',
		location: 'Bodø',
		dates: '28.–29. mai 2026',
		startDate: '2026-05-28',
		summary: 'Nettverkskonferansen 2026 ble arrangert i Bodø av Nord universitet i samarbeid med Nordlandssykehuset.',
	},
	{
		slug: 'nettverkskonferansen-2025',
		year: 2025,
		title: 'Nettverkskonferansen 2025',
		location: 'Hamar',
		dates: '4.–5. juni 2025',
		startDate: '2025-06-04',
		summary: 'Simulering for fremtidens helsetjenester.',
	},
	{
		slug: 'nettverkskonferansen-2024',
		year: 2024,
		title: 'Nettverkskonferansen 2024',
		location: 'Bergen, UiB',
		dates: '29.–30. mai 2024',
		startDate: '2024-05-29',
		summary: 'Program og informasjon fra Nettverkskonferansen 2024 i Bergen.',
	},
	{
		slug: 'nettverkskonferansen-2023',
		year: 2023,
		title: 'Nettverkskonferansen 2023',
		location: 'Trondheim, NTNU',
		dates: '6.–7. juni 2023',
		startDate: '2023-06-06',
		summary: 'Programmet for konferansen i Trondheim hadde temaet «Refleksjon på langs og på tvers».',
	},
	{
		slug: 'nettverkskonferansen-2022',
		year: 2022,
		title: 'Nettverkskonferansen 2022',
		location: 'Alta, UNN',
		dates: '30.–31. mai 2022',
		startDate: '2022-05-30',
		summary: 'Program og praktisk informasjon for Nettverkskonferansen 2022 i Alta.',
	},
	{
		slug: 'nettverkskonferansen-2021',
		year: 2021,
		title: 'Nettverkskonferansen 2021',
		location: 'Webinar',
		summary: 'Program og presentasjoner fra nettverkskonferansen i 2021.',
	},
	{
		slug: 'nettverkskonferansen-2019',
		year: 2019,
		title: 'Nettverkskonferansen 2019',
		location: 'Porsgrunn, USØ',
		summary: 'Program og informasjon fra Nettverkskonferansen 2019 i Porsgrunn.',
	},
];

export const conferenceArchive: ConferenceArchiveEntry[] = [
	{ year: 2027, location: 'Trondheim, St. Olavs hospital', dates: '26.–27. mai 2027', href: '/nettverkskonferanser/nettverkskonferansen-2027/' },
	{ year: 2026, location: 'Bodø, Nord universitet', dates: '28.–29. mai 2026', href: '/nettverkskonferanser/nettverkskonferansen-2026/' },
	{ year: 2025, location: 'Hamar, Innlandet', dates: '4.–5. juni 2025', href: '/nettverkskonferanser/nettverkskonferansen-2025/' },
	{ year: 2024, location: 'Bergen, UiB', dates: '29.–30. mai 2024', href: '/nettverkskonferanser/nettverkskonferansen-2024/' },
	{ year: 2023, location: 'Trondheim, NTNU', dates: '6.–7. juni 2023', href: '/nettverkskonferanser/nettverkskonferansen-2023/' },
	{ year: 2022, location: 'Alta, UNN', dates: '30.–31. mai 2022', href: '/nettverkskonferanser/nettverkskonferansen-2022/' },
	{ year: 2021, location: 'Webinar', href: '/nettverkskonferanser/nettverkskonferansen-2021/' },
	{ year: 2020, location: 'Ikke arrangert på grunn av covid-19-pandemien' },
	{ year: 2019, location: 'Porsgrunn, USØ', href: '/nettverkskonferanser/nettverkskonferansen-2019/' },
	{ year: 2018, location: 'Stavanger, UiS' },
	{ year: 2017, location: 'Trondheim, NTNU' },
	{ year: 2016, location: 'Lillestrøm, Ahus/UiO' },
];
