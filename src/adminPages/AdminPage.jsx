import { useContext } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import Header from "../components/Header";

export default function AdminPage() {
  const { user } = useContext(UserContext);
  const role = user?.role ?? "admin";
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + "/");

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dfihqb4rz/image/upload/v1760018365/Page_4_and_5_Background_vnhijm.png')",
      }}
    >
      {/* Optional site header */}
      <Header />

      <div className="flex justify-center">
        <div
          className="w-full bg-white/10 backdrop-blur-sm rounded-xl shadow-md border border-white overflow-hidden"
          style={{
            margin: "2px 15px 5px 15px",
            padding: "10px",
            minHeight: "calc(100vh - 130px)",
            boxSizing: "border-box",
          }}
        >
          {/* Navigation */}
          <nav className="px-6 pt-6 text-xl">
            <ul className="flex flex-wrap justify-center gap-4">
              <li>
                <Link
                  to="/admin"
                  className={`px-3 py-2 rounded-lg transition ${
                    location.pathname === "/admin"
                      ? "text-[#9b9324] bg-gray-100"
                      : "text-white hover:text-[#9b9324] hover:bg-gray-100"
                  }`}
                >
                  Admin
                </Link>
              </li>

              <li>
                <Link
                  to="/admin/content"
                  className={`px-3 py-2 rounded-lg transition ${
                    isActive("/admin/content")
                      ? "text-[#9b9324] bg-gray-100"
                      : "text-white hover:text-[#9b9324] hover:bg-gray-100"
                  }`}
                >
                  Content Management
                </Link>
              </li>

              <li>
<Link
  to="new-blog"           // relative child route, not /new-blog
  className={`px-3 py-2 rounded-lg transition ${
    isActive("/admin/new-blog")
      ? "text-[#9b9324] bg-gray-100"
      : "text-white hover:text-[#9b9324] hover:bg-gray-100"
  }`}
>
  New Blog
</Link>
              </li>
            </ul>
          </nav>

          {/* Nested routes render here */}
          <main className="px-6 pb-8">
            {location.pathname === "/admin" ? (
              <div>
                <div className="text-center mb-6 py-14">
                  <h1 className="text-3xl font-bold text-white">
                    Welcome to Admin Portal
                  </h1>
                  <p className="text-lg mt-3 text-gray-200">
                    You are logged in as{" "}
                    <span className="font-semibold text-[#9b9324]">
                      {role}
                    </span>
                  </p>
                </div>

                <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-xl p-10">
                  <h2 className="text-xl font-medium text-black mb-4 text-center">
                    Admin Privileges
                  </h2>
                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <li className="bg-gray-100 p-6 rounded-lg">
                      <h3 className="font-medium text-xl text-[#9b9324] mb-2">
                        Content Management
                      </h3>
                      <p className="text-black text-xl">
                        Create, edit, and delete all blog content.
                      </p>
                    </li>
                    <li className="bg-gray-100 p-6 rounded-lg">
                      <h3 className="font-medium text-xl text-[#9b9324] mb-2">
                        User Management
                      </h3>
                      <p className="text-black text-xl">
                        Manage all user accounts and permissions.
                      </p>
                    </li>
                    <li className="bg-gray-100 p-6 rounded-lg">
                      <h3 className="font-medium text-xl text-[#9b9324] mb-2">
                        System Configuration
                      </h3>
                      <p className="text-black text-xl">
                        Configure site settings and preferences.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <Outlet />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
