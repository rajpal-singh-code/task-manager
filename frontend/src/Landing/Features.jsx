import { CheckSquare, Layout, FileText, Shield } from "lucide-react";

function Features() {
  const features = [
    {
      icon: <CheckSquare className="w-12 h-12 text-white" />,
      title: "Intuitive Task Creation",
      desc: "Easily create new tasks with customizable fields, deadlines, and labels to keep everything organized.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: <Layout className="w-12 h-12 text-white" />,
      title: "Dynamic Task Dashboard",
      desc: "Visualize your workflow at a glance with a personalized dashboard, tracking progress and priorities.",
      gradient: "from-green-400 to-teal-500",
    },
    {
      icon: <FileText className="w-12 h-12 text-white" />,
      title: "Detailed Task Management",
      desc: "Effortlessly edit task details, set priorities, add notes, and manage attachments for comprehensive control.",
      gradient: "from-yellow-400 to-orange-500",
    },
    {
      icon: <Shield className="w-12 h-12 text-white" />,
      title: "Secure User Authentication",
      desc: "Access your tasks securely with robust user authentication, ensuring your data is always protected.",
      gradient: "from-blue-500 to-indigo-600",
    },
  ];

  return (
    <section className="bg-gray-100 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-16">
          Powerful Features for Smarter Task Management
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${feature.gradient} rounded-2xl p-8 text-center text-white shadow-xl transform hover:scale-105 transition-all`}
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-white text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
