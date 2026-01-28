import Image from "next/image";

export default function Home() {
  return (
    <div>

      <h1>
        CYBERPUNK 2077
      </h1>

      <hr />

      <Image
      src="/images/v.jpg"
      alt="Profile picture"
      width={500}
      height={500}
    />
    <h3>V</h3>

      <Image
      src="/images/panam.jpg"
      alt="Profile picture"
      width={500}
      height={500}
    />
    <h3>Panam</h3>

     <Image
      src="/images/jackie.jpg"
      alt="Profile picture"
      width={500}
      height={500}
    />
    <h3>Jackie</h3>

    <Image
      src="/images/judy.jpg"
      alt="Profile picture"
      width={500}
      height={500}
    />
    <h3>Judy</h3>

    <br />

    <i>
      "I just want the world to know I was here, that I mattered."
    </i>
    - V

        <hr />

    <footer>

      <p>Website meant to play around in Next.js :o
      </p>

    </footer>

  
     

        

    
    </div>
  );
}
