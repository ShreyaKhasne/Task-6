function ProfileCard({ name, role, avatar, followers }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition">
      <img
        src={avatar}
        alt={name}
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />
      <h2 className="text-lg font-semibold text-center">{name}</h2>
      <p className="text-sm text-gray-500 text-center">{role}</p>
      <p className="text-sm text-pink-600 text-center mt-2">
        {followers} Followers
      </p>
    </div>
  );
}

export default ProfileCard;
