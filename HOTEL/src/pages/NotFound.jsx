import { Link } from "react-router-dom";


function NotFound(){

return(

<div className="
min-h-screen
flex
flex-col
items-center
justify-center
text-center
">


<h1 className="text-8xl font-bold text-blue-900">
404
</h1>


<h2 className="text-3xl font-bold mt-5">
Página não encontrada
</h2>


<p className="text-gray-600 my-5">
A página que você tentou acessar não existe.
</p>



<Link
to="/"
className="
bg-yellow-500
text-white
px-6
py-3
rounded-lg
"
>

Voltar para Home

</Link>


</div>

)

}


export default NotFound;