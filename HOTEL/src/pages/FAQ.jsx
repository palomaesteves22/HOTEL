import Container from "../components/Container";
import Section from "../components/Section";
import Title from "../components/Title";


function FAQ(){

const perguntas=[
"Qual o horário de check-in?",
"O café da manhã está incluso?",
"O hotel possui estacionamento?",
"Animais são permitidos?",
"Existe piscina no hotel?",
"Como cancelar uma reserva?"
];


return(

<Section>

<Container>

<Title>
Perguntas Frequentes
</Title>


<div className="space-y-5">


{
perguntas.map((item,index)=>(

<div
key={index}
className="
bg-white
shadow-md
rounded-lg
p-5
"
>

<h3 className="font-bold text-lg text-blue-900">
{item}
</h3>

<p className="text-gray-600 mt-2">
Entre em contato com nossa equipe para mais informações.
</p>


</div>

))

}


</div>


</Container>

</Section>


)

}


export default FAQ;