import Link from "next/link";

export function Header() {
  return (
    <header className="siteHeader">
      <Link href="/" className="brand" aria-label="성수 코스 홈">
        <span className="brandMark">S</span>
        <span>SEONGSU COURSE</span>
      </Link>
      <span className="headerCaption">EDITOR&apos;S WALK</span>
    </header>
  );
}
