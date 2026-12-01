import Link from "next/link";
export default function NotFound(){return <section className="not-found container"><span className="eyebrow">404 — PAGE NOT FOUND</span><h1>Looks like this<br/><span>page moved.</span></h1><Link href="/" className="button button-primary">Back to home</Link></section>}
