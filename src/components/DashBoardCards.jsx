import {
  UserIcon,
  ClockIcon,
  CurrencyDollarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";

const DashboardCards = () => {
  const cards = [
    {
      title: "Total Users",
      value: "24,531",
      change: "12.5%",
      changeType: "up",
      description: "vs last period",
      icon: <UserIcon className="h-10 w-10 text-green-700 bg-green-100 p-1 rounded-lg " />,
      bgColor: "bg-white",
      
    },
    {
      title: "Active Sessions",
      value: "8,492",
      change: "8.2%",
      changeType: "up",
      description: "vs last period",
      icon: <ClockIcon className="h-10 w-10 text-green-700 bg-green-100 p-1 rounded-lg" />,
      bgColor: "bg-white",
    },
    {
      title: "Revenue",
      value: "$45,231",
      change: "23.1%",
      changeType: "up",
      description: "vs last period",
      icon: <CurrencyDollarIcon className="h-10 w-10 text-green-700 bg-green-100 p-1 rounded-lg" />,
      bgColor: "bg-white",
    },
    {
      title: "Conversion Rate",
      value: "3.24%",
      change: "2.1%",
      changeType: "down",
      description: "vs last period",
      icon: <ArrowTrendingUpIcon className="h-10 w-10 text-red-700 bg-red-100 p-1 rounded-lg" />,
      bgColor: "bg-white",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-5">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`flex justify-between  px-3 py-4 rounded-xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-lg hover:z-10 ${card.bgColor}`}
        >
          <div>
            <h3 className="text-gray-500 text-sm font-medium py-2">{card.title}</h3>
            <p className="text-4xl font-semibold my-3">{card.value}</p>
            <div className="flex items-center gap-2 mt-1 text-sm">
              {card.changeType === "up" ? (
                <ArrowUpIcon className="h-4 w-4 text-green-500" />
              ) : (
                <ArrowDownIcon className="h-4 w-4 text-red-500" />
              )}
              <span
                className={`${
                  card.changeType === "up" ? "text-green-500" : "text-red-500"
                } font-medium`}
              >
                {card.change}
              </span>
              <span className="text-gray-400">{card.description}</span>
            </div>
          </div>
          <div>{card.icon}</div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
