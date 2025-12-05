import { updateProfile } from "firebase/auth";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { AuthContext } from "../Provider/AuthProvider";
import auth from "../firebase/firebase.config";

const Profile = () => {
  const { setUser, user } = useContext(AuthContext);

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    setLoading(true);
    const name = e.target.name.value;
    const photoUrl = e.target.photoUrl.value;

    updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoUrl,
    })
      .then(() => {
        setUser({ ...user, photoURL: photoUrl, displayName: name });
        setIsOpen(false);
        toast.success("Profile updated!");
      })
      .catch(() => {
        toast.error("Failed to update profile");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen bg-base-100 py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
      <title>My Profile | PawMart</title>
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            👤 My Profile
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold">Profile Settings</h1>
        </div>
        <div className="card bg-base-100 shadow-md rounded-2xl border border-base-200">
          <div className="card-body p-5 sm:p-6">
            {/* Avatar & Info */}
            <div className="flex items-center gap-4">
              <div className="avatar">
                <div className="w-16 h-16 rounded-full">
                  <img
                    src={user?.photoURL || "https://i.pravatar.cc/150?img=3"}
                    alt={user?.displayName || "User"}
                  />
                </div>
              </div>
              <div>
                <h2 className="font-bold text-lg">
                  {user?.displayName || "User"}
                </h2>
                <p className="text-sm text-base-content/60">{user?.email}</p>
              </div>
            </div>

            {/* Info */}
            <div className="mt-4 pt-4 border-t border-base-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-base-content/60">Member Since</span>
                <span>
                  {user?.metadata?.creationTime
                    ? new Date(user.metadata.creationTime).toLocaleDateString()
                    : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-base-content/60">Last Sign In</span>
                <span>
                  {user?.metadata?.lastSignInTime
                    ? new Date(
                        user.metadata.lastSignInTime
                      ).toLocaleDateString()
                    : "N/A"}
                </span>
              </div>
            </div>

            {/* Edit Button */}
            <div className="mt-4 pt-4 border-t border-base-200">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="btn btn-primary btn-sm w-full"
              >
                {isOpen ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            {/* Edit Form */}
            {isOpen && (
              <form onSubmit={handleUpdate} className="mt-4 space-y-3">
                <input
                  defaultValue={user?.displayName}
                  name="name"
                  type="text"
                  className="input input-bordered input-sm w-full"
                  placeholder="Display Name"
                  required
                />
                <input
                  defaultValue={user?.photoURL}
                  name="photoUrl"
                  type="url"
                  className="input input-bordered input-sm w-full"
                  placeholder="Photo URL"
                />
                <button
                  type="submit"
                  className="btn btn-primary btn-sm w-full"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="loading loading-spinner loading-xs"></span>
                  ) : (
                    "Save"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
