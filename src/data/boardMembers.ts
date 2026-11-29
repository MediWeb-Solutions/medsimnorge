export interface BoardMember {
	name: string;
	role: string;
	organization: string;
	details: string[];
	image: string;
	email?: string;
	phone?: string;
}

export const boardMembers: BoardMember[] = [
	{
		name: 'Hilde Stuedahl Mohn',
		role: 'Leder av MedSimNorge',
		organization: 'Medisinsk Simulatorsenter',
		details: [
			'Intensivsykepleier',
			'Seksjonsleder Medisinsk Simulatorsenter / universitetslektor NTNU',
			'St. Olavs hospital',
		],
		image: '/images/board/hilde-stuedahl-mohn.jpg',
		email: 'hilde.stuedahl.mohn@stolav.no',
	},
	{
		name: 'Ingunn Almli Øvereng',
		role: 'Vara for Hilde S. Mohn',
		organization: 'Helse Nord-Trøndelag',
		details: ['HF-koordinator', 'Helse Nord-Trøndelag HF'],
		image: '/images/board/ingunn-almli-overeng.jpg',
		email: 'ingunnalmli.overeng@helse-nordtrondelag.no',
	},
	{
		name: 'Guttorm Brattebø',
		role: 'Medlem',
		organization: 'Haukeland universitetssjukehus',
		details: [
			'Seksjonsoverlege og leder KoKom, Kirurgisk serviceklinikk',
			'Professor II, Universitetet i Bergen',
		],
		image: '/images/board/guttorm-brattebo.jpg',
		phone: '+47 55 97 68 50 / +47 958 90 424',
	},
	{
		name: 'Kristoffer Øksenvåg Sand',
		role: 'Vara for Guttorm Brattebø',
		organization: 'NTNU Ålesund',
		details: [
			'Førsteamanuensis, PhD',
			'Institutt for helsevitenskap Ålesund, Fakultet for medisin og helsevitenskap',
		],
		image: '/images/board/kristoffer-oksenvag-sand.jpg',
	},
	{
		name: 'Mette Sophie Klev',
		role: 'Medlem',
		organization: 'USHT Oslo',
		details: ['Primær fagrådgiver USHT Oslo'],
		image: '/images/board/mette-sophie-klev.jpg',
	},
	{
		name: 'Richard Hardeland Skåra',
		role: 'Vara for Mette S. Klev',
		organization: 'USHT Agder',
		details: ['Primær simuleringskoordinator USHT Agder'],
		image: '/images/board/richard-hardeland-skara.jpg',
	},
	{
		name: 'Geir Jøran Sara',
		role: 'Medlem',
		organization: 'Finnmarkssykehuset',
		details: [
			'Ambulansefagarbeider ved Finnmarkssykehuset, Alta bilambulanse',
			'Første-BEST-veileder',
			'Aktiv som fasilitator i akuttmedisinkurs for Lis1- og legevaktpersonell',
		],
		image: '/images/board/geir-joran-sara.jpg',
		email: 'geir.joran.sara@gmail.com',
		phone: '907 22 228',
	},
	{
		name: 'Stine Gundrosen',
		role: 'Leder for Nettverkskonferansen 2027',
		organization: 'NTNU / St. Olavs hospital',
		details: [
			'Intensivsykepleier, PhD',
			'Avdelingssjef Medisinsk Simulatorsenter, St. Olavs hospital',
		],
		image: '/images/board/stine-gundrosen.jpg',
		email: 'stine.gundrosen@ntnu.no',
	},
	{
		name: 'Håkon Trønnes',
		role: 'Webredaktør',
		organization: 'Helse Nord-Trøndelag og MediWeb Solutions',
		details: ['Anestesilege'],
		image: '/images/board/hakon-tronnes.jpg',
		email: 'hakon.tronnes@mediweb.no',
	},
];
