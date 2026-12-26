"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Product, PRODUCTS } from "@/data/products";
import {
	ArrowRight,
	Sparkles,
	Compass,
	Target,
	CheckCircle2,
} from "lucide-react";

interface ConsiderTheseCardsProps {
	currentProduct: Product;
}

export default function ConsiderTheseCards({
	currentProduct,
}: ConsiderTheseCardsProps) {
	// Pick current product + up to 3 alternate bicycles
	const alternatives = PRODUCTS.filter(
		(p) => p.id !== currentProduct.id,
	).slice(0, 3);
	const comparisonList = [currentProduct, ...alternatives];

	return (
		<section
			id="compare"
			className="mt-20 pt-16 border-t border-gray-200 scroll-mt-28"
		>
			{/* Section Header */}
			<div className="max-w-3xl mx-auto mb-14 px-4">
				<p className="text-xs uppercase tracking-widest text-novaine-purple font-bold mb-2">
					Compare Lineup
				</p>
				<h2 className="text-3xl sm:text-4xl font-black text-gray-950 uppercase tracking-tight">
					If not{" "}
					<span className="text-novaine-purple">
						{currentProduct.name}
					</span>
					, consider these
				</h2>
				<p className="text-sm sm:text-base text-gray-600 mt-3 max-w-xl mx-auto font-medium">
					Every Novaine model is engineered for a specific rider.
					Compare key dynamics to find your exact match.
				</p>
			</div>

			{/* Comparison Cards Grid */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
					{comparisonList.map((bike) => {
						const isCurrent = bike.id === currentProduct.id;

						return (
							<div
								key={bike.id}
								className={`py-5 group relative flex flex-col rounded-2xl transition-all duration-300 ${
									isCurrent
										? "bg-novaine-purple-light border-novaine-purple ring-4 ring-novaine-purple shadow-xl z-10"
										: "bg-white border border-gray-200/90 hover:border-gray-300 hover:shadow-lg hover:-translate-y-0.5"
								}`}
							>
								<div className="px-5 pb-6 flex-1 flex flex-col">
									<h3 className={`text-xl font-black uppercase ${isCurrent ? "text-novaine-purple" : "text-gray-950"} tracking-tight leading-tight`}>
										{bike.name}
									</h3>

									<div className="space-y-3.5 text-xs flex-1">
										<div className="rounded-xl p-3">
											<div className="flex items-center gap-1.5 text-base font-black uppercase tracking-widest text-gray-600 mb-1">
												Best For
											</div>
											<p className="text-gray-800 leading-snug text-sm">
												{bike.bestFor ||
													"Everyday Urban & Daily Commute"}
											</p>
										</div>

										<div className="p-3">
											<div className="flex items-center gap-1.5 text-base font-black uppercase tracking-widest text-gray-600 mb-1">
												Ride Style
											</div>
											<p className="text-gray-800 leading-snug text-sm">
												{bike.rideStyle ||
													"Upright, Ergonomic & Confident"}
											</p>
										</div>

										<div className="p-3">
											<div className="flex items-center gap-1.5 text-base font-black uppercase tracking-widest text-gray-600 mb-1">
												What Stands Out
											</div>
											<p className="text-gray-800 leading-snug text-sm">
												{bike.standsOut ||
													"Ultra-durable frame & precision braking"}
											</p>
										</div>
									</div>

									<div className="relative w-full h-44 sm:h-48 rounded-xl bg-gradient-to-b from-gray-50 to-gray-100/70 p-4 flex items-center justify-center overflow-hidden border border-gray-100">
										<Image
											src={bike.image}
											alt={bike.name}
											fill
											sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
											className="object-contain p-2 drop-shadow-md group-hover:scale-105 transition-transform duration-300 ease-out"
										/>
									</div>

									<div className="mt-5 pt-3">
										{isCurrent ? (
											<div className="w-full py-2.5 px-4 rounded-xl bg-purple-100/70 border border-purple-200/80 text-novaine-purple font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 cursor-default">
												<span>Currently Viewing</span>
											</div>
										) : (
											<Link
												href={`/bicycles/${bike.id}`}
												className="w-full py-2.5 px-4 rounded-xl bg-gray-950 hover:bg-novaine-purple text-white font-bold text-xs uppercase tracking-wider text-center transition-all duration-200 flex items-center justify-center gap-2 group/btn shadow-sm hover:shadow-md"
											>
												<span>Explore {bike.name}</span>
												<ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
											</Link>
										)}
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
