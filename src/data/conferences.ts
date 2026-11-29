export interface ConferencePage {
	slug: string;
	year: number;
	title: string;
	location: string;
	dates: string;
	startDate: string;
	summary: string;
	image?: { src: string; alt: string };
	sections: { heading: string; paragraphs: string[] }[];
	externalLinks?: { label: string; href: string }[];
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
		sections: [
			{
				heading: 'Velkommen',
				paragraphs: [
					'Konferansen holdes i Trondheim, St. Olavs hospital 26. og 27. mai 2027.',
					'Mer informasjon, blant annet program og påmelding, publiseres fortløpende.',
				],
			},
		],
	},
	{
		slug: 'nettverkskonferansen-2026',
		year: 2026,
		title: 'Nettverkskonferansen 2026',
		location: 'Bodø',
		dates: '28.–29. mai 2026',
		startDate: '2026-05-28',
		summary: 'Nettverkskonferansen 2026 ble arrangert i Bodø av Nord universitet i samarbeid med Nordlandssykehuset.',
		sections: [
			{
				heading: 'Informasjon',
				paragraphs: [
					'Konferansen ble arrangert av Nord universitet i samarbeid med Nordlandssykehuset.',
				],
			},
		],
		externalLinks: [
			{
				label: 'Informasjon hos Nord universitet',
				href: 'https://www.nord.no/arrangementer/konferanseseminar/medsimnorge-nettverkskonferanse-2026',
			},
		],
	},
	{
		slug: 'nettverkskonferansen-2025',
		year: 2025,
		title: 'Nettverkskonferansen 2025',
		location: 'Hamar',
		dates: '4.–5. juni 2025',
		startDate: '2025-06-04',
		summary: 'Simulering for fremtidens helsetjenester.',
		sections: [
			{
				heading: 'Om konferansen',
				paragraphs: [
					'Konferansen samlet primærhelsetjenesten, spesialisthelsetjenesten, utdanningsinstitusjonene og andre aktører for nettverksbygging og erfaringsutveksling.',
					'Programmet besto av plenumsforedrag, parallelle sesjoner, workshops, posters og stands. Arrangør var SIMInnlandet ved Scandic Hotel Hamar.',
				],
			},
			{
				heading: 'Tema',
				paragraphs: [
					'Simulering kan bidra til et velfungerende og robust helsevesen gjennom faglig engasjement, innovasjon og utvikling og bruk av ny teknologi.',
				],
			},
		],
	},
];

export const conferenceArchive = [
	{ year: 2027, location: 'Trondheim, St. Olavs hospital', href: '/nettverkskonferanser/nettverkskonferansen-2027/' },
	{ year: 2026, location: 'Bodø, Nord universitet', href: '/nettverkskonferanser/nettverkskonferansen-2026/' },
	{ year: 2025, location: 'Hamar, Innlandet', href: '/nettverkskonferanser/nettverkskonferansen-2025/' },
	{ year: 2024, location: 'Bergen, UiB' },
	{ year: 2023, location: 'Trondheim, NTNU' },
	{ year: 2022, location: 'Alta, UNN' },
	{ year: 2021, location: 'Webinar' },
	{ year: 2020, location: 'Ikke arrangert på grunn av covid-19-pandemien' },
	{ year: 2019, location: 'Porsgrunn, USØ' },
	{ year: 2018, location: 'Stavanger, UiS' },
	{ year: 2017, location: 'Trondheim, NTNU' },
	{ year: 2016, location: 'Lillestrøm, Ahus/UiO' },
];
