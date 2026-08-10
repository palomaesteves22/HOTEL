import Button from "./Button";

function Card({imagem, titulo, descricao, preco}){

return(

<div className="
bg-white 
rounded-xl 
shadow-lg 
overflow-hidden
hover:scale-105
transition
">


<img
src={imagem}
alt={titulo}
className="w-full h-52 object-cover"
/>


<div className="p-5">

<h2 className="text-xl font-bold text-blue-900">
{titulo}
</h2>


<p className="text-gray-600 my-3">
{descricao}
</p>


<p className="font-bold text-yellow-600 mb-4">
{preco}
</p>


<Button>
Ver quarto
</Button>


</div>


</div>

)

}

export default Card;