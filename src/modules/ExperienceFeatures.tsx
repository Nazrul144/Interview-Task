import Image from "next/image"


const ExperienceFeatures = () => {
    return (
        <div className="gradient-box px-4 lg:px-0">
            <h1 className="text-center text-white pt- 6 lg:pt-24">Future build for real work</h1>
            <h1 className="pt-4 text-center text-4xl font-bold text-white">Experience features that take your <br /> productivity to the next level</h1>
            {/* Cards */}
            <div className="main-card">
                <div className="flex gap-6 mt-10">
                    <div className="50% bg-white p-8 rounded-lg">
                        <div className="flex gap-6">
                            <div>
                                <h1 className="text-xl font-bold">Custom workspace</h1>
                                <p>A Workspace in Clivrio is main dedicated environment that brings together</p>
                            </div>
                            <div>
                                <Image src={"/images/experienceFeatures/circle.jpg"} width={400} height={400} alt="Image" />
                            </div>
                        </div>
                    </div>
                      <div className="50% bg-white p-8 rounded-lg">
                        <div className="flex gap-6">
                            <div>
                                <h1 className="text-xl font-bold">Procerss tracking</h1>
                                <p>A Workspace in Clivrio is main dedicated environment that brings together</p>
                            </div>
                            <div>
                                <Image src={"/images/experienceFeatures/timer.jpg"} width={400} height={400} alt="Image" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white p-8 rounded-lg">
                        <h1 className="text-xl font-bold">Colloborate with your team</h1>
                        <p>Invite teammates or partners to share project and work together and seamlessly organized.</p>
                        <Image src={"/images/experienceFeatures/dynamic_circle.jpg"} width={400} height={200} alt="dynamic_circle" className="overflow-hidden"/>
                    </div>
                    <div className="bg-white p-8 rounded-lg">
                        <h1 className="text-xl font-bold">Truck your success</h1>
                        <p>Maintaining a good work-life balance and a positive attitude is important for mental well-being.</p>
                        <Image src={"/images/experienceFeatures/statistics.jpg"} width={400} height={200} alt="dynamic_circle" className="overflow-hidden"/>
                    </div>
                    <div className="bg-white p-8 rounded-lg">
                        <h1 className="text-xl font-bold">Your acticon needed</h1>
                        <p>We have reviewed your application, and there are a few things you'll need to adjust before it can be approved.</p>
                        <Image src={"/images/experienceFeatures/persons.jpg"} width={400} height={200} alt="dynamic_circle" className="overflow-hidden"/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ExperienceFeatures



const features = [
    {
        id: 1,
        title: "Custom workspace",
        description: "A Workspace in Clivrio is main dedicated environment that brings together"
    },
    {
        id: 2,
        title: "Procerss tracking",
        description: "A Workspace in Clivrio is main dedicated environment that brings together"
    },
    {
        id: 3,
        title: "Colloborate with your team",
        description: "Invite teammates or partners to share project and work together and seamlessly organized."
    },
    {
        id: 4,
        title: "Truck your success",
        description: "Maintaining a good work-life balance and a positive attitude is important for mental well-being"
    },
    {
        id: 5,
        title: "Your acticon needed",
        description: "We have reviewed your application, and there are a few things you'll need to adjust before it can be approved."
    },
]
