const FeaturedCourses = () => {
    const courses = [
        {
            img: "aobaimagem",
            title: "Curso 1",
            desc: "Descrição do curso 1"
        },
        {
            img: "aobaimagem",
            title: "Curso 1",
            desc: "Descrição do curso 1"
        }
    ]

    return (
        <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-8 py-16 px-4">
            <h2 className="text-center text-blue-950">Cursos em destaque</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-18">
                {courses.map((course, index) => (
                    <div key={index} className="flex flex-col gap-2 p-4 border rounded-lg shadow-md">
                        <img src={course.img} alt={course.title} className="w-full h-48 object-cover rounded-lg" />
                        <h3 className="text-blue-950 text-center">{course.title}</h3>
                        <p className="text-left">{course.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    )
};

export default FeaturedCourses;