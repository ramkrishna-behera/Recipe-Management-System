const About = () => {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-4">About Recipe Hub</h1>

            <p className="text-gray-700 mb-4">
                Recipe Hub is a full-stack web application designed to help
                users discover recipes tailored to their personal preferences.
                It allows users to search recipes, apply filters, and receive
                personalized recommendations based on dietary needs and
                ingredient choices.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">Key Features</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Search recipes using keywords and filters</li>
                <li>Personalized recommendations based on user profile</li>
                <li>Add and manage dietary and ingredient preferences</li>
                <li>Write and read recipe reviews</li>
                <li>Pagination for efficient browsing</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-2">
                Technologies Used
            </h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Frontend: React (Vite), Tailwind CSS</li>
                <li>Backend: Node.js, Express</li>
                <li>Database: MongoDB</li>
                <li>API: Spoonacular API</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-2">Purpose</h2>

            <p className="text-gray-700">
                This project was built as part of a technical assessment to
                demonstrate full-stack development skills, including API
                integration, state management, and user personalization.
            </p>
        </div>
    );
};

export default About;
