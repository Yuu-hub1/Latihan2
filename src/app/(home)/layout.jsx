import Navbar from "./components/navbar";

export default function HomeLayout({ children }) {
  return (
    <>
      <Navbar/>
      <div className="p-5">
          {children}
      </div>
    </>
  );
}
