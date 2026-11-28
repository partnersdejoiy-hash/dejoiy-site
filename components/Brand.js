import Link from "next/link";
// The wordmark file is owner-supplied: shown unchanged, followed by "Solutions" in type.
export default function Brand() {
  return (
    <Link href="/" aria-label="DEJOIY Solutions home" className="brand-plaque">
      <img src="/brand/dejoiy-wordmark.svg" width="476" height="150" alt="" />
      <span className="brand-suffix" aria-hidden="true">
        Solutions
      </span>
    </Link>
  );
}
