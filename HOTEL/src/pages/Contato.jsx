import Container from "../components/Container";
import Section from "../components/Section";
import Title from "../components/Title";


function Contato(){

return(

<Section>

<Container>


<Title>
Entre em contato
</Title>



<div className="
grid
md:grid-cols-2
gap-10
">


<form className="
bg-white
shadow-lg
rounded-xl
p-8
space-y-5
">


<input
className="w-full border p-3 rounded-lg"
placeholder="Nome"
/>


<input
className="w-full border p-3 rounded-lg"
placeholder="Email"
/>


<input
className="w-full border p-3 rounded-lg"
placeholder="Assunto"
/>


<textarea
className="w-full border p-3 rounded-lg h-32"
placeholder="Mensagem"
/>


<button
className="
bg-blue-900
text-white
px-6
py-3
rounded-lg
"
>
Enviar
</button>


</form>



<div>

<img
src="https://images.unsplash.com/photo-1524661135-423995f22d0b"
className="rounded-xl shadow-lg h-80 w-full object-cover"
/>


<h3 className="text-xl font-bold mt-5">
Informações
</h3>


<p>
📞 (11) 99999-9999
</p>

<p>
✉ contato@aurorahotel.com
</p>

<p>
📍 São Paulo - SP
</p>


</div>



</div>


</Container>

</Section>

)

}


export default Contato;