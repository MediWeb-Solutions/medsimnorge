export interface NavigationGroup {
	label: string;
	href: string;
	children?: { label: string; href: string }[];
}

export const navigation: NavigationGroup[] = [
	{ label: 'Hjem', href: '/' },
	{
		label: 'Om oss',
		href: '/om-oss/',
		children: [
			{ label: 'Om MedSimNorge', href: '/om-oss/' },
			{ label: 'Historie', href: '/historie/' },
			{ label: 'Mandat', href: '/mandat/' },
			{ label: 'Vedtekter', href: '/vedtekter/' },
		],
	},
	{
		label: 'Nettverkskonferanser',
		href: '/nettverkskonferanser/',
		children: [
			{ label: 'Alle konferanser', href: '/nettverkskonferanser/' },
			{ label: 'Nettverkskonferansen 2027', href: '/nettverkskonferanser/nettverkskonferansen-2027/' },
			{ label: 'Nettverkskonferansen 2026', href: '/nettverkskonferanser/nettverkskonferansen-2026/' },
			{ label: 'Nettverkskonferansen 2025', href: '/nettverkskonferanser/nettverkskonferansen-2025/' },
		],
	},
	{ label: 'Kontakt oss', href: '/kontakt/' },
];
