import WeeklyActivity from "./WeeklyActivity";
import TopEvents from "./TopEvent";

const Charts = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
      <WeeklyActivity />
      <TopEvents />
   
    </div>
  );
};

export default Charts;
