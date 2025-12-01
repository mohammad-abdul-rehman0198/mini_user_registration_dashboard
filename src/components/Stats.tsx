const Stats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-md text-center">
        <h3 className="text-lg font-semibold">Total Users</h3>
        <p className="text-3xl font-bold text-blue-600">152</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md text-center">
        <h3 className="text-lg font-semibold">Daily Visits</h3>
        <p className="text-3xl font-bold text-green-600">1,234</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md text-center">
        <h3 className="text-lg font-semibold">Notifications</h3>
        <p className="text-3xl font-bold text-red-600">3</p>
      </div>
    </div>
  );
};

export default Stats;
