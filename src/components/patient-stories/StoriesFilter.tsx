"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All Stories", "Breast Cancer", "Cyberknife", "Head & Neck", "International"];

const allStories = [
    {
        id: 1,
        quote: "The Cyberknife treatment was exactly as promised — pain-free and over in just a few days. I was able to continue my normal life without missing a beat.",
        name: "Aarti M.",
        role: "Brain Tumor Survivor",
        tag: "Cyberknife",
        category: "Cyberknife",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_3O5wV4bYvJwzV6f5uR-1XG9k_9eL9A8f1aA5oV9gYt0-wzT_2sP4x5oVf-lG7o8VwB-l9kYw9Y-oDkVwR-0bV9wY_A0X0qY5m-yGj9uH7L5L4xY1oZ9rV-D4yRz_uGw8bQ0X9Y-jF0M9N1R5wZ0rI8O0QjU4xR-sS4V-zPZ6L2bK7oE6sC0rA7L6N5U4I3G0eX8D7P2",
    },
    {
        id: 2,
        quote: "I was terrified of radiation, but the precision of the S7 system meant my healthy tissue was fully protected. I'm cancer-free and so grateful.",
        name: "Meera P.",
        role: "Breast Cancer Survivor, 2 Years Cancer-Free",
        tag: "Breast Cancer",
        category: "Breast Cancer",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9iY0L3-tE8S3e8hU5yB2L6lM0uF8k-0ZlV7rN6b-9r1V5sU5J0bQ9hW7aG5V5eO7rD-8uK1yO1L-1W8W3pD5T9pP7VwZ4L8W9D8-2wO2rE7I8dY7dK1n0pL-0P5U4V3P9aB0A8I1O1V-3yvJ3I5M5bJ1rO0sN8oF4S9qL2V6Z3iW2A5M5R8L1V9yO-1yA1S6V1G2eP1E9B6d",
    },
    {
        id: 3,
        quote: "Traveling from Dubai was daunting, but the international patient team at Valentis handled everything. The care was world-class.",
        name: "Omar A.",
        role: "Prostate Cancer Patient",
        tag: "International",
        category: "International",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxU9yS1W0wI9X9Y_8aD5K9eS7W-V2W9U7M8dY2qU4wJ9P9G7rF3vT1nO7L4U7K6A1E9iM2vV6F0wO7V6pS4W2rV7Z9aD8U1H7B2V1F-7uJ8T9yL1O7sU5A8sR9K4vS8C9Q-5U1gY9F1bY6B0U5B1I8F-3aP0Y9Z-7O0N0O8Z9mO1n-9I8pL7I9O6tM-3V1Z8tH3xL9vO1K-1jG",
    },
    {
        id: 4,
        quote: "My head and neck tumor required delicate precision. The robotic technology here is unmatched, and the side effects were minimal.",
        name: "Rajesh S.",
        role: "Head & Neck Cancer Survivor",
        tag: "Head & Neck",
        category: "Head & Neck",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuE9qU4iO9rA3L1jL1G7P2iH-9P3eP1eB-9vV3hG0aA5O6fC5Z9S3zZ8tU0Y5oI8W7O9z-0J-2bQ8qZ5Z1C9I5dY9A5iS5tU7H1vS2C6sP-8S0E9mY7vP1vG9jN1aG3X5R8rJ-1J8qY8U7O8M9qV7bY7F-6jK2vU6B1eH1O6dY0Q4lC6G0mO-4B8T0pE9wQ6D2H1D9qU0O9s",
    },
    {
        id: 5,
        quote: "Traditional surgery wasn't an option for me. Cyberknife gave me my life back in just three sessions with almost no side effects.",
        name: "Sanjay G.",
        role: "Lung Tumor Survivor",
        tag: "Cyberknife",
        category: "Cyberknife",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuF2hU0iA1Y9W1jU9R-6Q9yT5gH8xV8eV1pB7sP3jL5aI0rR9fC8qJ0tM4aN8mK-8zO8bU9kI9R9W8A9B2rA1J8aN6V1A5T0N4gZ1gQ4qY0Y8O0qJ-8B5gN7D3V-7yH3M5D-0I8Y5E7O8A8T9F1bF9fP0N8U0mN9D3pE6B4H-1I0N-2sB1E8tW0E8Q7E2J1H1T6J-0Z5nJ8y_1w",
    },
    {
        id: 6,
        quote: "The personalized attention I received for my breast cancer treatment made all the difference. I felt heard and cared for every step of the way.",
        name: "Anita V.",
        role: "Breast Cancer Survivor",
        tag: "Breast Cancer",
        category: "Breast Cancer",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0pS6aL-2kX_1Z3rP5gC6zO-5eI5dW4eV7dE8gR0vJ0sL7yL4Z8dM0uF0I7dJ1aL7E7G6zO0gS2dU8fP5nV9fJ0lE-7sD4A5L1xN8Q-6iL5T7V7bY8U0sU7jC3aB9R-9X0Y8vB0Q4I5X5dF3I-7eT0kO8I6dW0R-5mZ8tW1J5Q1K7kF-3S2V5lP7H-1K5G1A2kP-5B1aE8Q6zS1u",
    }
];

export default function StoriesFilter() {
    const [activeCategory, setActiveCategory] = useState("All Stories");

    const filteredStories = activeCategory === "All Stories"
        ? allStories
        : allStories.filter(story => story.category === activeCategory);

    return (
        <>
            {/* Filter Bar */}
            <div className="sticky top-20 z-40 bg-background-light/80 backdrop-blur-md py-4 mb-8">
                <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 md:px-8 max-w-7xl mx-auto items-center">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-full px-6 py-2 whitespace-nowrap font-medium transition-all ${activeCategory === category
                                ? "bg-primary text-white shadow-md"
                                : "bg-white text-slate-600 border border-slate-200 hover:border-accent"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Story Grid */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredStories.map((story) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3 }}
                                key={story.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer border border-primary/5 flex flex-col"
                            >
                                {/* Thumbnail */}
                                <div className="relative aspect-video bg-slate-200 overflow-hidden">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                        style={{ backgroundImage: `url('${story.image}')` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                        <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/50 transition-colors">
                                            <span className="material-symbols-outlined text-white text-4xl">play_circle</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Content Body */}
                                <div className="p-6 flex flex-col grow">
                                    <div className="mb-3">
                                        <span className="bg-accent/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                                            {story.tag}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold text-primary font-display">{story.name}</h3>
                                        <p className="text-sm text-primary/60">{story.role}</p>
                                    </div>

                                    <div className="mt-4 border-l-2 border-accent pl-4 grow">
                                        <p className="italic text-slate-600 line-clamp-3 text-sm leading-relaxed">
                                            "{story.quote}"
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
            {/* Custom CSS for hiding scrollbar while allowing scrolling */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}} />
        </>
    );
}
