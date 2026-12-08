import React from "react";
import { MotionConfig } from "framer-motion";
import { BentoGrid } from "./components/BentoGrid";
import { Header } from "./components/Header";
import { ChatWidget } from "./components/ChatWidget";
import { PROFILE } from "./config/profile";

const App: React.FC = () => (
	// reducedMotion="user" — анимации отключаются при системной настройке «меньше движения»
	<MotionConfig reducedMotion="user">
		<div id="top" className="min-h-screen w-full bg-page text-fg antialiased transition-colors selection:bg-accent selection:text-white">
			<Header />
			<BentoGrid />
			<footer className="mx-auto max-w-6xl px-4 pb-24 text-center text-sm text-subtle md:pb-10">
				© {new Date().getFullYear()} {PROFILE.name}
			</footer>
			<ChatWidget />
		</div>
	</MotionConfig>
);

export default App;
