import "./Hero.css";

export function Hero() {
  return (
    <section className="hero">
      <div className="content-container">
        <h2> Wellness for Everyday Life</h2>
        <p>
          Explore our range of health and wellness supplements for your daily
          routine.
        </p>
        <a href="/shop">Shop Now</a>
      </div>
      <div className="image-container">{/* <img src="" alt="" /> */}</div>
    </section>
  );
}
