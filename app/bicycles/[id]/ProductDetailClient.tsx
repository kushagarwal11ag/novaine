"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import { Product, ProductVariant, ProductColor } from "@/data/products";
import ProductGallery from "@/components/ProductGallery";
import BicycleSuggestions from "@/components/BicycleSuggestions";
import { useEnquiry } from "@/context/EnquiryContext";
import {
	Send,
	Sliders,
	CircleDot,
	Star,
	CheckCircle,
	Ruler,
	ChevronDown,
} from "lucide-react";

export default function ProductDetailPage({ product }: { product: Product }) {
	const primaryBtnRef = useRef<HTMLButtonElement>(null);
	const { openEnquiry } = useEnquiry();

	const [showStickyBar, setShowStickyBar] = useState(false);

	// Accordion open/close states for "The Build Behind"
	const [openSpecCategory, setOpenSpecCategory] = useState<number>(0);

	const [selectedSize, setSelectedSize] = useState<string>(
		product.sizes[0] || "14T",
	);
	const [selectedTyreType, setSelectedTyreType] = useState<string>("");
	const [selectedTyreSize, setSelectedTyreSize] = useState<string>("");
	const [selectedBrakeType, setSelectedBrakeType] = useState<string>("");
	const [selectedColor, setSelectedColor] = useState<ProductColor>(
		product.colors?.[0] || {
			name: "Standard",
			hex: "#333",
			image: product.image,
		},
	);

	// IntersectionObserver for mobile sticky bar
	useEffect(() => {
		const target = primaryBtnRef.current;
		if (!target) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				setShowStickyBar(
					!entry.isIntersecting && entry.boundingClientRect.top < 0,
				);
			},
			{ threshold: 0.1 },
		);

		observer.observe(target);
		return () => observer.disconnect();
	}, []);

	const hasVariants = Boolean(
		product.variants && product.variants.length > 0,
	);

	// Available Tyre Types for selected Wheel Size
	const availableTyreTypes = useMemo(() => {
		if (!hasVariants) return [];
		const types = new Set<string>();
		product.variants?.forEach((v) => {
			if (v.wheelSize === selectedSize && v.tyreType) {
				types.add(v.tyreType);
			}
		});
		return Array.from(types);
	}, [product, selectedSize, hasVariants]);

	useEffect(() => {
		if (availableTyreTypes.length > 0) {
			if (!availableTyreTypes.includes(selectedTyreType)) {
				setSelectedTyreType(availableTyreTypes[0]);
			}
		} else {
			setSelectedTyreType("");
		}
	}, [availableTyreTypes, selectedTyreType]);

	// Available Tyre Sizes
	const availableTyreSizes = useMemo(() => {
		if (!hasVariants) return [];
		const sizes = new Set<string>();
		product.variants?.forEach((v) => {
			if (
				v.wheelSize === selectedSize &&
				(!selectedTyreType || v.tyreType === selectedTyreType) &&
				v.tyreSize
			) {
				sizes.add(v.tyreSize);
			}
		});
		return Array.from(sizes);
	}, [product, selectedSize, selectedTyreType, hasVariants]);

	useEffect(() => {
		if (availableTyreSizes.length > 0) {
			if (!availableTyreSizes.includes(selectedTyreSize)) {
				setSelectedTyreSize(availableTyreSizes[0]);
			}
		} else {
			setSelectedTyreSize("");
		}
	}, [availableTyreSizes, selectedTyreSize]);

	// Available Brake Types
	const availableBrakeTypes = useMemo(() => {
		if (!hasVariants) return [];
		const brakes = new Set<string>();
		product.variants?.forEach((v) => {
			if (
				v.wheelSize === selectedSize &&
				(!selectedTyreType || v.tyreType === selectedTyreType) &&
				(!selectedTyreSize || v.tyreSize === selectedTyreSize) &&
				v.brakeType
			) {
				brakes.add(v.brakeType);
			}
		});
		return Array.from(brakes);
	}, [
		product,
		selectedSize,
		selectedTyreType,
		selectedTyreSize,
		hasVariants,
	]);

	useEffect(() => {
		if (availableBrakeTypes.length > 0) {
			if (!availableBrakeTypes.includes(selectedBrakeType)) {
				setSelectedBrakeType(availableBrakeTypes[0]);
			}
		} else {
			setSelectedBrakeType("");
		}
	}, [availableBrakeTypes, selectedBrakeType]);

	const effectiveTyreType =
		selectedTyreType || product.tyreType || "Standard";
	const effectiveTyreSize = selectedTyreSize || product.tyreSize || "";
	const effectiveBrakes = selectedBrakeType || product.brakes;

	// Single source formatted price
	const formattedPrice = useMemo(() => {
		return `₹${product.price.toLocaleString("en-IN")}`;
	}, [product.price]);

	const fullConfigString = useMemo(() => {
		let config = `${product.name} (Size: ${selectedSize}`;
		if (effectiveTyreType) config += ` | Tyre: ${effectiveTyreType}`;
		if (effectiveTyreSize) config += ` ${effectiveTyreSize}`;
		if (effectiveBrakes) config += ` | Brakes: ${effectiveBrakes}`;
		if (selectedColor) config += ` | Color: ${selectedColor.name}`;
		config += ` | Price: ${formattedPrice})`;
		return config;
	}, [
		product.name,
		formattedPrice,
		selectedSize,
		effectiveTyreType,
		effectiveTyreSize,
		effectiveBrakes,
		selectedColor,
	]);

	const handleColorChange = (c: ProductColor) => {
		if (c.name === selectedColor.name) return;
		setSelectedColor(c);
	};

	return (
		<div className="bg-gray-50 min-h-screen pb-24">
			{/* ============================================================ */}
			{/* CLEAN STICKY SUB-NAV (MINIMALIST JUMP LINKS ONLY)            */}
			{/* ============================================================ */}
			<div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-2xs">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-2 sm:gap-6 h-12 overflow-x-auto no-scrollbar text-xs font-black uppercase tracking-wider">
					<a
						href="#overview"
						className="px-3 py-1.5 rounded-full hover:bg-gray-100 text-gray-600 hover:text-novaine-purple transition-all shrink-0"
					>
						Overview
					</a>
					<a
						href="#highlights"
						className="px-3 py-1.5 rounded-full hover:bg-gray-100 text-gray-600 hover:text-novaine-purple transition-all shrink-0"
					>
						Highlights
					</a>
					<a
						href="#specs"
						className="px-3 py-1.5 rounded-full hover:bg-gray-100 text-gray-600 hover:text-novaine-purple transition-all shrink-0"
					>
						The Build Behind
					</a>
					<a
						href="#compare"
						className="px-3 py-1.5 rounded-full hover:bg-gray-100 text-gray-600 hover:text-novaine-purple transition-all shrink-0"
					>
						Compare
					</a>
					<a
						href="#reviews"
						className="px-3 py-1.5 rounded-full hover:bg-gray-100 text-gray-600 hover:text-novaine-purple transition-all shrink-0"
					>
						Reviews
					</a>
				</div>
			</div>

			{/* ============================================================ */}
			{/* OVERVIEW: HERO GALLERY & CONFIGURATOR                        */}
			{/* ============================================================ */}
			<div
				id="overview"
				className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-28"
			>
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
					{/* LEFT COLUMN: Gallery */}
					<div>
						<ProductGallery
							product={product}
							selectedColorName={selectedColor.name}
							onSelectColor={(colorName) => {
								const matched = product.colors?.find(
									(c) => c.name === colorName,
								);
								if (matched) setSelectedColor(matched);
							}}
						/>
					</div>

					{/* RIGHT COLUMN: Configurator & Price */}
					<div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
						<div>
							<div className="flex items-center justify-between gap-3 flex-wrap">
								<span className="text-xs font-bold uppercase tracking-wider text-novaine-purple bg-novaine-purple-light px-3 py-1 rounded-full">
									{product.category}
								</span>

								{/* Showroom Price */}
								<div className="flex items-baseline gap-1.5">
									<span className="text-xs text-gray-500 font-medium">
										Showroom Price:
									</span>
									<span className="text-2xl sm:text-3xl font-black text-gray-950">
										{formattedPrice}
									</span>
								</div>
							</div>

							<h1 className="text-3xl sm:text-4xl font-black text-gray-950 mt-3 tracking-tight">
								{product.name}
							</h1>
							<p className="text-xs sm:text-sm font-semibold text-gray-500 mt-1">
								{product.tag} • {product.ageGroup}
							</p>
						</div>

						<p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
							{product.desc}
						</p>

						{/* CONFIGURATOR (NO FORCED SCROLL ON OPTION CLICKS!) */}
						<div className="bg-gray-50/80 border border-gray-200/80 rounded-2xl p-5 space-y-4 text-xs">
							<div className="flex items-center justify-between font-bold text-gray-900 pb-2 border-b border-gray-200/60">
								<div className="flex items-center gap-2">
									<Sliders className="w-4 h-4 text-novaine-purple" />
									<span>Select Your Build & Options</span>
								</div>

								<div className="flex items-center gap-1 text-[11px] font-semibold text-novaine-purple">
									<Ruler className="w-3.5 h-3.5" />
									<span>Fits: {product.riderHeight}</span>
								</div>
							</div>

							{/* 1. Wheel Size Options */}
							{product.sizes && product.sizes.length > 0 && (
								<div>
									<div className="font-semibold text-gray-700 mb-1.5 flex items-center justify-between">
										<span>Wheel Size:</span>
										<span className="font-bold text-novaine-purple">
											{selectedSize}
										</span>
									</div>
									<div className="flex flex-wrap gap-2">
										{product.sizes.map((size) => (
											<button
												key={size}
												type="button"
												onClick={() =>
													setSelectedSize(size)
												}
												className={`px-3.5 py-1.5 rounded-lg font-bold border transition-all cursor-pointer ${
													selectedSize === size
														? "bg-novaine-purple text-white border-novaine-purple shadow-sm ring-2 ring-novaine-purple/20"
														: "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
												}`}
											>
												{size}
											</button>
										))}
									</div>
								</div>
							)}

							{/* 2. Tyre Type Selector */}
							{availableTyreTypes.length > 1 && (
								<div>
									<div className="font-semibold text-gray-700 mb-1.5 flex items-center justify-between">
										<span>Tyre Type:</span>
										<span className="font-bold text-novaine-purple">
											{selectedTyreType}
										</span>
									</div>
									<div className="flex flex-wrap gap-2">
										{availableTyreTypes.map((tType) => (
											<button
												key={tType}
												type="button"
												onClick={() =>
													setSelectedTyreType(tType)
												}
												className={`px-3.5 py-1.5 rounded-lg font-bold border transition-all cursor-pointer ${
													selectedTyreType === tType
														? "bg-gray-900 text-white border-gray-900 shadow-sm"
														: "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
												}`}
											>
												{tType}
											</button>
										))}
									</div>
								</div>
							)}

							{/* 3. Tyre Width Selector */}
							{availableTyreSizes.length > 1 && (
								<div>
									<div className="font-semibold text-gray-700 mb-1.5 flex items-center justify-between">
										<span>Tyre Width / Profile:</span>
										<span className="font-bold text-novaine-purple">
											{selectedTyreSize}
										</span>
									</div>
									<div className="flex flex-wrap gap-2">
										{availableTyreSizes.map((tSize) => (
											<button
												key={tSize}
												type="button"
												onClick={() =>
													setSelectedTyreSize(tSize)
												}
												className={`px-3.5 py-1.5 rounded-lg font-bold border transition-all cursor-pointer ${
													selectedTyreSize === tSize
														? "bg-gray-900 text-white border-gray-900 shadow-sm"
														: "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
												}`}
											>
												{tSize}
											</button>
										))}
									</div>
								</div>
							)}

							{/* 4. Brake Type Selector */}
							{availableBrakeTypes.length > 1 && (
								<div>
									<div className="font-semibold text-gray-700 mb-1.5 flex items-center justify-between">
										<span>Braking System:</span>
										<span className="font-bold text-novaine-purple">
											{selectedBrakeType}
										</span>
									</div>
									<div className="flex flex-wrap gap-2">
										{availableBrakeTypes.map((bType) => (
											<button
												key={bType}
												type="button"
												onClick={() =>
													setSelectedBrakeType(bType)
												}
												className={`px-3.5 py-1.5 rounded-lg font-bold border transition-all cursor-pointer ${
													selectedBrakeType === bType
														? "bg-novaine-yellow text-gray-950 border-novaine-yellow shadow-sm font-black"
														: "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
												}`}
											>
												{bType}
											</button>
										))}
									</div>
								</div>
							)}

							{/* Standard Equipment Badges */}
							{(!hasVariants ||
								(availableTyreTypes.length <= 1 &&
									availableBrakeTypes.length <= 1)) && (
								<div className="pt-2 border-t border-gray-200/60">
									<span className="font-semibold text-[11px] text-gray-500 uppercase tracking-wider block mb-2">
										Standard Factory Equipment:
									</span>
									<div className="flex flex-wrap gap-2">
										{effectiveTyreType && (
											<span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg font-bold text-gray-800 shadow-2xs">
												<CircleDot className="w-3.5 h-3.5 text-novaine-purple" />
												{effectiveTyreType}{" "}
												{effectiveTyreSize
													? `(${effectiveTyreSize})`
													: ""}
											</span>
										)}
										{effectiveBrakes && (
											<span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg font-bold text-gray-800 shadow-2xs">
												<CircleDot className="w-3.5 h-3.5 text-novaine-yellow" />
												{effectiveBrakes} Brakes
											</span>
										)}
									</div>
								</div>
							)}

							{/* Color Swatches */}
							{product.colors && product.colors.length > 0 && (
								<div className="pt-2 border-t border-gray-200/60">
									<div className="font-semibold text-gray-700 mb-2 flex items-center justify-between">
										<span>Selected Color:</span>
										<span className="font-bold text-novaine-purple">
											{selectedColor.name}
										</span>
									</div>
									<div className="flex gap-2.5">
										{product.colors.map((c) => (
											<button
												key={c.name}
												type="button"
												title={c.name}
												onClick={() =>
													handleColorChange(c)
												}
												style={{
													backgroundColor: c.hex,
												}}
												className={`w-7 h-7 rounded-full border-2 border-white shadow transition-transform cursor-pointer ${
													selectedColor.name ===
													c.name
														? "ring-2 ring-novaine-purple scale-110"
														: "hover:scale-105"
												}`}
											/>
										))}
									</div>
								</div>
							)}
						</div>

						{/* Primary Action Button */}
						<div>
							<button
								ref={primaryBtnRef}
								id="primary-enquiry-btn"
								type="button"
								onClick={() => openEnquiry(fullConfigString)}
								className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-xs sm:text-sm font-bold py-4 px-6 rounded-2xl shadow-md transition-all cursor-pointer"
							>
								<Send className="w-4 h-4" /> Enquire for this
								Model & Config
							</button>
						</div>
					</div>
				</div>

				{/* ======================================================== */}
				{/* SECTION 1: VALUE STACK (BENTO-GRID LAYOUT)   */}
				{/* ======================================================== */}
				{product.highlights && product.highlights.length > 0 && (
					<section
						id="highlights"
						className="mt-20 pt-16 border-t border-gray-200 scroll-mt-28"
					>
						<div className="text-center max-w-3xl mx-auto mb-14">
							<span className="text-xs font-bold uppercase tracking-widest text-novaine-purple bg-novaine-purple-light px-3.5 py-1 rounded-full">
								Value Stack
							</span>
							<h2 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 uppercase tracking-tight">
								Engineered{" "}
								<span className="text-novaine-purple">
									Highlights
								</span>
							</h2>
							<p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 mt-2">
								BUILT FOR RELIABLE ADVENTURES. THE DETAILS THAT
								MAKE THE DIFFERENCE.
							</p>
						</div>

						{/* Asymmetric Bento-Grid Layout */}
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{product.highlights.map((item, idx) => {
								const isWide = item.span === "col-span-2";

								return (
									<div
										key={idx}
										className={`group bg-white rounded-3xl border border-gray-200 hover:border-novaine-purple/50 shadow-sm hover:shadow-2xl transition-all duration-500 p-6 flex flex-col justify-between overflow-hidden relative ${
											isWide ? "lg:col-span-2" : ""
										}`}
									>
										{/* Text content */}
										<div className="z-10 mb-4">
											<span className="text-[10px] font-black uppercase tracking-wider text-novaine-purple bg-novaine-purple-light px-2.5 py-1 rounded-md mb-3 inline-block">
												{item.tag}
											</span>
											<h3 className="text-2xl font-black text-gray-950 uppercase tracking-tight mb-2">
												{item.title}
											</h3>
											<p className="text-xs text-gray-600 font-medium leading-relaxed max-w-md">
												{item.desc}
											</p>
										</div>

										{/* High-Res Image Showcase */}
										<div
											className={`relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100/40 p-3 flex items-center justify-center ${
												isWide ? "h-64 sm:h-72" : "h-56"
											}`}
										>
											<Image
												src={item.image}
												alt={item.title}
												width={500}
												height={350}
												className="max-h-[92%] max-w-[92%] object-contain drop-shadow-sm group-hover:scale-105 transition-all duration-500"
											/>
										</div>
									</div>
								);
							})}
						</div>
					</section>
				)}

				{/* ======================================================== */}
				{/* SECTION 2: THE BUILD BEHIND (ACCORDION & CHASSIS)*/}
				{/* ======================================================== */}
				{product.specsDetailed && product.specsDetailed.length > 0 && (
					<section
						id="specs"
						className="mt-20 pt-16 border-t border-gray-200 scroll-mt-28"
					>
						<div className="bg-gray-950 text-white rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
							{/* Background Bicycle Chassis Watermark */}
							<div className="absolute right-0 bottom-0 top-0 w-full lg:w-1/2 opacity-15 pointer-events-none flex items-center justify-end p-6">
								<Image
									src={product.image}
									alt="Chassis Build"
									width={700}
									height={500}
									className="object-contain"
								/>
							</div>

							<div className="relative z-10 max-w-4xl">
								{/* Section Heading */}
								<div className="mb-10">
									<h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-none">
										The build behind <br />
										<span className="text-novaine-yellow">
											{product.name}
										</span>
									</h2>
									<p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gray-400 mt-3">
										THE DETAILS THAT DEFINE THE BUILD.
									</p>
								</div>

								{/* Interactive Feature Accordion Boxes */}
								<div className="space-y-4 max-h-64 overflow-y-auto no-scrollbar">
									{product.specsDetailed.map((cat, idx) => {
										const isOpen = openSpecCategory === idx;

										return (
											<div
												key={idx}
												onClick={() =>
													setOpenSpecCategory(
														isOpen ? -1 : idx,
													)
												}
												className={`rounded-2xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer backdrop-blur-md ${
													isOpen
														? "bg-white/15 border-novaine-yellow shadow-lg"
														: "bg-white/5 border-white/10 hover:border-white/30"
												}`}
											>
												<div className="flex items-center justify-between gap-4">
													<h3 className="text-base sm:text-lg font-black uppercase tracking-wider text-white">
														{cat.category}
													</h3>
													<ChevronDown
														className={`w-5 h-5 text-novaine-yellow transition-transform duration-300 ${
															isOpen
																? "rotate-180"
																: ""
														}`}
													/>
												</div>

												{isOpen && (
													<div className="mt-4 pt-4 border-t border-white/10 space-y-2">
														<p className="text-xs text-gray-300 font-medium mb-3">
															{cat.subtitle}
														</p>
														<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
															{cat.items.map(
																(
																	item,
																	itemIdx,
																) => (
																	<div
																		key={
																			itemIdx
																		}
																		className="flex items-center gap-2"
																	>
																		<span className="text-novaine-yellow font-black">
																			•
																		</span>
																		<span className="text-gray-400 font-semibold">
																			{
																				item.label
																			}
																			:
																		</span>
																		<span className="text-white font-bold">
																			{
																				item.value
																			}
																		</span>
																	</div>
																),
															)}
														</div>
													</div>
												)}
											</div>
										);
									})}
								</div>
							</div>
						</div>
					</section>
				)}

				{/* ======================================================== */}
				{/* SECTION 3: IF NOT [MODEL], CONSIDER THESE (COMPARE)      */}
				{/* ======================================================== */}
				<BicycleSuggestions currentProduct={product} />

				{/* ======================================================== */}
				{/* SECTION 4: CUSTOMER REVIEWS                              */}
				{/* ======================================================== */}
				{product.reviews && product.reviews.length > 0 && (
					<section
						id="reviews"
						className="mt-20 pt-16 border-t border-gray-200 scroll-mt-28"
					>
						<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
							<div>
								<span className="text-xs font-bold uppercase tracking-widest text-novaine-purple bg-novaine-purple-light px-3.5 py-1 rounded-full">
									Social Proof
								</span>
								<h2 className="text-2xl sm:text-3xl font-black text-gray-950 mt-2 tracking-tight">
									Rider & Parent{" "}
									<span className="text-novaine-purple">
										Feedback
									</span>
								</h2>
							</div>

							<div className="flex items-center gap-3 bg-white border border-gray-200 px-4 py-2.5 rounded-2xl shadow-2xs">
								<div className="flex text-amber-400">
									{[...Array(5)].map((_, i) => (
										<Star
											key={i}
											className="w-4 h-4 fill-amber-400"
										/>
									))}
								</div>
								<span className="text-xs font-black text-gray-900">
									4.9 / 5.0 (Verified Riders)
								</span>
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							{product.reviews.map((rev) => (
								<div
									key={rev.id}
									className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm flex flex-col justify-between"
								>
									<div>
										<div className="flex text-amber-400 mb-3">
											{[...Array(rev.rating)].map(
												(_, i) => (
													<Star
														key={i}
														className="w-4 h-4 fill-amber-400"
													/>
												),
											)}
										</div>

										<h3 className="font-bold text-gray-950 text-sm mb-2">
											"{rev.title}"
										</h3>
										<p className="text-xs text-gray-600 leading-relaxed">
											{rev.comment}
										</p>
									</div>

									<div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px]">
										<div className="flex items-center gap-1.5 font-bold text-gray-900">
											<CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
											<span>{rev.name}</span>
										</div>
										<span className="text-gray-400">
											{rev.location}
										</span>
									</div>
								</div>
							))}
						</div>
					</section>
				)}
			</div>

			{/* ============================================================ */}
			{/* MOBILE STICKY BOTTOM ENQUIRE BAR                            */}
			{/* ============================================================ */}
			<div
				className={`fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 sm:p-4 z-40 lg:hidden shadow-2xl transition-transform duration-300 ease-in-out ${
					showStickyBar
						? "translate-y-0"
						: "translate-y-full pointer-events-none"
				}`}
			>
				<div className="max-w-md mx-auto flex items-center justify-between gap-3">
					<div className="flex items-center gap-2.5 min-w-0">
						<div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 p-1">
							<Image
								src={selectedColor.image || product.image}
								alt={product.name}
								width={40}
								height={40}
								className="object-contain"
							/>
						</div>
						<div className="min-w-0">
							<div className="text-xs font-black text-gray-950 truncate">
								{product.name} ({selectedSize})
							</div>
							<div className="text-[11px] font-bold text-novaine-purple">
								{formattedPrice}
							</div>
						</div>
					</div>

					<button
						type="button"
						onClick={() => openEnquiry(fullConfigString)}
						className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow transition-all shrink-0 cursor-pointer"
					>
						<Send className="w-3.5 h-3.5" /> Enquire
					</button>
				</div>
			</div>
		</div>
	);
}
