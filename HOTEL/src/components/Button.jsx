function Button({children}){

return(

<button
className="
bg-yellow-500
hover:bg-yellow-600
text-white
font-semibold
px-6
py-3
rounded-lg
transition
shadow-md
"
>

{children}

</button>

)

}

export default Button;