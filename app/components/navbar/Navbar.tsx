import Logo from "./Logo";
import DesktopNav from "./DesktopNav";

export default function Navbar() {
  return (
    <header
      className="
    fixed
    inset-x-0
    top-0
    z-50
    pt-4
  "
    >
      <div className="container-page">
        <div
          className="
        glass
        rounded-2xl
        h-20
        flex
        items-center
        justify-between
        px-5
      "
        >
          <Logo />

          <DesktopNav />
        </div>
      </div>
    </header>
  );
}
