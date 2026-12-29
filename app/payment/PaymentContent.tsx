"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import PassCard from "../../components/ui/TicketCard";
import HoverLink from "@/components/ui/HoverLink";
import "./../pass/pass.css";
import { useESummitAuth } from "@/context/ESummitAuthContext";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { LogIn, UserCheck, ShieldCheck } from "lucide-react";

const KonfHubButton = dynamic(() => import("@/components/KonfHubButton"), { ssr: false });

// -----------------------------
// INTERNAL PAGE CONTENT
// -----------------------------
export default function PaymentContent({ initialType, initialCity }: { initialType: string; initialCity: "mumbai" | "delhi" | "bangalore" }) {
	const router = useRouter();
	const [type, setType] = useState(initialType);
	const [sjCity, setSjCity] = useState(initialCity);
	const {
		isAuthenticated,
		hasProfile,
		login,
		status: authStatus,
	} = useESummitAuth();

	const tabs = [
		{ key: "esummit", label: "E-Summit" },
		{ key: "esummit_startups", label: "E-Summit for Startups" },
		{ key: "startup_junction", label: "Startup Junction" },
	];

	const startupJunctionCities = {
		mumbai: {
			label: "Mumbai",
			date: "December 5, 2026",
			title: "Register for Startup Junction Mumbai 2026",
			src: "https://konfhub.com/widget/id/688c7c96-f2b8-442d-9c70-623f6339ba0c",
		},
		delhi: {
			label: "Delhi",
			date: "December 5, 2026",
			title: "Register for Startup Junction 2026 - Delhi",
			src: "https://konfhub.com/widget/id/1718d205-1c7e-416e-8c0a-7fb8da60d486",
		},
		bangalore: {
			label: "Bangalore",
			date: "December 12, 2026",
			title: "Register for Startup Junction 2026 - Bangalore",
			src: "https://konfhub.com/widget/id/3b083cd9-9091-4109-80b4-f2e25c28508f",
		},
	} as const;

	const loginCard = (
		<div className="w-full bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-xl text-center shadow-2xl">
			<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F86531]/10 border border-[#F86531]/30 text-[#F86531] text-xs font-semibold mb-4">
				<LogIn className="w-3.5 h-3.5" />
				Login Required
			</div>
			<h2 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#F86531] via-[#C42F35] to-white mb-3">
				Sign In to Book Passes
			</h2>
			<p className="text-gray-300 text-sm mb-6 max-w-md mx-auto leading-relaxed">
				Please log in with Google to
				unlock E-Summit &apos;27 event
				passes and registrations.
			</p>
			<Button
				onClick={() =>
					login(
						"/payment?type=esummit",
					)
				}
				className="bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] text-black font-bold px-8 py-6 rounded-xl hover:opacity-90 shadow-[0_0_20px_rgba(248,101,49,0.4)]"
			>
				Sign In with Google
			</Button>
		</div>
	);

	return (
		<section className="w-full md:mt-14 p-4">
			<h1 className="sr-only">Book E-Summit&apos;27 Passes</h1>
			<div className="flex flex-col items-center justify-start w-full min-h-[80vh] pt-6">
				{/* ---------------- TABS ---------------- */}
				<div className="flex gap-2 mt-14 mb-7 bg-gray-900/70 border border-gray-700 rounded-xl p-1">
					{tabs.map((tab) => {
						const active = type === tab.key;
						return (
							<button
								key={tab.key}
								onClick={() => setType(tab.key)}
								className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${
						active
							? "bg-gray-900 text-white shadow"
							: "text-gray-300 hover:text-white hover:bg-gray-800"
					}
                `}
							>
								{tab.label}
							</button>
						);
					})}
				</div>

				{/* -------------- E-SUMMIT BOOKINGS -------------- */}
				{(type === "esummit" || type === "esummit_startups") && (
					<>
						{/* KonfHub Registration Widget */}
						{type === "esummit" && (
							<>
								<div className="w-full max-w-2xl flex flex-col items-center justify-center mb-16 px-4">
									{authStatus === "loading" ? (
										<div className="relative w-full">
											<div aria-hidden="true" className="invisible">{loginCard}</div>
											<div role="status" className="absolute inset-0 flex items-center justify-center gap-3 text-gray-400">
												<div className="w-6 h-6 border-2 border-[#F86531] border-t-transparent rounded-full animate-spin" />
												Checking account status...
											</div>
										</div>
									) : !isAuthenticated ? (
										loginCard
									) : !hasProfile ? (
										<div className="w-full bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-xl text-center shadow-2xl">
											<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F86531]/10 border border-[#F86531]/30 text-[#F86531] text-xs font-semibold mb-4">
												<UserCheck className="w-3.5 h-3.5" />
												Details Required
											</div>
											<h2 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#F86531] via-[#C42F35] to-white mb-3">
												Complete Your Profile Details
											</h2>
											<p className="text-gray-300 text-sm mb-6 max-w-md mx-auto leading-relaxed">
												Please fill your student and
												college details once to unlock
												the KonfHub pass registration.
											</p>
											<Button
												onClick={() =>
													router.push(
														"/profile?redirect=/payment?type=esummit",
													)
												}
												className="bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] text-black font-bold px-8 py-6 rounded-xl hover:opacity-90 shadow-[0_0_20px_rgba(248,101,49,0.4)]"
											>
												Fill Details Form
											</Button>
										</div>
									) : (
										<div id="konfhub-booking-section" className="w-full text-center">
											<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
												<ShieldCheck className="w-3.5 h-3.5" />
												Registration Form Accessible
											</div>
											<h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
												Book Your E-Summit Pass
											</h2>
											<p className="text-gray-300 text-sm mb-6 max-w-md mx-auto">
												Official registration powered by
												KonfHub widget. Click below to
												book:
											</p>
											<div className="w-full flex justify-center">
												<KonfHubButton buttonId="btn_0873c479a20e" />
											</div>
										</div>
									)}
								</div>
								{/* Passes */}
								<div className="pass-container gap-10 justify-center mb-10">
									<PassCard
										title="Silver Pass"
										originalPrice={799}
										priceText="₹649/-"
										features={[
											{
												label: "Hospitality Kit",
												available: true,
											},
											{
												label: "Keynote Speaker Session",
												available: true,
											},
											{
												label: "Fireside Chat with Founders",
												available: true,
											},
											{
												label: "Networking at Startup Expo",
												available: true,
											},
											{
												label: "Events and Competitions",
												available: true,
											},
											{
												label: "Access to Panel Discussions",
												available: true,
											},
											{
												label: "Accomodation",
												available: false,
											},
											{
												label: "Vouchers and Perks from sponsors",
												available: false,
											},
											{
												label: "E-summit Merch",
												available: false,
											},
											{
												label: "Food from Fri. night to Sun. night",
												available: false,
											},
										]}
									/>

									<PassCard
										title="Gold Pass"
										originalPrice={2099}
										priceText="₹1899/-"
										features={[
											{
												label: "Hospitality Kit",
												available: true,
											},
											{
												label: "Keynote Speaker Session",
												available: true,
											},
											{
												label: "Fireside Chat with Founders",
												available: true,
											},
											{
												label: "Networking at Startup Expo",
												available: true,
											},
											{
												label: "Events and Competitions",
												available: true,
											},
											{
												label: "Access to Panel Discussions",
												available: true,
											},
											{
												label: "Accomodation",
												available: true,
											},
											{
												label: "Vouchers and Perks from sponsors",
												available: true,
											},
											{
												label: "E-summit Merch",
												available: true,
											},
											{
												label: "Food from Fri. night to Sun. night",
												available: false,
											},
										]}
									/>

									<PassCard
										title="Diamond Pass"
										originalPrice={2399}
										priceText="₹2199/-"
										features={[
											{
												label: "Hospitality Kit",
												available: true,
											},
											{
												label: "Keynote Speaker Session",
												available: true,
											},
											{
												label: "Fireside Chat with Founders",
												available: true,
											},
											{
												label: "Networking at Startup Expo",
												available: true,
											},
											{
												label: "Events and Competitions",
												available: true,
											},
											{
												label: "Access to Panel Discussions",
												available: true,
											},
											{
												label: "Accomodation",
												available: true,
											},
											{
												label: "Vouchers and Perks from sponsors",
												available: true,
											},
											{
												label: "E-summit Merch",
												available: true,
											},
											{
												label: "Food from Fri. night to Sun. night",
												available: true,
											},
										]}
									/>
								</div>

								{/* CTA */}
								<div className="flex justify-center mb-20">
									<button
										type="button"
										onClick={() => {
											const el = document.getElementById("konfhub-booking-section");
											if (el) {
												el.scrollIntoView({ behavior: "smooth" });
											} else {
												router.push("/payment?type=esummit");
											}
										}}
										className="pass-button"
									>
										Get Pass
									</button>
								</div>
							</>
						)}
						{type === "esummit_startups" && (
							<div className="w-full max-w-xl flex flex-col items-center justify-center mb-20 px-4 text-center">
								<div className="w-full bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
									<h2 className="text-2xl font-bold text-white mb-3">
										Startup Expo &amp; Showcase Passes
									</h2>
									<p className="text-gray-300 text-sm mb-6 leading-relaxed">
										Register your startup for exhibition
										booth, investor pitch, and demo day
										through our Startup Expo portal.
									</p>
									<HoverLink href="/startup-expo">
										<Button className="bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] text-black font-bold px-8 py-6 rounded-xl hover:opacity-90">
											Explore Startup Expo
										</Button>
									</HoverLink>
								</div>
							</div>
						)}
					</>
				)}

				{/* -------------- STARTUP JUNCTION -------------- */}
				{type === "startup_junction" && (
					<div className="w-full max-w-4xl flex flex-col items-center mt-6 mb-20 px-4">
						<div className="w-full bg-black/60 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
							<div className="text-center mb-6">
								<h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
									Startup Junction 2026 - {startupJunctionCities[sjCity].label}
								</h2>
								<p className="text-sm font-semibold text-[#F86531] mb-2">
									Date: {startupJunctionCities[sjCity].date}
								</p>
								<p className="text-gray-300 text-sm mb-5">
									Select your city and pass below to register for Startup Junction.
								</p>
								<div className="inline-flex flex-wrap justify-center gap-2 bg-gray-900/80 border border-gray-700 rounded-xl p-1">
									{(Object.keys(startupJunctionCities) as Array<keyof typeof startupJunctionCities>).map((cityKey) => {
										const active = sjCity === cityKey;
										return (
											<button
												key={cityKey}
												type="button"
												onClick={() => setSjCity(cityKey)}
												className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
													active
														? "bg-gradient-to-r from-[#F86531] to-[#C42F35] text-black shadow"
														: "text-gray-300 hover:text-white hover:bg-gray-800"
												}`}
											>
												{startupJunctionCities[cityKey].label}
											</button>
										);
									})}
								</div>
							</div>
							<div className="w-full overflow-hidden rounded-2xl bg-white">
								<iframe
									key={sjCity}
									src={startupJunctionCities[sjCity].src}
									id="konfhub-widget"
									title={startupJunctionCities[sjCity].title}
									width="100%"
									height="500"
									allow="payment"
									className="border-0 w-full"
								/>
							</div>
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
