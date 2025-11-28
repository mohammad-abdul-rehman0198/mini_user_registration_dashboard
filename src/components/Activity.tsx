const Activity = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2">Activity</th>
            <th className="p-2">Date</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-t">
            <td className="p-2">Logged In</td>
            <td className="p-2">2025-02-13</td>
            <td className="p-2 text-green-600">Success</td>
          </tr>

          <tr className="border-t">
            <td className="p-2">Profile Updated</td>
            <td className="p-2">2025-02-11</td>
            <td className="p-2 text-blue-600">Info</td>
          </tr>

          <tr className="border-t">
            <td className="p-2">Password Changed</td>
            <td className="p-2">2025-02-07</td>
            <td className="p-2 text-yellow-600">Warning</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Activity;
