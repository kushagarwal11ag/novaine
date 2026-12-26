// ============================================================================
// 1. TYPE DEFINITIONS
// ============================================================================

export interface ProductColor {
	name: string;
	hex: string;
	image: string;
}

export interface ProductVariant {
	wheelSize: string;
	tyreType?: "Tyre Tube" | "Tubeless";
	tyreSize?: "240" | "260" | "280" | "300" | "400";
	brakeType?: "Caliper" | "V-Brake" | "Dual Disc";
	color?: string;
	image?: string;
	isInStock: boolean;
}

export interface ProductHighlight {
	title: string;
	desc: string;
	image: string;
	tag: string;
	span?: "col-span-1" | "col-span-2" | "row-span-2"; // For Bento Grid layout
}

export interface ProductSpecCategory {
	category: string;
	subtitle: string;
	items: { label: string; value: string }[];
}

export interface ProductReview {
	id: string;
	name: string;
	location: string;
	rating: number;
	title: string;
	comment: string;
	date: string;
}

export interface Product {
	id: string;
	isInStock?: boolean;
	name: string;
	category: string;
	categorySlug: "kids" | "ranger";
	price: number; // Single clean price attribute!
	riderHeight: string;
	sizes: string[];
	tyreType?: "Tyre Tube" | "Tubeless";
	tyreSize?: "240" | "260" | "280" | "300" | "400";
	brakes: "Caliper" | "V-Brake" | "Dual Disc";
	speeds: string;
	ageGroup: string;
	frame: string;
	image: string;
	colors: ProductColor[];
	isPopular: boolean;
	tag: string;
	desc: string;

	// Compare Section Attributes
	bestFor: string;
	rideStyle: string;
	standsOut: string;

	highlights: ProductHighlight[];
	specsDetailed: ProductSpecCategory[];
	reviews: ProductReview[];
	variants?: ProductVariant[];
}

// ============================================================================
// 2. PRODUCT DATABASE
// ============================================================================

export const PRODUCTS: Product[] = [
	// ------------------------------------------------------------------------
	// 1. KOMBAT
	// ------------------------------------------------------------------------
	{
		id: "kombat",
		isInStock: true,
		name: "Kombat",
		category: "Kids Bikes",
		categorySlug: "kids",
		price: 5899,
		riderHeight: "3'8\" – 4'8\" (112 – 142 cm)",
		sizes: ["14T", "16T", "20T"],
		tyreType: "Tyre Tube",
		tyreSize: "240",
		brakes: "Caliper",
		speeds: "Single Speed",
		ageGroup: "4-7 Years",
		frame: "Hi-Ten Steel Sport Frame",
		image: "/assets/images/bicycle/kombat/hero-red.png",
		isPopular: true,
		tag: "Popular Kids Choice",
		desc: "Novaine Kombat is engineered for adventurous kids, offering rugged tyre tube (2.40 & 3.00 Super-Fat) and puncture-resistant tubeless options (2.80) with versatile caliper or dual mechanical disc braking.",

		bestFor:
			"Regular roads, rough playground surfaces, all-terrain learning.",
		rideStyle: "Sporty. Upright. Confidence-inspiring.",
		standsOut:
			'3.00" Super-Fat pneumatic tyres with dual disc brake options.',

		colors: [
			{
				name: "Red",
				hex: "#E31E24",
				image: "/assets/images/bicycle/kombat/hero-red.png",
			},
			{
				name: "Green",
				hex: "#24902B",
				image: "/assets/images/bicycle/kombat/hero-green.png",
			},
			{
				name: "Sea Green",
				hex: "#37F5FB",
				image: "/assets/images/bicycle/kombat/hero-seagreen.png",
			},
		],
		variants: [
			{
				wheelSize: "14T",
				tyreType: "Tyre Tube",
				tyreSize: "240",
				brakeType: "Caliper",
				isInStock: true,
			},
			{
				wheelSize: "16T",
				tyreType: "Tyre Tube",
				tyreSize: "240",
				brakeType: "Caliper",
				isInStock: true,
			},
			{
				wheelSize: "16T",
				tyreType: "Tyre Tube",
				tyreSize: "300",
				brakeType: "V-Brake",
				isInStock: true,
			},
			{
				wheelSize: "16T",
				tyreType: "Tyre Tube",
				tyreSize: "300",
				brakeType: "Dual Disc",
				isInStock: false,
			},
			{
				wheelSize: "20T",
				tyreType: "Tyre Tube",
				tyreSize: "240",
				brakeType: "Caliper",
				isInStock: true,
			},
			{
				wheelSize: "20T",
				tyreType: "Tyre Tube",
				tyreSize: "240",
				brakeType: "Dual Disc",
				isInStock: true,
			},
			{
				wheelSize: "20T",
				tyreType: "Tyre Tube",
				tyreSize: "300",
				brakeType: "V-Brake",
				isInStock: true,
				image: "/assets/images/bicycle/kombat/hero-blue-300.jpg",
			},
			{
				wheelSize: "20T",
				tyreType: "Tyre Tube",
				tyreSize: "300",
				brakeType: "Dual Disc",
				isInStock: true,
				image: "/assets/images/bicycle/kombat/hero-blue-300.jpg",
			},
			{
				wheelSize: "14T",
				tyreType: "Tubeless",
				tyreSize: "280",
				brakeType: "Caliper",
				isInStock: true,
			},
			{
				wheelSize: "16T",
				tyreType: "Tubeless",
				tyreSize: "280",
				brakeType: "Caliper",
				isInStock: true,
			},
			{
				wheelSize: "20T",
				tyreType: "Tubeless",
				tyreSize: "280",
				brakeType: "Caliper",
				isInStock: true,
			},
		],

		// Bento Grid Highlights (Value Stack)
		highlights: [
			{
				title: "Hi-Ten Steel Sport Chassis",
				desc: "Robotic MIG-welded high-tensile steel frame engineered to withstand aggressive riding and rough drops with zero flex.",
				image: "/assets/images/bicycle/kombat/detail-frame.jpg",
				tag: "CHASSIS STRENGTH",
				span: "col-span-2",
			},
			{
				title: "Ergonomic Rider Cockpit",
				desc: "Comfort-rise crossbar handlebars with soft Kraton anti-slip palm grips for total steering authority.",
				image: "/assets/images/bicycle/kombat/detail-cockpit.jpg",
				tag: "COCKPIT CONTROL",
			},
			{
				title: "Contoured Comfort Saddle",
				desc: "High-density cushioned PU foam saddle with a tool-free alloy quick-release clamp that adjusts as your child grows.",
				image: "/assets/images/bicycle/kombat/detail-saddle.jpg",
				tag: "ERGONOMIC SEATING",
			},
			{
				title: "Precision Stopping Control",
				desc: "Quick-response caliper or dual mechanical disc brakes engineered with kid-proportional reach alloy levers.",
				image: "/assets/images/bicycle/kombat/spec-brake-v.jpg",
				tag: "STOPPING SAFETY",
			},
			{
				title: '3.00" Super-Fat Traction Tread',
				desc: "High volume air cushion absorbs road chatter while broad knobby tread bites firmly into gravel, mud, and wet asphalt.",
				image: "/assets/images/bicycle/kombat/spec-tyre-300.jpg",
				tag: "ALL-TERRAIN TYRES",
				span: "col-span-2",
			},
		],

		// The Build Behind (Specifications Accordion)
		specsDetailed: [
			{
				category: "FRAME & GEOMETRY",
				subtitle:
					"Built for structural strength and predictable balance",
				items: [
					{
						label: "Frame Material",
						value: "High-Tensile Carbon-Grade Steel",
					},
					{ label: "Fork", value: "Rigid Aero Steel Unicrown Fork" },
					{ label: "Welding", value: "Automated Robotic MIG Welded" },
					{
						label: "Finish",
						value: "Zero-Emission Electrostatic Powder Coating",
					},
				],
			},
			{
				category: "WHEELSET & TYRES",
				subtitle: "Engineered for high shock absorption and road grip",
				items: [
					{ label: "Wheel Sizes", value: "14T, 16T, 20T Options" },
					{
						label: "Tyre Options",
						value: '2.40" Pneumatic / 3.00" Super-Fat / 2.80" Tubeless',
					},
					{
						label: "Rims",
						value: "Reinforced Alloy-Finish Steel with Heavy-Gauge Spokes",
					},
					{
						label: "Hubs",
						value: "Sealed Precision Smooth-Spin Bearings",
					},
				],
			},
			{
				category: "BRAKING MECHANISM",
				subtitle:
					"Safe, immediate stopping with kid-proportional reach",
				items: [
					{
						label: "Brake Mechanism",
						value: "Caliper or Dual Mechanical Disc (Optional)",
					},
					{
						label: "Brake Levers",
						value: "Ergonomic 3-Finger Reach Alloy",
					},
					{
						label: "Cables",
						value: "Friction-Free Coated Steel Inner Wires",
					},
				],
			},
			{
				category: "DRIVETRAIN & TRANSMISSION",
				subtitle: "Effortless, low-maintenance pedaling",
				items: [
					{
						label: "Gearing",
						value: "Single Speed Free-Wheel Mechanism",
					},
					{
						label: "Crankset",
						value: "Single Piece Heavy-Duty Steel Crank",
					},
					{
						label: "Bottom Bracket",
						value: "Cottered Steel Cartridge BB",
					},
					{
						label: "Pedals",
						value: "High-Impact Non-Slip Resin with Reflectors",
					},
				],
			},
			{
				category: "COCKPIT & ERGONOMICS",
				subtitle: "Tailored to child shoulder width and posture",
				items: [
					{
						label: "Handlebar",
						value: "Comfort-Rise Crossbar with Safety Foam Pad",
					},
					{
						label: "Grips",
						value: "Soft Kraton Anti-Slip Palm End Grips",
					},
					{
						label: "Saddle",
						value: "High-Density Cushioned PU Foam Saddle",
					},
					{
						label: "Seatpost",
						value: "Tool-Free Alloy Quick Release Clamp",
					},
				],
			},
			{
				category: "DIMENSIONS & WEIGHT",
				subtitle: "Factory tested payload and weight specs",
				items: [
					{ label: "Net Weight", value: "Approx. 10.5 kg (20T)" },
					{
						label: "Rider Height Range",
						value: "3'8\" to 4'8\" (112 to 142 cm)",
					},
					{ label: "Max Payload", value: "Up to 65 kg" },
					{
						label: "Manufactured In",
						value: "Ludhiana, Punjab, India (141003)",
					},
				],
			},
		],

		reviews: [
			{
				id: "rev-1",
				name: "Manpreet Singh",
				location: "Chandigarh",
				rating: 5,
				title: "Built like a tank! My 6-year-old loves it.",
				comment:
					"We bought the Kombat 16T in Red. The frame quality and weld joints are visibly stronger than ordinary market bikes. The 3.00 wide tyres give great balance.",
				date: "2 weeks ago",
			},
			{
				id: "rev-2",
				name: "Ramesh Sharma",
				location: "Delhi NCR",
				rating: 5,
				title: "Smooth pedaling and very sturdy brakes.",
				comment:
					"Ordered through local dealer. The paint finish has survived multiple playground drops without chipping. Very happy with the factory direct quality from Ludhiana.",
				date: "1 month ago",
			},
			{
				id: "rev-3",
				name: "Pooja Verma",
				location: "Jaipur",
				rating: 5,
				title: "Quick height adjustment made it perfect.",
				comment:
					"The quick-release saddle is a lifesaver as my child is growing fast. Excellent customer care team on WhatsApp who guided us on sizing.",
				date: "2 months ago",
			},
		],
	},

	// ------------------------------------------------------------------------
	// 2. DRIFT
	// ------------------------------------------------------------------------
	{
		id: "drift",
		isInStock: true,
		name: "Drift",
		category: "Kids Bikes",
		categorySlug: "kids",
		price: 9999,
		riderHeight: "3'8\" – 4'8\" (112 – 142 cm)",
		sizes: ["20T"],
		tyreType: "Tyre Tube",
		tyreSize: "300",
		brakes: "V-Brake",
		speeds: "Single Speed",
		ageGroup: "4-7 Years",
		frame: "Hi-Ten Steel Sport Frame",
		image: "/assets/images/bicycle/drift/hero-red.png",
		isPopular: true,
		tag: "Popular Kids Choice",
		desc: "Novaine Drift is engineered for adventurous kids, offering rugged tyre tube (2.40 & 3.00 Super-Fat) and puncture-resistant tubeless options (2.80) with versatile caliper or dual mechanical disc braking.",

		bestFor:
			"Regular roads, rough playground surfaces, all-terrain learning.",
		rideStyle: "Sporty. Upright. Confidence-inspiring.",
		standsOut:
			'3.00" Super-Fat pneumatic tyres with dual disc brake options.',

		colors: [
			{
				name: "Red",
				hex: "#E31E24",
				image: "/assets/images/bicycle/drift/hero-red.png",
			},
			{
				name: "Sea Green",
				hex: "#37F5FB",
				image: "/assets/images/bicycle/drift/hero-seagreen.png",
			},
		],

		// Bento Grid Highlights (Value Stack)
		highlights: [
			{
				title: "Hi-Ten Steel Sport Chassis",
				desc: "Robotic MIG-welded high-tensile steel frame engineered to withstand aggressive riding and rough drops with zero flex.",
				image: "/assets/images/bicycle/drift/hero-red.png",
				tag: "CHASSIS STRENGTH",
				span: "col-span-2",
			},
			{
				title: "Ergonomic Rider Cockpit",
				desc: "Comfort-rise crossbar handlebars with soft Kraton anti-slip palm grips for total steering authority.",
				image: "/assets/images/bicycle/drift/hero-seagreen.png",
				tag: "COCKPIT CONTROL",
			},
		],

		// The Build Behind (Specifications Accordion)
		specsDetailed: [
			{
				category: "FRAME & GEOMETRY",
				subtitle:
					"Built for structural strength and predictable balance",
				items: [
					{
						label: "Frame Material",
						value: "High-Tensile Carbon-Grade Steel",
					},
					{ label: "Fork", value: "Rigid Aero Steel Unicrown Fork" },
					{ label: "Welding", value: "Automated Robotic MIG Welded" },
					{
						label: "Finish",
						value: "Zero-Emission Electrostatic Powder Coating",
					},
				],
			},
		],

		reviews: [
			{
				id: "rev-1",
				name: "Manpreet Singh",
				location: "Chandigarh",
				rating: 5,
				title: "Built like a tank! My 6-year-old loves it.",
				comment:
					"We bought the Kombat 16T in Red. The frame quality and weld joints are visibly stronger than ordinary market bikes. The 3.00 wide tyres give great balance.",
				date: "2 weeks ago",
			},
			{
				id: "rev-2",
				name: "Ramesh Sharma",
				location: "Delhi NCR",
				rating: 5,
				title: "Smooth pedaling and very sturdy brakes.",
				comment:
					"Ordered through local dealer. The paint finish has survived multiple playground drops without chipping. Very happy with the factory direct quality from Ludhiana.",
				date: "1 month ago",
			},
			{
				id: "rev-3",
				name: "Pooja Verma",
				location: "Jaipur",
				rating: 5,
				title: "Quick height adjustment made it perfect.",
				comment:
					"The quick-release saddle is a lifesaver as my child is growing fast. Excellent customer care team on WhatsApp who guided us on sizing.",
				date: "2 months ago",
			},
		],
	},

	// ------------------------------------------------------------------------
	// 3. MAGNET
	// ------------------------------------------------------------------------
	{
		id: "magnet",
		isInStock: true,
		name: "Magnet",
		category: "Kids Bikes",
		categorySlug: "kids",
		price: 5299,
		riderHeight: "3'8\" – 4'6\" (112 – 137 cm)",
		sizes: ["14T", "16T", "20T"],
		tyreType: "Tubeless",
		tyreSize: "260",
		brakes: "Caliper",
		speeds: "Single Speed",
		ageGroup: "5-8 Years",
		frame: "Carbon-Grade Steel Geometry",
		image: "/assets/images/bicycle/magnet/hero-blue.png",
		colors: [
			{
				name: "Peacock Blue",
				hex: "#0199d9",
				image: "/assets/images/bicycle/magnet/hero-blue.png",
			},
			{
				name: "Red",
				hex: "#E31E24",
				image: "/assets/images/bicycle/magnet/hero-red.png",
			},
			{
				name: "Sea Green",
				hex: "#00BB77",
				image: "/assets/images/bicycle/magnet/hero-seagreen.png",
			},
			{
				name: "Pink",
				hex: "#CC338B",
				image: "/assets/images/bicycle/magnet/hero-pink.png",
			},
		],
		isPopular: true,
		tag: "Trending Model",
		desc: "With striking graphics and aerodynamic styling, the Novaine Magnet delivers effortless pedaling and magnetic charm for urban adventures.",

		bestFor: "Puncture-free paved street rides & smooth daily riding.",
		rideStyle: "Agile. Fast rolling. Low maintenance.",
		standsOut: 'Standard 2.60" Tubeless puncture-resistant wheelset.',

		highlights: [
			{
				title: "Puncture-Resistant Tubeless Wheels",
				desc: "Ride over gravel and thorns without puncture fear. The factory-sealed 2.60 tubeless tyres keep rolling seamlessly.",
				image: "/assets/images/bicycle/magnet/hero-blue.png",
				tag: "TUBELESS TECH",
				span: "col-span-2",
			},
			{
				title: "Aero Carbon-Grade Geometry",
				desc: "Hydro-formed frame lines reduce drag and make handling effortlessly light for kids.",
				image: "/assets/images/bicycle/magnet/hero-red.png",
				tag: "AERO CHASSIS",
			},
		],
		specsDetailed: [
			{
				category: "FRAME & GEOMETRY",
				subtitle: "Aerodynamic lightweight profile",
				items: [
					{ label: "Material", value: "Carbon-Grade Steel" },
					{
						label: "Finish",
						value: "Fluorescent UV-Resistant Gloss",
					},
				],
			},
			{
				category: "WHEELSET & BRAKES",
				subtitle: "Puncture-free daily commuting",
				items: [
					{
						label: "Tyre Specification",
						value: '2.60" Tubeless Puncture-Proof',
					},
					{ label: "Brakes", value: "Dual Caliper Smooth Action" },
				],
			},
		],
		reviews: [
			{
				id: "rev-4",
				name: "Sunil Narang",
				location: "Ludhiana",
				rating: 5,
				title: "Tubeless tyres are a game changer!",
				comment:
					"No puncture hassle at all. My son rides over our society garden gravel daily. The floro green color looks super eye-catching.",
				date: "3 weeks ago",
			},
		],
	},

	// ------------------------------------------------------------------------
	// 4. BOOMER
	// ------------------------------------------------------------------------
	{
		id: "boomer",
		isInStock: true,
		name: "Boomer",
		category: "Kids Bikes",
		categorySlug: "kids",
		price: 5499,
		riderHeight: "3'6\" – 4'4\" (106 – 132 cm)",
		sizes: ["14T", "16T", "20T"],
		tyreType: "Tubeless",
		tyreSize: "240",
		brakes: "Caliper",
		speeds: "Single Speed",
		ageGroup: "4-7 Years",
		frame: "Ergonomic Low-Step Steel",
		image: "/assets/images/bicycle/boomer/hero-blue.jpg",
		colors: [
			{
				name: "Navy Blue",
				hex: "#000080",
				image: "/assets/images/bicycle/boomer/hero-blue.jpg",
			},
			{
				name: "Fire Red",
				hex: "#E31E24",
				image: "/assets/images/bicycle/boomer/hero-red.png",
			},
			{
				name: "Black",
				hex: "#000000",
				image: "/assets/images/bicycle/boomer/hero-black.png",
			},
		],
		isPopular: true,
		tag: "Bestseller",
		desc: "The Novaine Boomer brings explosive fun and rugged durability with broad terrain-gripping tyres, cushioned saddle, and quick-adjust seatclamp.",

		bestFor: "Beginner riders, neighborhood cruising, maximum stability.",
		rideStyle: "Plush. Relaxed. Easy mount and dismount.",
		standsOut:
			'Ultra-low step-through frame with 3.00" high-volume cruiser tyres.',

		highlights: [
			{
				title: "Low-Standover Step-Through",
				desc: "Enables toddlers to step through and plant both feet firmly on the ground whenever needed.",
				image: "/assets/images/bicycle/boomer/hero-blue.jpg",
				tag: "STEP-THROUGH",
				span: "col-span-2",
			},
			{
				title: "Wide High-Volume 3.00 Tyres",
				desc: "Naturally dampens road vibrations across pavements, grass, and paving stones.",
				image: "/assets/images/bicycle/boomer/hero-red.png",
				tag: "FAT CRUISER",
			},
		],
		specsDetailed: [
			{
				category: "FRAME & SADDLE",
				subtitle: "Low-center-of-gravity engineering",
				items: [
					{ label: "Frame", value: "Low-Step Ergonomic Steel" },
					{ label: "Saddle", value: "Dual-Spring Wide Soft Foam" },
				],
			},
		],
		reviews: [
			{
				id: "rev-5",
				name: "Kavita Reddy",
				location: "Hyderabad",
				rating: 5,
				title: "So easy for my 5-year-old to step on and ride!",
				comment:
					"The low frame design made training without support wheels so much faster. Excellent balance.",
				date: "1 month ago",
			},
		],
	},

	// ------------------------------------------------------------------------
	// 5. Hunt
	// ------------------------------------------------------------------------
	{
		id: "hunt",
		isInStock: true,
		name: "Hunt",
		category: "Ranger Bikes",
		categorySlug: "ranger",
		price: 12999,
		riderHeight: "4'6\" – 5'8\" (137 – 172 cm)",
		sizes: ["24T", "26T"],
		tyreType: "Tyre Tube",
		tyreSize: "240",
		brakes: "Dual Disc",
		speeds: "Single Speed",
		ageGroup: "9+ Years & Adults",
		frame: "Hydroformed Steel MTB Frame",
		image: "/assets/images/bicycle/hunt/hero-black.png",
		colors: [
			{
				name: "Peacock Blue",
				hex: "#00a4b4",
				image: "/assets/images/bicycle/hunt/hero-black.png",
			},
			{
				name: "Crimson Red",
				hex: "#B91C1C",
				image: "/assets/images/bicycle/hunt/hero-red.png",
			},
			{
				name: "Dark Green",
				hex: "#006400",
				image: "/assets/images/bicycle/hunt/hero-green.png",
			},
		],
		isPopular: true,
		tag: "Flagship Ranger",
		desc: 'The Novaine Hunt is an all-terrain powerhouse equipped with aggressive tread 2.4" tyres.',

		bestFor:
			"Teenagers and adults looking for rugged, maintenance-free daily MTB riding.",
		rideStyle: "Forward-leaning. Aggressive. Heavy duty.",
		standsOut:
			'Hydroformed triangular frame with rugged 2.4" MTB knobby tread.',

		highlights: [
			{
				title: "Hydroformed Triangular Chassis",
				desc: "Heavy-gauge steel tubing with reinforced bottom bracket gusset designed for trail endurance.",
				image: "/assets/images/bicycle/hunt/hero-green.png",
				tag: "MTB CHASSIS",
				span: "col-span-2",
			},
		],
		specsDetailed: [
			{
				category: "CHASSIS & TYRES",
				subtitle: "Ranger all-terrain build",
				items: [
					{
						label: "Frame",
						value: "Oversized Hydroformed Steel MTB",
					},
					{ label: "Tyres", value: '2.40" Heavy Knobby Tread' },
				],
			},
		],
		reviews: [
			{
				id: "rev-6",
				name: "Vikas Garg",
				location: "Amritsar",
				rating: 5,
				title: "Heavy duty bicycle for daily commute.",
				comment:
					"Extremely tough build. I use it for daily morning fitness rides. Great value.",
				date: "2 weeks ago",
			},
		],
	},

	// ------------------------------------------------------------------------
	// 6. CYCLONE
	// ------------------------------------------------------------------------
	{
		id: "cyclone",
		isInStock: true,
		name: "Cyclone",
		category: "Ranger Bikes",
		categorySlug: "ranger",
		price: 6999,
		riderHeight: "4'6\" – 5'8\" (137 – 172 cm)",
		sizes: ["24T", "26T"],
		tyreType: "Tyre Tube",
		tyreSize: "240",
		brakes: "Caliper",
		speeds: "Single Speed",
		ageGroup: "9+ Years & Adults",
		frame: "Hydroformed Steel MTB Frame",
		image: "/assets/images/bicycle/cyclone/hero-black.png",
		colors: [
			{
				name: "Black",
				hex: "#000000",
				image: "/assets/images/bicycle/cyclone/hero-black.png",
			},
			{
				name: "Pink",
				hex: "#CC338B",
				image: "/assets/images/bicycle/cyclone/hero-pink.png",
			},
			{
				name: "Sea Green",
				hex: "#37F5FB",
				image: "/assets/images/bicycle/cyclone/hero-seagreen.png",
			},
		],
		isPopular: true,
		tag: "Flagship Ranger",
		desc: 'The Novaine Cyclone is an all-terrain powerhouse equipped with aggressive tread 2.4" tyres.',

		bestFor:
			"Teenagers and adults looking for rugged, maintenance-free daily MTB riding.",
		rideStyle: "Forward-leaning. Aggressive. Heavy duty.",
		standsOut:
			'Hydroformed triangular frame with rugged 2.4" MTB knobby tread.',

		highlights: [
			{
				title: "Hydroformed Triangular Chassis",
				desc: "Heavy-gauge steel tubing with reinforced bottom bracket gusset designed for trail endurance.",
				image: "/assets/images/bicycle/cyclone/hero-seagreen.png",
				tag: "MTB CHASSIS",
				span: "col-span-2",
			},
		],
		specsDetailed: [
			{
				category: "CHASSIS & TYRES",
				subtitle: "Ranger all-terrain build",
				items: [
					{
						label: "Frame",
						value: "Oversized Hydroformed Steel MTB",
					},
					{ label: "Tyres", value: '2.40" Heavy Knobby Tread' },
				],
			},
		],
		reviews: [
			{
				id: "rev-6",
				name: "Vikas Garg",
				location: "Amritsar",
				rating: 5,
				title: "Heavy duty bicycle for daily commute.",
				comment:
					"Extremely tough build. I use it for daily morning fitness rides. Great value.",
				date: "2 weeks ago",
			},
		],
	},

	// ------------------------------------------------------------------------
	// 7. ACTIVE ALPHA
	// ------------------------------------------------------------------------
	{
		id: "alpha",
		isInStock: true,
		name: "Active Alpha",
		category: "Ranger Bikes",
		categorySlug: "ranger",
		price: 7499,
		riderHeight: "4'8\" – 6'0\" (142 – 183 cm)",
		sizes: ["24T", "26T"],
		tyreType: "Tyre Tube",
		tyreSize: "240",
		brakes: "Caliper",
		speeds: "Single Speed",
		ageGroup: "10+ Years & Adults",
		frame: "Modern Progressive Hardtail",
		image: "/assets/images/bicycle/alpha/hero-black.png",
		colors: [
			{
				name: "Red",
				hex: "#FF0000",
				image: "/assets/images/bicycle/alpha/hero-red.png",
			},
			{
				name: "Black",
				hex: "#000000",
				image: "/assets/images/bicycle/alpha/hero-black.png",
			},
		],
		isPopular: true,
		tag: "Popular Ranger",
		desc: "Unleash unstoppable momentum with Novaine Active Alpha — razor-sharp styling, internal cable routing look, and ultra-durable steel chassis manufactured at Ludhiana facility.",

		bestFor: "Fast urban fitness, college commuting & trail sprinting.",
		rideStyle: "Progressive hardtail geometry with wide cockpit leverage.",
		standsOut:
			"Internal-route look aero down-tube & electric neon racing aesthetics.",

		highlights: [
			{
				title: "Progressive Trail Hardtail",
				desc: "Longer wheelbase and slacker head angle provide high-speed stability across broken urban roads.",
				image: "/assets/images/bicycle/alpha/hero-black.png",
				tag: "TRAIL GEOMETRY",
				span: "col-span-2",
			},
		],
		specsDetailed: [
			{
				category: "CHASSIS & COCKPIT",
				subtitle: "Modern progressive ergonomics",
				items: [
					{
						label: "Frame",
						value: "Progressive Hardtail Aero-Shaped Steel",
					},
					{
						label: "Handlebars",
						value: "680mm Oversized Flat Trail Bar",
					},
				],
			},
		],
		reviews: [
			{
				id: "rev-7",
				name: "Harish Patel",
				location: "Ahmedabad",
				rating: 5,
				title: "Looks like a 20k imported bike!",
				comment:
					"The neon yellow and black color combination turns heads everywhere. Super smooth pedaling.",
				date: "3 weeks ago",
			},
		],
	},
];
