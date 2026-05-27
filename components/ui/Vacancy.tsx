import H1 from './H1';

const vacanciesData = [
    {
        id: 1,
        title: 'Anesthesiologists',
        openings: '45,904 Open Positions',
    },
    {
        id: 2,
        title: 'Software Engineer',
        openings: '32,120 Open Positions',
    },
    {
        id: 3,
        title: 'UI/UX Designer',
        openings: '12,450 Open Positions',
    },
    {
        id: 4,
        title: 'Digital Marketing',
        openings: '18,220 Open Positions',
    },
    {
        id: 5,
        title: 'Project Manager',
        openings: '9,870 Open Positions',
    },
    {
        id: 6,
        title: 'Data Scientist',
        openings: '14,630 Open Positions',
    },
    {
        id: 7,
        title: 'Video Editor',
        openings: '6,540 Open Positions',
    },
    {
        id: 8,
        title: 'Mobile App Developer',
        openings: '11,210 Open Positions',
    },
    {
        id: 9,
        title: 'Content Writer',
        openings: '8,930 Open Positions',
    },
    {
        id: 10,
        title: 'HR Manager',
        openings: '4,540 Open Positions',
    },
    {
        id: 11,
        title: 'Cyber Security Expert',
        openings: '7,320 Open Positions',
    },
    {
        id: 12,
        title: 'AI Engineer',
        openings: '5,980 Open Positions',
    },
];

const Vacancy = () => {
    return (
        <section className="bg-white py-14">
            <div className="mx-auto w-full px-4 font-inter lg:w-4/5">

                {/* Heading */}
                <div className="mb-10">
                    <H1 className="text-3xl  text-gray-900">
                        Most Popular Vacancies
                    </H1>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {vacanciesData.map((item) => (
                        <div
                            key={item.id}
                            className=" p-5 shadow-sm 
                        "
                        >
                            <p className="text-lg hover:underline font-semibold hover:text-blue-700">
                                {item.title}
                            </p>

                            <p className="mt-2 text-sm text-gray-500">
                                {item.openings}
                            </p>
                        </div>
                    ))}
                </div>
            </div >
        </section >
    );
};

export default Vacancy;