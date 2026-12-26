"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Product } from "@/data/products";
import { Eye } from "lucide-react";

interface GalleryViewItem {
	id: string;
	title: string;
	url: string;
	colorName: string;
}

interface ProductGalleryProps {
	product: Product;
	selectedColorName: string;
	onSelectColor?: (colorName: string) => void;
}

export default function ProductGallery({
	product,
	selectedColorName,
	onSelectColor,
}: ProductGalleryProps) {
	// Focus strictly on full bicycle color hero views
	const galleryItems: GalleryViewItem[] = useMemo(() => {
		return product.colors.map((c) => ({
			id: `color-${c.name}`,
			title: `${c.name} Profile`,
			url: c.image || product.image,
			colorName: c.name,
		}));
	}, [product]);

	const [activeItem, setActiveItem] = useState<GalleryViewItem>(
		galleryItems.find((item) => item.colorName === selectedColorName) ||
			galleryItems[0],
	);
	const [isSwitching, setIsSwitching] = useState(false);

	// Sync gallery when color swatch changes in right panel
	useEffect(() => {
		const matched = galleryItems.find(
			(item) => item.colorName === selectedColorName,
		);
		if (matched && matched.id !== activeItem.id) {
			setIsSwitching(true);
			setActiveItem(matched);
		}
	}, [selectedColorName, galleryItems, activeItem.id]);

	// Preload photos
	useEffect(() => {
		galleryItems.forEach((item) => {
			if (item.url && typeof window !== "undefined") {
				const img = new window.Image();
				img.src = item.url;
			}
		});
	}, [galleryItems]);

	// Timeout safety
	useEffect(() => {
		if (isSwitching) {
			const t = setTimeout(() => setIsSwitching(false), 800);
			return () => clearTimeout(t);
		}
	}, [isSwitching]);

	const handleSelect = (item: GalleryViewItem) => {
		if (item.id === activeItem.id) return;
		setIsSwitching(true);
		setActiveItem(item);
		if (onSelectColor) onSelectColor(item.colorName);
	};

	return (
		<div className="bg-white rounded-3xl border border-gray-200 p-4 sm:p-6 shadow-sm lg:sticky top-24 space-y-3 sm:space-y-4">
			{/* Main Bicycle Stage */}
			<div className="relative w-full h-64 sm:h-80 md:h-96 bg-gradient-to-b from-gray-50 via-gray-100/30 to-white rounded-2xl overflow-hidden flex items-center justify-center p-3 sm:p-4">
				<div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-gray-200/80 shadow-xs">
					<Eye className="w-3.5 h-3.5 text-novaine-purple" />
					<span className="text-[11px] font-bold text-gray-800">
						{activeItem.title}
					</span>
				</div>

				{isSwitching && (
					<div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center z-30 transition-opacity">
						<div className="w-8 h-8 rounded-full border-2 border-gray-300 border-t-novaine-purple animate-spin" />
					</div>
				)}

				<Image
					key={activeItem.url}
					src={activeItem.url}
					alt={`${product.name} - ${activeItem.title}`}
					width={650}
					height={480}
					priority
					onLoad={() => setIsSwitching(false)}
					onError={() => setIsSwitching(false)}
					className={`max-h-[92%] max-w-[92%] object-contain transition-all duration-300 drop-shadow-md ${
						isSwitching
							? "opacity-30 scale-98"
							: "opacity-100 scale-100"
					}`}
				/>
			</div>

			{/* Color Thumbnail Filmstrip */}
			{galleryItems.length > 1 && (
				<div>
					<div className="flex items-center justify-between text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
						<span>Color Variations ({galleryItems.length})</span>
						<span className="text-novaine-purple font-semibold">
							Select to view
						</span>
					</div>

					<div className="flex items-center gap-2.5 overflow-x-auto p-1 no-scrollbar">
						{galleryItems.map((item) => {
							const isActive = item.id === activeItem.id;
							return (
								<button
									key={item.id}
									type="button"
									onClick={() => handleSelect(item)}
									className={`group relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 p-1 bg-gray-50 shrink-0 transition-all cursor-pointer overflow-hidden ${
										isActive
											? "border-novaine-purple ring-2 ring-novaine-purple/20 shadow-sm scale-105"
											: "border-gray-200 hover:border-gray-400 opacity-80 hover:opacity-100"
									}`}
									title={item.title}
								>
									<Image
										src={item.url}
										alt={item.title}
										width={80}
										height={80}
										className="w-full h-full object-contain"
									/>
								</button>
							);
						})}
					</div>
					<div className="py-2 flex items-center justify-between text-[11px] font-bold text-gray-400 tracking-wider mb-2">
						The provided images are for illustrative purposes only.
						Actual product may differ.
					</div>
				</div>
			)}
		</div>
	);
}
