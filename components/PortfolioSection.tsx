import { Users } from 'lucide-react';

const projects = [
  {
    title: 'Unique Enterprises',
    followers: '67K followers',
    gradient: 'from-blue-900 to-purple-900'
  },
  {
    title: 'Abhi Anand',
    followers: '1.6K Subscribers',
    gradient: 'from-purple-900 to-pink-900'
  }
];

export default function PortfolioSection() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-12 md:mb-16">
          Check out our work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className={`aspect-[4/3] rounded-3xl bg-gradient-to-br ${project.gradient} p-8 md:p-12 flex items-end group-hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02]`}>
                <div className="w-full">
                  <div className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-lg">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {project.followers}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
