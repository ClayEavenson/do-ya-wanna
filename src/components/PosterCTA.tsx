import Image from "next/image";
import StoreLinks from "./StoreLinks";

export default function PosterCTA() {
  return (
    <section className="download-banner">
      <div className="download-banner-inner">
        <div>
          <h2>Get Wanna</h2>
          <p>Send your first Wanna on iPhone or Android.</p>
          <StoreLinks />
        </div>
        <Image
          src="/brand/symbol-dark.png"
          alt=""
          width={1024}
          height={1024}
          sizes="(max-width: 540px) 130px, 210px"
          className="download-banner-symbol"
        />
      </div>
    </section>
  );
}
