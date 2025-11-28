import type { User } from "../utils/interfaces/User.tsx";

const UserInfo = ({ user }: { user: User }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-6">
      <h2 className="text-xl font-semibold mb-4">Your Information</h2>

      <p className="text-gray-700">
        <span className="font-semibold">Name:</span> {user?.name}
      </p>
      <p className="text-gray-700">
        <span className="font-semibold">Email:</span> {user?.email}
      </p>
    </div>
  );
};

export default UserInfo;
