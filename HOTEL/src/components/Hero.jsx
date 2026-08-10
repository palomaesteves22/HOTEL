import Button from "./Button";

function Hero(){

  return(

    <section 
      className="
      min-h-screen 
      bg-cover 
      bg-center 
      flex 
      items-center
      "
      style={{
        backgroundImage:
        "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')"
      }}
    >

      <div className="bg-black/50 w-full min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-6 text-white">

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Bem-vindo ao Aurora Hotel
          </h1>


          <p className="text-xl max-w-xl mb-8">
            Uma hospedagem de luxo com conforto,
            tranquilidade e experiências únicas.
          </p>


          <Button>
            Reservar Agora
          </Button>


        </div>

      </div>


    </section>

  )

}

export default Hero;